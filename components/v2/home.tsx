import Link from "next/link";
import { site } from "../../lib/site-config";
import { HandoffIllustration } from "./handoff-illustration";
import { Arrow } from "./primitives";
import { SystemGlyph } from "./system-art";
import s from "./home.module.css";

const platform = [
  ["air", "Air", "Carries Ground to a cleared outdoor area."],
  ["ground", "Ground", "An operator guides Ground on the final outdoor approach."],
  ["nexus", "Nexus", "Lets the operator coordinate and authorize each step."],
  ["modules", "Modules", "Training AED and tourniquet supplies are planned for the first demo."],
] as const;

export function Home() {
  return <div data-v2-home>
    <section className={s.publicationHero} aria-labelledby="hero-heading">
      <div>
        <h1 id="hero-heading">Response starts<br />before arrival.</h1>
        <p className={s.summary}>{site.description}</p>
        <Link id="close-heading" className={s.missionEntry} href="/contact/">Contact MARDE ↗</Link>
      </div>
      <HandoffIllustration />
    </section>

    <section id="response-gap" className={s.overview}>
      <div className={s.context}>
        <h2 id="gap-heading">Between dispatch<br />and arrival.</h2>
        <p>A drone can reach a street while EMS is en route. The equipment still has to get from the landing area to the person who needs it.</p>
        <Link id="research-heading" href="/research/">Read the research</Link>
      </div>
      <div id="system" className={s.platform}>
        <h2 id="system-heading">The platform</h2>
        {platform.map(([id, name, role]) => <Link className={s.entry} key={id} href={`/technology/${id}/`} id={id === "ground" ? "access-heading" : undefined}>
          <SystemGlyph type={id} /><strong>{name}</strong><span>{role}</span><Arrow diagonal />
        </Link>)}
        <nav aria-label="Technology details"><Link id="workflow" href="/technology/#workflow"><span id="workflow-heading">Explore the Technology</span></Link><Link id="home-nexus" href="/technology/#nexus"><span id="nexus-heading">Inside Nexus</span></Link></nav>
      </div>
    </section>
    <nav className={s.directory} aria-label="Company information">
        <Link id="development" href="/updates/"><span id="development-heading">Development updates</span></Link>
        <Link id="team-heading" href="/team/">Meet the team</Link>
        <Link id="faq-heading" href="/faq/">Frequently asked questions</Link>
    </nav>
  </div>;
}
