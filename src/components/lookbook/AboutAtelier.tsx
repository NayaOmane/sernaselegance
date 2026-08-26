import { Check, MapPin, Instagram, ExternalLink } from "lucide-react";
import { MOMO_DETAILS, SOCIAL_LINKS, VENDOR_WHATSAPP } from "@/lib/lookbook";
import { Reveal } from "./Reveal";

const STATS = [
  { value: "48h", label: "Accra & Kumasi" },
  { value: "72h", label: "Other Regions" },
  { value: "16", label: "Regions Covered" },
];

const CREDENTIALS = [
  `Verified MoMo account: ${MOMO_DETAILS.name} (${MOMO_DETAILS.formattedNumber})`,
  "Nationwide delivery across Ghana (delivery fee borne by customer)",
  "Full payment confirmation with verified payment advice receipts",
  "Preorder transparent timeline: 8 – 12 weeks after confirmation",
  "Curated premium genuine leather loafers in signature beige & brown tones",
];

export function AboutAtelier() {
  return (
    <section
      id="about"
      className="border-t border-border bg-[#181615] text-[#FAF8F5]"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left column: Brand Story & Values */}
          <Reveal>
            <div className="flex flex-col gap-6">
              <div className="flex flex-col items-start gap-2.5">
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-[#FAF8F5]/60">
                  Brand Identity & Craft
                </p>
                <h2
                  className="font-sans font-extrabold uppercase tracking-tight text-[#FAF8F5]"
                  style={{
                    fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)",
                    lineHeight: 1.05,
                  }}
                >
                  Curated with precision. <br />
                  Rooted in Elegance.
                </h2>
              </div>

              <div className="space-y-4 font-sans text-sm leading-relaxed text-[#FAF8F5]/75">
                <p>
                  <strong className="text-[#FAF8F5]">Finesse Loafers by Serwaa Naya</strong> was established to bring curated, high-caliber leather footwear to lovers of timeless style across Ghana. Rooted in an aesthetic of sophisticated beige, brown, and rich earthy tones, our mission is to deliver uncompromising quality directly to your doorstep.
                </p>
                <p>
                  We believe in 100% transparency: every pair is vetted for genuine leather construction, comfort, and distinction. Deliveries are fulfilled across all 16 regions with dedicated 48-hour delivery in Accra & Kumasi, and 72-hour delivery across all other regions.
                </p>
                <p>
                  Whether ordering our in-stock Mary Jane Platform, Flat Sole, Chunky, and Extra Chunky loafers or booking exclusive preorders, we ensure every transaction is secure and confirmed directly on WhatsApp with official payment advice.
                </p>
              </div>

              {/* Credentials checklist */}
              <ul className="mt-2 space-y-3">
                {CREDENTIALS.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[#FAF8F5]/30 text-[#FAF8F5]/80">
                      <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                    </span>
                    <span className="font-sans text-[13px] leading-snug text-[#FAF8F5]/80">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Right column: Stats, Payment Info & Social Links */}
          <Reveal delay={120}>
            <div className="flex flex-col gap-8">
              {/* Stat wall */}
              <div className="grid grid-cols-3 divide-x divide-[#FAF8F5]/10 border border-[#FAF8F5]/15 bg-[#FAF8F5]/5">
                {STATS.map((s) => (
                  <div key={s.label} className="flex flex-col items-center gap-1 px-4 py-7 sm:px-6">
                    <span className="font-sans font-extrabold text-[28px] leading-none tracking-tight text-[#FAF8F5] sm:text-[34px]">
                      {s.value}
                    </span>
                    <span className="text-center font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FAF8F5]/60 mt-1">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Location, Payment & Social Connect Box */}
              <div className="flex flex-col gap-6 border border-[#FAF8F5]/15 bg-[#FAF8F5]/5 p-6 sm:p-8">
                {/* Location Callout */}
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#FAF8F5]/60"
                    strokeWidth={1.75}
                  />
                  <div>
                    <p className="font-sans text-[10px] font-bold uppercase tracking-[0.24em] text-[#FAF8F5]/60">
                      Nationwide Distribution
                    </p>
                    <p className="mt-1 font-sans font-bold text-base text-[#FAF8F5]">
                      Accra & Kumasi Dispatch Hubs
                    </p>
                    <p className="mt-1 font-sans text-[13px] leading-relaxed text-[#FAF8F5]/70">
                      Orders dispatched nationwide via premium courier service.
                    </p>
                  </div>
                </div>

                {/* Verified MoMo Account Details */}
                <div className="border-t border-[#FAF8F5]/10 pt-5">
                  <p className="font-sans text-[10px] font-bold uppercase tracking-[0.24em] text-[#FAF8F5]/60">
                    Official Payment Details
                  </p>
                  <div className="mt-2 font-sans text-[13px] text-[#FAF8F5]/80 space-y-1">
                    <p>
                      <span className="text-[#FAF8F5]/60">Mobile Money Name:</span>{" "}
                      <span className="font-bold text-[#FAF8F5]">{MOMO_DETAILS.name}</span>
                    </p>
                    <p>
                      <span className="text-[#FAF8F5]/60">MoMo Number:</span>{" "}
                      <span className="font-bold text-[#FAF8F5]">{MOMO_DETAILS.formattedNumber}</span>
                    </p>
                  </div>
                </div>

                {/* Official Social Media Channels */}
                <div className="border-t border-[#FAF8F5]/10 pt-5">
                  <p className="font-sans text-[10px] font-bold uppercase tracking-[0.24em] text-[#FAF8F5]/60 mb-3">
                    Connect With Us
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={SOCIAL_LINKS.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[#FAF8F5]/20 bg-[#FAF8F5]/10 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF8F5] hover:bg-[#FAF8F5]/20 transition-colors"
                    >
                      <Instagram className="h-3.5 w-3.5" />
                      Instagram: @sernaselegancy
                      <ExternalLink className="h-3 w-3 opacity-60" />
                    </a>

                    <a
                      href={SOCIAL_LINKS.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[#FAF8F5]/20 bg-[#FAF8F5]/10 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF8F5] hover:bg-[#FAF8F5]/20 transition-colors"
                    >
                      <span className="font-bold text-xs">♪</span>
                      TikTok: @serwaa_naya
                      <ExternalLink className="h-3 w-3 opacity-60" />
                    </a>
                  </div>
                </div>

                {/* Direct WhatsApp CTA */}
                <a
                  href={`https://wa.me/${VENDOR_WHATSAPP}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex w-full items-center justify-center border border-[#FAF8F5] bg-[#FAF8F5] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#181615] transition-opacity hover:opacity-90"
                >
                  Direct Inquiries on WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
