import * as Dropdown from "@radix-ui/react-dropdown-menu";
import { useLocation } from "@tanstack/react-router";
import { Check, Globe } from "lucide-react";
import { useLocalization } from "@/lib/i18n";
import { LANGUAGES, LOCALES, LOCALE_STORAGE_KEY, localizedPath } from "@/lib/locale";

export function LanguageSelector() {
  const { locale, translate } = useLocalization();
  const { pathname, searchStr, hash } = useLocation();

  return (
    <Dropdown.Root dir={locale === "ar" ? "rtl" : "ltr"} modal={false}>
      <Dropdown.Trigger
        className="flex shrink-0 items-center gap-1.5 rounded-full px-2 py-2 text-xs font-semibold text-[#D4AF6A] outline-none transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-gold"
        aria-label={`${translate("Language")}, ${LANGUAGES[locale]}`}
      >
        <Globe className="size-5" aria-hidden="true" />
        <span>{locale.toUpperCase()}</span>
      </Dropdown.Trigger>
      <Dropdown.Portal>
        <Dropdown.Content
          aria-label={translate("Language")}
          align="end"
          sideOffset={10}
          collisionPadding={12}
          className="z-[60] w-48 max-w-[calc(100vw-24px)] max-h-[var(--radix-dropdown-menu-content-available-height)] overflow-y-auto rounded-xl border border-gold/40 bg-[#111111] p-1.5 text-sm text-white shadow-xl motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in motion-safe:data-[state=open]:slide-in-from-top-1"
        >
          <Dropdown.RadioGroup value={locale}>
            {LOCALES.map((code) => (
              <Dropdown.RadioItem
                key={code}
                value={code}
                lang={code}
                onSelect={() => {
                  try {
                    localStorage.setItem(LOCALE_STORAGE_KEY, code);
                  } catch {
                    // The URL still carries the language when storage is blocked.
                  }
                  if (code !== locale) {
                    const destination = localizedPath(code, pathname);
                    window.location.assign(destination + searchStr + (hash ? `#${hash}` : ""));
                  }
                }}
                className="flex cursor-pointer items-center justify-between gap-3 rounded-md px-3 py-2 outline-none data-[highlighted]:bg-gold/15 data-[state=checked]:text-[#D4AF6A]"
              >
                <bdi>{LANGUAGES[code]}</bdi>
                <Dropdown.ItemIndicator>
                  <Check className="size-4" aria-hidden="true" />
                </Dropdown.ItemIndicator>
              </Dropdown.RadioItem>
            ))}
          </Dropdown.RadioGroup>
        </Dropdown.Content>
      </Dropdown.Portal>
    </Dropdown.Root>
  );
}
