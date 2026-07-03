import { landingContent } from "@/data/content";
import "@/styles/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://business-breakfast.example"
  ),
  title: landingContent.seo.title,
  description: landingContent.seo.description,
  openGraph: {
    title: landingContent.seo.ogTitle,
    description: landingContent.seo.ogDescription,
    images: [landingContent.seo.ogImage],
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
