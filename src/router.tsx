import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";
import { localeFromPath, localizedPath } from "./lib/locale";
import type { Messages } from "./lib/i18n";
import { routeTree } from "./routeTree.gen";

const currentPath = createIsomorphicFn()
  .server(() => getRequestUrl().pathname)
  .client(() => window.location.pathname);

const catalogs = import.meta.glob<Messages>("./lib/locales/*.json", { import: "default" });

export const getRouter = async () => {
  const locale = localeFromPath(currentPath());
  const messages = await catalogs[`./lib/locales/${locale}.json`]();
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient, locale, messages },
    rewrite:
      locale === "en"
        ? undefined
        : {
            input: ({ url }) => {
              const prefix = "/" + locale;
              if (url.pathname === prefix || url.pathname.startsWith(prefix + "/")) {
                url.pathname = url.pathname.slice(prefix.length) || "/";
              }
              return url;
            },
            output: ({ url }) => {
              url.pathname = localizedPath(locale, url.pathname);
              return url;
            },
          },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
