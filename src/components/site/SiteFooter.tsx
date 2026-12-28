import { useLocalization } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin } from "lucide-react";
import { PRODUCTS } from "@/lib/products";

export function SiteFooter() {
  const { translate, href, whatsapp } = useLocalization();
  return (
    <footer className="bg-[#0F0F0F] text-bone/70 border-t border-white/5">
      <div className="container-wide py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="GraniteBridge Exports Private Limited"
                className="h-auto object-contain flex-shrink-0"
                style={{ width: "130px", filter: "drop-shadow(0 0 8px rgba(212,175,55,0.3))" }}
              />
              <div>
                <div className="font-display text-xl text-bone font-bold">GraniteBridgeExports</div>
                <div className="text-[9px] uppercase tracking-[0.38em] text-gold/80 mt-0.5">
                  Private Limited
                </div>
              </div>
            </div>
            <p className="mt-6 text-sm leading-relaxed max-w-sm">
              {translate(
                "A professional Indian granite export company connecting the world's buyers with high-quality natural stone from India's finest quarries.",
              )}
            </p>
            <div className="mt-8 space-y-3 text-sm">
              <a
                href="mailto:granitebridgeexports@gmail.com"
                className="flex items-center gap-3 hover:text-gold transition-colors"
              >
                <Mail className="size-4 text-gold" /> granitebridgeexports@gmail.com
              </a>
              <div className="flex flex-col gap-2">
                <a
                  href="tel:+919392753192"
                  className="flex items-center gap-3 hover:text-gold transition-colors"
                >
                  <Phone className="size-4 text-gold" /> +91 93927 53192
                </a>
                <a
                  href="tel:+919492442269"
                  className="flex items-center gap-3 hover:text-gold transition-colors pl-7"
                >
                  +91 94924 42269
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="size-4 text-gold mt-0.5" />
                <span>{translate("Khammam · Telangana · India")}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="text-[10px] uppercase tracking-[0.3em] text-gold mb-5">
              {translate("Company")}
            </div>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/about" className="hover:text-gold transition">
                  {translate("About Us")}
                </Link>
              </li>
              <li>
                <Link to="/process" className="hover:text-gold transition">
                  {translate("Export Process")}
                </Link>
              </li>
              <li>
                <Link to="/markets" className="hover:text-gold transition">
                  {translate("Markets")}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-gold transition">
                  {translate("Contact")}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <div className="text-[10px] uppercase tracking-[0.3em] text-gold mb-5">
              {translate("Products")}
            </div>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/products" className="hover:text-gold transition">
                  {translate("All Products")}
                </Link>
              </li>
              {PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <Link
                    to="/products/$slug"
                    params={{ slug: p.slug }}
                    className="hover:text-gold transition"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
              <li>
                <a href={href("/#premium-stone-collection")} className="hover:text-gold transition">
                  {translate("Premium Collection")}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <div className="text-[10px] uppercase tracking-[0.3em] text-gold mb-5">
              {translate("B2B Export Support")}
            </div>
            <p className="text-sm mb-6 leading-relaxed">
              {translate(
                "Request our premium stone digital catalogue, inspection reports, or contact our coordinators directly.",
              )}
            </p>
            <div className="flex flex-col gap-3">
              <Link
                to="/contact"
                className="btn-gold !py-2.5 !px-5 text-center rounded-full text-xs"
              >
                {translate("Request Catalogue")}
              </Link>
              <a
                href={whatsapp(
                  "Hello GraniteBridge Exports, I would like to request your granite catalogue and price sheet.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 border border-gold/40 hover:border-gold bg-transparent text-gold hover:bg-gold/10 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300"
              >
                {translate("WhatsApp Us")}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4 text-xs text-bone/40">
          <div>
            © {new Date().getFullYear()}{" "}
            {translate("GraniteBridge Exports Pvt Ltd. All rights reserved.")}
          </div>
          <div className="flex gap-6">
            <Link to="/" className="hover:text-gold transition">
              {translate("Privacy Policy")}
            </Link>
            <Link to="/process" className="hover:text-gold transition">
              {translate("Quality Control")}
            </Link>
            <Link to="/markets" className="hover:text-gold transition">
              {translate("Global Export Policy")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
