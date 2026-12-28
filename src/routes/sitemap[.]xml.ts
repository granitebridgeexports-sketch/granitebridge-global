import { createFileRoute } from "@tanstack/react-router";
import { alternateLinks, LOCALES, localizedPath, SITE_ORIGIN } from "@/lib/locale";
import { PRODUCTS } from "@/lib/products";
import { EXPORT_MARKETS } from "@/lib/export-markets";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const paths = [
          "/",
          "/about",
          "/products",
          "/process",
          "/markets",
          "/feedback",
          "/contact",
          ...PRODUCTS.map(({ slug }) => `/products/${slug}`),
          ...EXPORT_MARKETS.map((slug) => `/exporter/${slug}`),
        ];
        const entries = paths.flatMap((path) => {
          const alternates = alternateLinks(path)
            .map(
              ({ hrefLang, href }) =>
                `<xhtml:link rel="alternate" hreflang="${hrefLang}" href="${href}"/>`,
            )
            .join("");
          return LOCALES.map(
            (locale) =>
              `<url><loc>${SITE_ORIGIN}${localizedPath(locale, path)}</loc>${alternates}</url>`,
          );
        });
        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
          ...entries,
          "</urlset>",
        ].join("\n");
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
