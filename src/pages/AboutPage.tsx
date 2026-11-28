import { useEffect } from "react";
import { AboutAtelier } from "@/components/about/AboutAtelier";
import { HowItWorks } from "@/components/about/HowItWorks";
import { BRAND_NAME } from "@/lib/constants";

export function AboutPage() {
  useEffect(() => {
    document.title = `About & Ordering — ${BRAND_NAME}`;
  }, []);

  return (
    <>
      <AboutAtelier />
      <HowItWorks />
    </>
  );
}
