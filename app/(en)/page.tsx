import Portfolio from "@/components/Portfolio";
import { portfolioMetadata } from "@/lib/seo";

export const metadata = portfolioMetadata("en");

export default function Home() {
  return <Portfolio lang="en" />;
}
