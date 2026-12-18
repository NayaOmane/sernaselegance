import { useEffect, useState } from "react";

type Variant = { colour: string; size: number; available: number };
type Availability = { enabled: false } | { enabled: true; all: boolean; variants: Variant[] };
type State = { productId: string; data: Availability | null; failed: boolean };

export function useInventoryAvailability(productId?: string) {
  const [state, setState] = useState<State | null>(null);
  const [refresh, setRefresh] = useState(0);
  useEffect(() => {
    if (!productId) return;
    const controller = new AbortController();
    let pending = false;
    const load = async () => {
      if (pending) return;
      pending = true;
      const attempt = new AbortController();
      const abortAttempt = () => attempt.abort();
      controller.signal.addEventListener("abort", abortAttempt, { once: true });
      const timeout = window.setTimeout(abortAttempt, 8000);
      try {
        const response = await fetch(`/api/inventory-availability?productId=${encodeURIComponent(productId)}`, {
          signal: attempt.signal, cache: "no-store",
        });
        if (!response.ok) throw new Error("Availability unavailable");
        const data = await response.json() as Availability;
        if (typeof data.enabled !== "boolean" || (data.enabled && (!Array.isArray(data.variants) || typeof data.all !== "boolean"))) {
          throw new Error("Invalid availability");
        }
        if (!controller.signal.aborted) setState({ productId, data, failed: false });
      } catch {
        if (!controller.signal.aborted) setState({ productId, data: null, failed: true });
      } finally {
        window.clearTimeout(timeout);
        controller.signal.removeEventListener("abort", abortAttempt);
        pending = false;
      }
    };
    void load();
    const onFocus = () => { if (document.visibilityState === "visible") void load(); };
    const timer = window.setInterval(onFocus, 30000);
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onFocus);
    return () => {
      controller.abort();
      window.clearInterval(timer);
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onFocus);
    };
  }, [productId, refresh]);

  const current = state?.productId === productId ? state : null;
  const availableFor = (colour: string, size: number): number | undefined => {
    const data = current?.data;
    if (!data?.enabled) return undefined;
    const variant = data.variants.find((row) => row.colour === colour.trim().toLowerCase() && row.size === size);
    return variant?.available ?? (data.all ? 0 : undefined);
  };
  return { availableFor, loading: !current, failed: current?.failed ?? false, retry: () => setRefresh((value) => value + 1) };
}
