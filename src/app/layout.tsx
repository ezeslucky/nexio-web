import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 5,
  themeColor: "#fff7ed",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.technexio.me"),
  title: "Nexio — Your Knowledge. Your Canvas. Your Intelligence.",
  description:
    "Nexio unifies knowledge, creativity, presentations, and AI automation in one powerful workspace. Think freely, connect ideas, and turn complex workflows into intelligent systems.",
  keywords: [
    "Nexio",
    "infinite canvas",
    "knowledge operating system",
    "AI automation",
    "node-based workflows",
    "visual workspace",
    "local-first",
    "open source",
    "Notion alternative",
    "Miro alternative",
    "n8n alternative",
  ],
  alternates: {
    canonical: "https://www.technexio.me",
  },
  openGraph: {
    title: "Nexio — Your Knowledge. Your Canvas. Your Intelligence.",
    description:
      "One infinite canvas. Your entire knowledge system. AI workflows that actually do the work.",
    url: "https://www.technexio.me",
    siteName: "Nexio",
    type: "website",
    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
        alt: "Nexio Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexio — Your Knowledge. Your Canvas. Your Intelligence.",
    description:
      "One infinite canvas. Your entire knowledge system. AI workflows that actually do the work.",
    creator: "@ezeslucky",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

const schemaJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.technexio.me/#organization",
      name: "Nexio",
      url: "https://www.technexio.me",
      logo: "https://www.technexio.me/icon.png",
      sameAs: [
        "https://github.com/ezeslucky/nexio",
        "https://x.com/ezeslucky",
        "https://www.linkedin.com/in/ezeslucky",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.technexio.me/#website",
      url: "https://www.technexio.me",
      name: "Nexio",
      publisher: {
        "@id": "https://www.technexio.me/#organization",
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.technexio.me/#software",
      name: "Nexio",
      operatingSystem: "Windows, macOS, Linux, Web",
      applicationCategory: "ProductivityApplication",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      description:
        "Local-first infinite canvas knowledge operating system and AI automation engine.",
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.technexio.me/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What makes Nexio different from fragmented tools like Notion, Miro, or n8n?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Instead of forcing you to jump between separate apps for writing docs, drawing whiteboards, organizing databases, and building automations, Nexio combines them on a single infinite canvas. A paragraph in a document can be detached onto the whiteboard, grouped into a slide, or fed directly into an AI workflow without exporting or context switching."
          }
        },
        {
          "@type": "Question",
          "name": "How does the local-first architecture work when offline?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "All documents, databases, and canvases are stored locally in an embedded SQLite database on your machine. Reads and writes take less than 1 millisecond. When you collaborate with others or connect to the network, Yjs Conflict-Free Replicated Data Types (CRDTs) automatically reconcile changes in the background without sync conflicts."
          }
        },
        {
          "@type": "Question",
          "name": "Can I run private local AI models like Ollama or vLLM?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Nexio supports both hosted providers (OpenAI, Anthropic Claude 3.5, Fal AI) and 100% private local LLM endpoints via Ollama, LM Studio, or vLLM. Your sensitive documents and proprietary codebase never need to leave your local network."
          }
        },
        {
          "@type": "Question",
          "name": "Is Nexio truly open source and self-hostable?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Nexio is licensed under the Apache 2.0 open source license. You can spin up a self-hosted instance using a single Docker command with zero cloud dependencies or vendor telemetry."
          }
        },
        {
          "@type": "Question",
          "name": "How do node-based automations interact with my canvas?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nexio workflows have direct programmatic access to the canvas DOM. A node can ingest an incoming webhook, summarize the payload with an LLM, and directly spawn a visual sticky note, append a row to a database, or render a presentation slide in real time."
          }
        },
        {
          "@type": "Question",
          "name": "Can I import existing notes from Notion, Obsidian, or Markdown?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Nexio provides 1-click importers for Notion ZIP exports, Markdown folders, and CSV files, preserving nested hierarchies, links, and relational properties."
          }
        }
      ]
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-white-orange-mix text-[#1c1917] selection:bg-orange-500/20 selection:text-[#1c1917] antialiased">
        {children}
      </body>
    </html>
  );
}
