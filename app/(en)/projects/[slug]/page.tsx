import CaseStudy, { caseMetadata, type CaseProps } from "@/components/CaseStudy";

export { generateStaticParams } from "@/components/CaseStudy";
export const dynamicParams = false;

export async function generateMetadata({ params }: CaseProps) {
  return caseMetadata((await params).slug, "en");
}

export default async function Project({ params }: CaseProps) {
  return <CaseStudy slug={(await params).slug} lang="en" />;
}
