import { me } from "@/lib/content";
import type { Metadata } from "next";
import { Archivo_Black, Instrument_Serif, Inter, JetBrains_Mono, Mrs_Saint_Delafield, Orbitron } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import PaintTrail from "@/components/PaintTrail";
import Nav from "@/components/Nav";
import "./globals.css";

const archivo = Archivo_Black({ weight: "400", subsets: ["latin"], variable: "--font-archivo" });
const instrument = Instrument_Serif({ weight: "400", style: ["normal", "italic"], subsets: ["latin"], variable: "--font-instrument" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const signature = Mrs_Saint_Delafield({ weight: "400", subsets: ["latin"], variable: "--font-signature" });
const orbitron = Orbitron({ weight: "900", subsets: ["latin"], variable: "--font-orbitron" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  title: `${me.name} — ${me.title}`,
  description: `Portfolio of ${me.name}, ${me.title.toLowerCase()} based in ${me.location}.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${instrument.variable} ${inter.variable} ${jetbrains.variable} ${signature.variable} ${orbitron.variable}`}>
      <body className="font-sans">
        <SmoothScroll />
        <Nav />
        {children}
        <PaintTrail />
      </body>
    </html>
  );
}
