import type { Metadata } from "next";
import { me } from "@/lib/content";
import "./portfolio.css";

export const metadata: Metadata = {
  title: `${me.name} — ${me.title}`,
  description: `Portfolio of ${me.signature}, ${me.title.toLowerCase()} based in ${me.location}.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
