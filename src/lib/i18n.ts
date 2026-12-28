import { useRouter, type AnyRouteMatch } from "@tanstack/react-router";
import { alternateLinks, localizedPath, SITE_ORIGIN, type Locale } from "./locale";

export type Messages = Record<string, string>;

function translator(catalog: Messages) {
  return <T>(message: T, values: readonly unknown[] = []): T extends string ? string : T => {
    const translation =
      typeof message === "string"
        ? (Object.hasOwn(catalog, message) ? catalog[message] : message).replace(
            /\{\{(\d+)\}\}/g,
            (placeholder, index: string) => String(values[Number(index)] ?? placeholder),
          )
        : message;
    return translation as T extends string ? string : T;
  };
}

export function useLocalization() {
  const { locale, messages } = useRouter().options.context as {
    locale: Locale;
    messages: Messages;
  };
  const translate = translator(messages);
  return {
    locale,
    translate,
    href: (path: string) => localizedPath(locale, path),
    whatsapp: (message: string, values?: readonly unknown[]) =>
      `https://wa.me/919392753192?text=${encodeURIComponent(translate(message, values))}`,
  };
}

type Head = {
  meta?: AnyRouteMatch["meta"];
  links?: AnyRouteMatch["links"];
  scripts?: AnyRouteMatch["headScripts"];
};

export function localizedHead<Context>(
  head: (context: Context, translate: ReturnType<typeof translator>) => Head,
) {
  return (context: Context & { match: AnyRouteMatch; matches: AnyRouteMatch[] }): Head => {
    const locale: Locale = context.match.context.locale ?? "en";
    const result = head(context, translator(context.match.context.messages ?? {}));
    if (context.matches.at(-1)?.id !== context.match.id) return result;
    const path = context.match.pathname.replace(/\/$/, "") || "/";
    const canonical = SITE_ORIGIN + localizedPath(locale, path);
    return {
      ...result,
      meta: [
        ...(result.meta ?? []).filter((meta) => meta?.property !== "og:url"),
        { property: "og:url", content: canonical },
      ],
      links: [
        ...(result.links ?? []).filter((link) => link?.rel !== "canonical"),
        { rel: "canonical", href: canonical },
        ...alternateLinks(path),
      ],
    };
  };
}
