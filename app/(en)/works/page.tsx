import { Editorial, metadataFor } from "@/components/Editorial";
import { section } from "@/lib/sections";
import { Works } from "@/components/Works";
import { Invitation } from "@/components/Shell";

const lang = "en";
const fr = false;
const entry = section(lang, "works");
export const metadata = metadataFor(lang, entry);

export default function Page() {
  return <Editorial customHeading lang={lang} entry={entry}>
    <Works lang={lang} />
    <Invitation fr={fr} />
  </Editorial>;
}
