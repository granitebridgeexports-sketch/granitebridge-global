import { useLocalization, localizedHead } from "@/lib/i18n";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { QuoteForm } from "@/components/site/QuoteForm";
import { Reveal } from "@/components/site/Reveal";
import shippingImg from "@/assets/shipping.jpg";

import { COUNTRIES, type CountryData } from "@/lib/export-markets";

export const Route = createFileRoute("/exporter/$country")({
  loader: ({ params }: { params: { country: string } }) => {
    if (!Object.hasOwn(COUNTRIES, params.country)) throw notFound();
    return { country: COUNTRIES[params.country], slug: params.country };
  },
  head: localizedHead(
    ({ loaderData }: { loaderData?: { country: CountryData; slug: string } }, translate) => ({
      meta: [
        {
          title: translate("Granite Exporter in {{0}} — Premium Indian Granite | GraniteBridge", [
            translate(loaderData?.country?.name ?? ""),
          ]),
        },
        {
          name: "description",
          content: translate(
            "GraniteBridge Exports supplies premium Indian granite slabs, tiles, and monuments to importers and developers in {{0}}. Direct shipping to {{1}}.",
            [
              translate(loaderData?.country?.name ?? ""),
              translate(loaderData?.country?.port ?? ""),
            ],
          ),
        },
        {
          property: "og:title",
          content: translate("Granite Exporter in {{0}}", [
            translate(loaderData?.country?.name ?? ""),
          ]),
        },
        {
          property: "og:description",
          content: translate("Container loads of premium Indian granite shipped to {{0}}.", [
            translate(loaderData?.country?.name ?? ""),
          ]),
        },
      ],
    }),
  ),
  component: CountryPage,
  notFoundComponent: function LocalNotFound() {
    const { translate } = useLocalization();
    return (
      <div className="min-h-screen flex items-center justify-center bg-bone">
        <Link to="/markets" className="btn-ghost-dark rounded-full">
          {translate("View All Markets")}
        </Link>
      </div>
    );
  },
});

function CountryPage() {
  const { translate } = useLocalization();
  const { country: c } = Route.useLoaderData() as { country: CountryData };
  return (
    <>
      <section className="relative pt-40 pb-24 bg-onyx text-bone overflow-hidden">
        <img
          src={shippingImg}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-onyx via-onyx/85 to-onyx" />
        <div className="container-wide relative">
          <div className="flex items-center gap-3 mb-6">
            <span className="hairline" />
            <span className="eyebrow">
              {translate("Indian Granite Exporter ·")} {translate(c.name)}
            </span>
          </div>
          <h1 className="font-display text-5xl lg:text-7xl max-w-4xl leading-[1]">
            {translate("Premium Indian granite,")}{" "}
            <span className="italic text-gold font-light">
              {translate("shipped to")} {translate(c.name)}.
            </span>
          </h1>
          <p className="mt-8 max-w-2xl text-bone/70 text-lg leading-relaxed">
            {translate(c.intro)}
          </p>
        </div>
      </section>

      <section className="py-24 bg-bone">
        <div className="container-wide grid gap-8 lg:grid-cols-3">
          {[
            { t: "Discharge Ports", v: c.ports },
            { t: "Typical Transit", v: "18–35 days from Indian load port" },
            {
              t: "Documentation",
              v: "B/L, CoO, MSDS, fumigation, packing list, commercial invoice",
            },
          ].map((b) => (
            <Reveal key={b.t}>
              <div className="bg-white border border-[#E5E2DD] p-8 hover:border-gold/30 hover:shadow-lg transition-all duration-500 h-full">
                <div className="text-[10px] uppercase tracking-[0.28em] text-gold">
                  {translate(b.t)}
                </div>
                <div className="mt-4 font-display text-2xl text-onyx leading-snug">
                  {translate(b.v)}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-onyx text-bone py-24">
        <div className="container-wide grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 className="font-display text-4xl lg:text-5xl">
              {translate("Request a quote for")} {translate(c.name)}.
            </h2>
            <p className="mt-6 text-bone/65">
              {translate(
                "Tell us your destination port and requirements. Our export desk responds within 24 hours.",
              )}
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <QuoteForm dark />
          </Reveal>
        </div>
      </section>
    </>
  );
}
