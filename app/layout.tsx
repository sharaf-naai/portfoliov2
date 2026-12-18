import type { Metadata } from "next";
import { me } from "@/lib/content";
import "./portfolio.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sharafnaai.dev"),
  title: `${me.signature} | Web Developer in Morocco`,
  description: `Sharaf Naai (also known as Charaf Naai) is a web developer in Morocco, designing and building distinctive websites for people and brands.`,
  alternates: { canonical: "/" },
  keywords: ["Sharaf Naai", "Charaf Naai", "Sharaf N. Naai", "web developer Morocco", "website designer Morocco"],
  openGraph: {
    type: "website",
    url: "https://sharafnaai.dev",
    title: "Sharaf Naai | Web Developer in Morocco",
    description: "Portfolio of Sharaf Naai, web developer and website designer in Morocco.",
    siteName: "Sharaf Naai",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
