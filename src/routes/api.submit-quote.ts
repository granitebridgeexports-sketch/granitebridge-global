import { createFileRoute } from "@tanstack/react-router";
import { submitQuote } from "@/lib/submit-quote.server";

export const Route = createFileRoute("/api/submit-quote")({
  server: {
    handlers: {
      POST: ({ request }) => submitQuote(request),
      OPTIONS: ({ request }) => submitQuote(request),
    },
  },
});
