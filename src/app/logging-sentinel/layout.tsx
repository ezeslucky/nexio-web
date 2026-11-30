import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Logging Sentinel | Real-Time Log & Trace Auditor | Nexio",
  description:
    "Monitor distributed systems, detect syntax and logic regressions, and audit application telemetry in real time with autonomous AI agent intelligence.",
  alternates: {
    canonical: "https://www.technexio.me/logging-sentinel",
  },
  openGraph: {
    title: "AI Logging Sentinel | Real-Time Log & Trace Auditor | Nexio",
    description:
      "Monitor distributed systems, detect syntax and logic regressions, and audit application telemetry in real time.",
    url: "https://www.technexio.me/logging-sentinel",
    siteName: "Nexio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Logging Sentinel | Real-Time Log & Trace Auditor | Nexio",
    description:
      "Monitor distributed systems, detect syntax and logic regressions, and audit application telemetry in real time.",
  },
};

const schemaJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": "https://www.technexio.me/logging-sentinel#webapp",
      name: "AI Logging Sentinel",
      url: "https://www.technexio.me/logging-sentinel",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "All",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      description:
        "Monitor distributed systems, detect syntax and logic regressions, and audit application telemetry in real time with autonomous AI agent intelligence.",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.technexio.me",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "AI Logging Sentinel",
          item: "https://www.technexio.me/logging-sentinel",
        },
      ],
    },
  ],
};

export default function LoggingSentinelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
      />
      {children}
    </>
  );
}
