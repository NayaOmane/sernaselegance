import { REGIONS } from "./constants";

export function getRegionalDeliveryEstimate(region: string): string | null {
  if (!REGIONS.some((valid) => valid === region)) return null;
  return region === "Greater Accra" || region === "Ashanti" ? "24–48 hours" : "48–72 hours";
}
