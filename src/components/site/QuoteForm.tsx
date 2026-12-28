import { useLocalization } from "@/lib/i18n";
import { useId, useState } from "react";
import { toast } from "sonner";

const COUNTRIES = [
  "Germany",
  "Spain",
  "Italy",
  "France",
  "Netherlands",
  "Belgium",
  "Cyprus",
  "United Kingdom",
  "Greece",
  "Poland",
  "United States",
  "UAE",
  "Saudi Arabia",
  "Other",
];

export function QuoteForm({ dark = false }: { dark?: boolean }) {
  const { translate } = useLocalization();
  const fieldId = useId();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target as HTMLFormElement;
    const fd = new FormData(form);

    const now = new Date();
    const submissionDate = now.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    const submissionTime = now.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });

    const payload = {
      fullName: fd.get("name") as string,
      company: fd.get("company") as string,
      country: fd.get("country") as string,
      port: fd.get("port") as string,
      email: fd.get("email") as string,
      phone: fd.get("phone") as string,
      product: fd.get("product") as string,
      qty: fd.get("qty") as string,
      message: fd.get("message") as string,
      submissionDate,
      submissionTime,
    };

    try {
      // POST to our Vercel API proxy — avoids all browser CORS restrictions
      const res = await fetch("/api/submit-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error(await res.text());

      form.reset();
      toast.success(translate("Inquiry received!"), {
        description: translate("Our export team will respond within 24 hours."),
      });
    } catch {
      toast.error(translate("Submission failed"), {
        description: translate("Please email us directly at granitebridgeexports@gmail.com"),
      });
    } finally {
      setLoading(false);
    }
  };

  const base = dark
    ? "bg-transparent border-b border-white/20 text-bone placeholder:text-bone/40 focus:border-gold"
    : "bg-transparent border-b border-onyx/20 text-onyx placeholder:text-onyx/40 focus:border-gold";
  const inp = `w-full px-0 py-3 text-sm outline-none transition-colors ${base}`;
  const lbl = `text-[10px] uppercase tracking-[0.22em] ${dark ? "text-bone/50" : "text-onyx/50"} mb-1 block`;

  return (
    <form
      aria-label={translate("Request Quote")}
      onSubmit={onSubmit}
      onInvalid={(event) => {
        const field = event.target;
        if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement) {
          if (field.validity.valueMissing)
            field.setCustomValidity(translate("Please complete this field."));
          else if (field.validity.typeMismatch)
            field.setCustomValidity(translate("Please enter a valid email address."));
        }
      }}
      onInput={(event) => {
        const field = event.target;
        if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement)
          field.setCustomValidity("");
      }}
      className="grid gap-6 md:grid-cols-2"
    >
      <div>
        <label className={lbl} htmlFor={fieldId + "-name"}>
          {translate("Full Name *")}
        </label>
        <input
          required
          name="name"
          id={fieldId + "-name"}
          className={inp}
          placeholder="John Müller"
        />
      </div>
      <div>
        <label className={lbl} htmlFor={fieldId + "-company"}>
          {translate("Company *")}
        </label>
        <input
          required
          name="company"
          id={fieldId + "-company"}
          className={inp}
          placeholder="Acme Stone GmbH"
        />
      </div>
      <div>
        <label className={lbl} htmlFor={fieldId + "-country"}>
          {translate("Country *")}
        </label>
        <select
          required
          name="country"
          id={fieldId + "-country"}
          className={`${inp} appearance-none`}
        >
          <option value="" className="text-onyx">
            {translate("Select country")}
          </option>
          {COUNTRIES.map((c) => (
            <option key={c} value={c} className="text-onyx">
              {translate(c)}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className={lbl} htmlFor={fieldId + "-port"}>
          {translate("Destination Port")}
        </label>
        <input
          name="port"
          id={fieldId + "-port"}
          className={inp}
          placeholder={translate("e.g. Hamburg, Valencia")}
        />
      </div>
      <div>
        <label className={lbl} htmlFor={fieldId + "-email"}>
          {translate("Email *")}
        </label>
        <input
          required
          type="email"
          name="email"
          id={fieldId + "-email"}
          className={inp}
          placeholder="you@company.com"
        />
      </div>
      <div>
        <label className={lbl} htmlFor={fieldId + "-phone"}>
          {translate("Phone")}
        </label>
        <input
          name="phone"
          id={fieldId + "-phone"}
          className={inp}
          placeholder="+49 30 1234 5678"
        />
      </div>
      <div>
        <label className={lbl} htmlFor={fieldId + "-product"}>
          {translate("Product Requirement *")}
        </label>
        <input
          required
          name="product"
          id={fieldId + "-product"}
          className={inp}
          placeholder={translate("Black Galaxy slabs 18mm")}
        />
      </div>
      <div>
        <label className={lbl} htmlFor={fieldId + "-qty"}>
          {translate("Quantity")}
        </label>
        <input
          name="qty"
          id={fieldId + "-qty"}
          className={inp}
          placeholder={translate("2 × 40ft containers")}
        />
      </div>
      <div className="md:col-span-2">
        <label className={lbl} htmlFor={fieldId + "-message"}>
          {translate("Project Details")}
        </label>
        <textarea
          name="message"
          id={fieldId + "-message"}
          rows={4}
          className={`${inp} resize-none`}
          placeholder={translate("Tell us about your project, timeline, finishes, dimensions…")}
        />
      </div>
      <div className="md:col-span-2 flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-2">
        <button type="submit" disabled={loading} className="btn-gold rounded-full">
          {loading ? translate("Sending…") : translate("Get a Quotation in 24 Hours")}
        </button>
        <span className={`text-xs ${dark ? "text-bone/40" : "text-onyx/50"}`}>
          {translate("Direct response from our export desk. No intermediaries.")}
        </span>
      </div>
    </form>
  );
}
