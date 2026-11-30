import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Diagram Studio | Architecture & Infrastructure Canvas | Nexio",
  description:
    "Design software architecture, visualize cloud infrastructure, and generate diagrams with AI on an infinite canvas with zero context switching.",
  alternates: {
    canonical: "https://www.technexio.me/diagram-studio",
  },
  openGraph: {
    title: "AI Diagram Studio | Architecture & Infrastructure Canvas | Nexio",
    description:
      "Design software architecture, visualize cloud infrastructure, and generate diagrams with AI on an infinite canvas.",
    url: "https://www.technexio.me/diagram-studio",
    siteName: "Nexio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Diagram Studio | Architecture & Infrastructure Canvas | Nexio",
    description:
      "Design software architecture, visualize cloud infrastructure, and generate diagrams with AI on an infinite canvas.",
  },
};

const schemaJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": "https://www.technexio.me/diagram-studio#webapp",
      name: "AI Diagram Studio",
      url: "https://www.technexio.me/diagram-studio",
      applicationCategory: "DesignApplication",
      operatingSystem: "All",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      description:
        "Design software architecture, visualize cloud infrastructure, and generate diagrams with AI on an infinite canvas with zero context switching.",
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
          name: "AI Diagram Studio",
          item: "https://www.technexio.me/diagram-studio",
        },
      ],
    },
  ],
};

export default function DiagramStudioLayout({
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
