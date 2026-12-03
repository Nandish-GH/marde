import Link from "next/link";
import { Editorial, PageIntro } from "../../components/v2/editorial";
import { researchPages } from "../../lib/content/research";
import { responseGuides } from "../../lib/content/response-guides";
import { pageMetadata } from "../metadata";
import s from "../../components/v2/editorial.module.css";
export const metadata = pageMetadata({ title: "Emergency-response robotics research", description: "MARDE perspectives on evidence, final access, human oversight and evaluating early-stage robotics.", path: "/research/" });
export default function Page() {
  return <Editorial>
    <PageIntro eyebrow="RESEARCH" title="Emergency-response robotics research and guides" text="Primary-source reading, practical evaluation questions and MARDE's development perspective. These resources are not reports of MARDE performance." />
    <div className={s.policy}>
      <section aria-labelledby="response-guides">
        <h2 id="response-guides">AED delivery and EMS evaluation guides</h2>
        <p>Start with the question you need to answer. MARDE is pre-prototype; the checklists describe proposed training exercises and requirements discussions.</p>
        <nav aria-label="Response guides" className={s.directory}><ul>{responseGuides.map(page => <li key={page.slug}><Link href={`/${page.slug}/`}>{page.title.replace(/ \| MARDE$/, "")}</Link><p>{page.description}</p></li>)}</ul></nav>
      </section>
      <section aria-labelledby="research-articles" className={s.library}>
        <h2 id="research-articles">Research articles and primary evidence</h2>
        {researchPages.map(page => <article key={page.slug}><h3><Link href={`/${page.slug}/`}>{page.title}</Link></h3><p>{page.description}</p><p>{page.author} · <time dateTime={page.published}>{page.published}</time></p></article>)}
      </section>
    </div>
  </Editorial>;
}
