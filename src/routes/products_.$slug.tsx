import { useLocalization, localizedHead } from "@/lib/i18n";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { findProduct, PRODUCTS, type Product } from "@/lib/products";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/products_/$slug")({
  loader: ({ params }: { params: { slug: string } }) => {
    const product = findProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: localizedHead(({ loaderData }: { loaderData?: { product: Product } }, translate) => ({
    meta: [
      {
        title: loaderData?.product
          ? translate("{{0}} — Premium {{1}} | GraniteBridge", [
              loaderData.product.name,
              translate(loaderData.product.family + " Granite"),
            ])
          : translate("Granite"),
      },
      {
        name: "description",
        content:
          translate(loaderData?.product?.description) ??
          translate("Premium Indian granite for export."),
      },
      {
        property: "og:title",
        content: translate(loaderData?.product?.name) ?? translate("Granite"),
      },
      { property: "og:description", content: translate(loaderData?.product?.tagline) ?? "" },
      { property: "og:image", content: loaderData?.product?.image ?? "" },
    ],
  })),
  component: ProductDetail,
  notFoundComponent: function LocalNotFound() {
    const { translate } = useLocalization();
    return (
      <div className="min-h-screen flex items-center justify-center bg-bone">
        <div className="text-center">
          <p className="eyebrow">{translate("Not Found")}</p>
          <h1 className="font-display text-4xl mt-3 text-onyx">
            {translate("This product doesn't exist.")}
          </h1>
          <Link to="/products" className="btn-ghost-dark rounded-full mt-6 inline-flex">
            {translate("View Catalogue")}
          </Link>
        </div>
      </div>
    );
  },
});

function ProductDetail() {
  const { translate, whatsapp } = useLocalization();
  const { product: p } = Route.useLoaderData() as { product: Product };
  const related = PRODUCTS.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <>
      <section className="pt-32 pb-20 bg-bone">
        <div className="container-wide grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="aspect-[4/3] overflow-hidden bg-stone">
              <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pt-8">
            <div className="text-[10px] uppercase tracking-[0.28em] text-gold mb-3">
              {translate(p.family + " Granite")} · {translate(p.origin)}
            </div>
            <h1 className="font-display text-5xl lg:text-6xl text-onyx leading-[1]">{p.name}</h1>
            <p className="mt-6 text-lg text-onyx/65 italic font-display">{translate(p.tagline)}</p>
            <p className="mt-6 text-onyx/70 leading-relaxed">{translate(p.description)}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-gold rounded-full">
                {translate("Request Quote")}
              </Link>
              <a
                href={whatsapp(
                  "Hello GraniteBridge Exports, I am interested in requesting a commercial quote for {{0}} granite.",
                  [p.name],
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-dark rounded-full flex items-center gap-2 border border-onyx/20 hover:border-gold hover:text-gold transition-all duration-300 !py-3 !px-6 text-xs uppercase tracking-widest font-semibold"
              >
                {translate("WhatsApp Us")}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24 bg-onyx text-bone">
        <div className="container-wide grid gap-12 md:grid-cols-3">
          {(
            [
              { t: "Finishes", v: p.finishes },
              { t: "Thickness", v: p.thickness },
              { t: "Applications", v: p.applications },
            ] as { t: string; v: string[] }[]
          ).map((s) => (
            <div key={s.t}>
              <div className="text-[10px] uppercase tracking-[0.28em] text-gold mb-5">
                {translate(s.t)}
              </div>
              <ul className="space-y-3">
                {s.v.map((item) => (
                  <li key={item} className="text-lg font-display border-b border-white/10 pb-3">
                    {translate(item)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 bg-bone">
        <div className="container-wide">
          <div className="flex items-center gap-3 mb-10">
            <span className="hairline" />
            <span className="eyebrow">{translate("Also from our catalogue")}</span>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                to="/products/$slug"
                params={{ slug: r.slug }}
                className="group bg-white border border-[#E5E2DD] p-6 hover:border-gold/40 hover:-translate-y-1 hover:shadow-lg transition-all duration-500"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={r.image}
                    alt={r.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-onyx/5 group-hover:bg-transparent transition-colors duration-500" />
                </div>
                <div className="pt-5">
                  <div className="text-[10px] uppercase tracking-[0.28em] text-gold">
                    {translate(r.family + " Granite")}
                  </div>
                  <h3 className="font-display text-xl mt-1 text-onyx group-hover:text-gold transition-colors duration-300">
                    {r.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
