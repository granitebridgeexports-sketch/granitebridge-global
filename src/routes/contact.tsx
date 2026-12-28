import { useLocalization, localizedHead } from "@/lib/i18n";
import { createFileRoute } from "@tanstack/react-router";
import { QuoteForm } from "@/components/site/QuoteForm";
import { Reveal } from "@/components/site/Reveal";
import { Mail, Phone, MapPin, MessageCircle, Users } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: localizedHead((_context, translate) => ({
    meta: [
      { title: translate("Contact GraniteBridge Exports — Request a Quote in 24 Hours") },
      {
        name: "description",
        content: translate(
          "Request a quotation for Indian granite slabs, tiles, monuments, and cut-to-size. Our export desk responds within 24 hours.",
        ),
      },
      { property: "og:title", content: translate("Contact GraniteBridge Exports") },
      {
        property: "og:description",
        content: translate("Get a granite export quotation in 24 hours."),
      },
    ],
  })),
  component: ContactPage,
});

function ContactPage() {
  const { whatsapp, translate } = useLocalization();
  const contactInfo = (
    <>
      <ContactRow
        icon={Mail}
        label="Email"
        items={[
          {
            value: "granitebridgeexports@gmail.com",
            href: "mailto:granitebridgeexports@gmail.com",
          },
        ]}
      />
      <ContactRow
        icon={Phone}
        label="Phone"
        items={[
          { value: "+91 93927 53192", href: "tel:+919392753192" },
          { value: "+91 94924 42269", href: "tel:+919492442269" },
        ]}
      />
      <ContactRow
        icon={MessageCircle}
        label="WhatsApp"
        items={[
          {
            value: "+91 93927 53192",
            href: whatsapp("Hello GraniteBridge Exports, I'm interested in your granite products."),
          },
          {
            value: "+91 94924 42269",
            href: whatsapp("Hello GraniteBridge Exports, I'm interested in your granite products."),
          },
        ]}
      />
      <ContactRow
        icon={Users}
        label="Directors"
        items={[{ value: "RAYALA SAI SRUJAN" }, { value: "KANDHIMALLA SAI KARTHIK" }]}
      />
      <ContactRow
        icon={MapPin}
        label="Headquarters"
        items={[{ value: "Khammam, Telangana, India" }]}
      />
    </>
  );

  return (
    <section className="pt-32 pb-28 bg-onyx text-bone min-h-screen">
      <div className="container-wide grid gap-16 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="flex items-center gap-3 mb-6">
            <span className="hairline" />
            <span className="eyebrow">{translate("Contact Our Export Desk")}</span>
          </div>
          <h1 className="font-display text-5xl lg:text-7xl leading-[1]">
            {translate("Get a quotation in")}{" "}
            <span className="text-gold italic font-light">{translate("24 hours.")}</span>
          </h1>
          <p className="mt-8 text-bone/65 leading-relaxed max-w-md">
            {translate(
              "Tell us about your project, destination port, and quantity. A dedicated export coordinator will respond directly — no automated replies, no call centers.",
            )}
          </p>

          <div className="mt-14 space-y-6 hidden lg:block">{contactInfo}</div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7 lg:pt-4">
          <QuoteForm dark />
          <div className="mt-14 space-y-6 lg:hidden">{contactInfo}</div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  items,
}: {
  icon: typeof Mail;
  label: string;
  items: { value: string; href?: string }[];
}) {
  const { translate } = useLocalization();
  return (
    <div className="flex items-start gap-4">
      <Icon className="size-5 text-gold mt-1" strokeWidth={1.4} />
      <div>
        <div className="text-[10px] uppercase tracking-[0.28em] text-bone/40">
          {translate(label)}
        </div>
        <div className="space-y-1.5 mt-1">
          {items.map((item, idx) =>
            item.href ? (
              <a
                key={idx}
                href={item.href}
                className="block text-base text-bone hover:text-gold transition-colors"
                {...(item.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {item.value}
              </a>
            ) : (
              <div key={idx} className="text-base text-bone">
                {item.value}
              </div>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
