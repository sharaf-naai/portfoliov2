import Portfolio from "@/components/Portfolio";
import { portfolioMetadata } from "@/lib/seo";

export const metadata = portfolioMetadata("fr");

export default function Home() {
  return <Portfolio lang="fr" />;
}
