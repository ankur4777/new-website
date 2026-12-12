import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import "./design-studio.css";
import "./spark-catch.css";
import "./domino-logic.css";
import "./project-builder.css";
import "./concept-preview.css";
import "./expertise.css";
import "./responsive.css";
import "./studio-light.css";
import SiteShell from "@/components/studio/site-shell";
import { siteOrigin } from "@/lib/site-origin";
import { company } from "@/lib/studio-content";
const origin = siteOrigin();
export const metadata: Metadata = {
  ...(origin ? { metadataBase: new URL(origin) } : {}),
  openGraph: { type: "website", siteName: company.name },
  title: {
    default: `${company.name} — Digital, done differently.`,
    template: `%s | ${company.name}`,
  },
  description:
    "A different perspective on digital. Digital marketing, websites, web applications, custom software, mobile apps, graphic design and video editing.",
  icons: { icon: "/favicon.svg" },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
