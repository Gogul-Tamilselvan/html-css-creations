import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

const SITE_URL = "/bi3/index.html";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "BI3 Wellness Spa — Luxury Massage & Wellness Rituals" },
      {
        name: "description",
        content:
          "BI3 Wellness Spa is a modern luxury wellness retreat offering Thai, Ayurvedic, aroma and deep-tissue therapies in private suites.",
      },
      { property: "og:title", content: "BI3 Wellness Spa — Luxury Massage & Wellness Rituals" },
      {
        property: "og:description",
        content: "A modern wellness retreat for restorative massage, Ayurvedic care and quiet luxury.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Index() {
  useEffect(() => {
    window.location.replace(SITE_URL);
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <p className="text-sm text-muted-foreground">
        Opening BI3 Wellness Spa…{" "}
        <a className="underline" href={SITE_URL}>
          Continue
        </a>
      </p>
    </div>
  );
}
