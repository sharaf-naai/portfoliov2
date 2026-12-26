import { nav } from "@/lib/content";

export default function ChapterHeading({ index, fr }: { index: number; fr: boolean }) {
  const link = nav.links[index];
  const title = fr ? link.fr : link.label;
  const split = title.lastIndexOf(" ");
  return (
    <div className="chapter-heading">
      <span className="chapter-number">{link.numeral}</span>
      <h2 id={link.href.slice(1) + "-title"}>
        {split < 0 ? title : <>{title.slice(0, split)} <i>{title.slice(split + 1)}</i></>}
      </h2>
    </div>
  );
}
