import { Check, MapPin, Instagram, ExternalLink } from "lucide-react";
import { MOMO_DETAILS, SOCIAL_LINKS, VENDOR_WHATSAPP } from "@/lib/constants";
import { Reveal } from "@/components/ui/Reveal";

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
                  <li key={c} className="flex items-start gap-3 text-xs text-[#FAF8F5]/80">
                    <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#FAF8F5]/10 text-[#FAF8F5]">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Right column: Trust Card / Business Card */}
          <Reveal delay={150}>
            <div className="flex flex-col justify-between h-full border border-white/10 bg-white/[0.05] p-8 sm:p-10">
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-6">
                  <div>
                    <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[#FAF8F5]/60">
                      Official Vendor Details
                    </p>
                    <p className="mt-1 font-sans font-extrabold text-xl uppercase tracking-tight text-[#FAF8F5]">
                      Nana Yaa Omane Mensah
                    </p>
                    <p className="text-xs text-[#FAF8F5]/60">Founder & Curator</p>
                  </div>
                  <div className="h-10 w-10 rounded-full border border-white/20 flex items-center justify-center font-serif text-lg font-bold">
                    FL
                  </div>
                </div>

                {/* Delivery stats grid */}
                <div className="mt-8 grid grid-cols-3 gap-4 border-b border-white/10 pb-8 text-center">
                  {STATS.map((s) => (
                    <div key={s.label}>
                      <p className="font-sans font-extrabold text-2xl sm:text-3xl text-[#FAF8F5]">
                        {s.value}
                      </p>
                      <p className="mt-1 font-sans text-[10px] uppercase tracking-wider text-[#FAF8F5]/60">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Contact & Location details */}
                <div className="mt-8 space-y-4 text-xs text-[#FAF8F5]/75">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-[#FAF8F5]/60 shrink-0" />
                    <span>Accra, Ghana &middot; Dispatching nationwide to all 16 regions</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Instagram className="h-4 w-4 text-[#FAF8F5]/60 shrink-0" />
                    <a
                      href={SOCIAL_LINKS.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors underline underline-offset-4"
                    >
                      @sernaselegancy
                    </a>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp CTA */}
              <div className="mt-10 pt-6 border-t border-white/10">
                <a
                  href={`https://wa.me/${VENDOR_WHATSAPP}?text=${encodeURIComponent("Hello Finesse Loafers, I have an inquiry about your collections.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#FAF8F5] px-6 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#181615] transition-all hover:bg-white hover:opacity-95"
                >
                  Direct WhatsApp Inquiry
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
