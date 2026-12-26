import Image from "next/image";
import { processSteps } from "@/lib/content";
import { frenchSteps } from "@/lib/french";
import ChapterHeading from "./ChapterHeading";
import "./approach.css";

export default function Approach({ fr }: { fr: boolean }) {
  return (
    <section id="process" aria-labelledby="process-title">
      <svg className="gold-thread" aria-hidden="true"><path /></svg>
      <div className="seal" aria-hidden="true" />
      <div className="approach-intro">
        <ChapterHeading index={3} fr={fr} />
        <p>{fr ? <>Du premier échange<br />au dernier détail.</> : <>From the first conversation<br />to the final detail.</>}</p>
      </div>
      <ol className="chapters">
        {(fr ? frenchSteps : processSteps).map(({ title, statement, description, label }, i) => (
          <li key={title}>
            <div className="plate">
              <Image fill unoptimized src={`/approach/${processSteps[i].title.toLowerCase()}.webp`} alt="" />
            </div>
            <div className="chapter-copy">
              <span aria-hidden="true">{["I", "II", "III", "IV"][i]}</span>
              <h3>{title}</h3>
              <p className="chapter-phrase">{statement}</p>
              <p className="studio-body">{description}</p>
              <p className="studio-label">{label}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="endorsement">
        <p>{fr ? <>Du début à la fin,<br />nous engageons <i>notre nom</i><br />dans chaque réalisation.</> :
          <>From beginning to end,<br /><i>our name</i> stands behind the work.</>}</p>
        <svg viewBox="0 0 260 90" role="img" aria-label="Sharaf">
          <path pathLength="1" d="M0 58 C21 58 76 22 68 15 C60 7 17 28 26 37 C31 43 66 43 58 54 C49 66 7 75 12 64 C17 55 57 53 73 39 C89 25 98 4 89 10 C81 14 65 52 62 60 C70 49 83 38 79 48 C73 64 83 57 95 48 C103 42 108 43 105 47 C100 40 85 56 91 58 Q95 60 106 46 C95 69 117 52 120 41 Q113 43 124 45 C132 45 116 61 128 56 L143 46 C154 38 155 45 153 45 C149 39 133 56 139 57 Q145 57 155 43 C142 71 176 41 191 19 C205 -3 181 10 170 44 C166 56 156 85 161 82 C171 76 180 56 168 53 C160 50 211 45 260 35" />
        </svg>
      </div>
    </section>
  );
}
