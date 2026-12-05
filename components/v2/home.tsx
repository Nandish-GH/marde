import Link from "next/link";
import { site } from "../../lib/site-config";
import { HandoffIllustration } from "./handoff-illustration";
import { Arrow } from "./primitives";
import { SystemGlyph } from "./system-art";
import s from "./home.module.css";

const platform = [
  ["air", "Air", "Carries Ground toward a cleared outdoor transfer point."],
  ["ground", "Ground", "An operator directs the final outdoor approach."],
  ["nexus", "Nexus", "Keeps mission coordination and authorization with a human operator."],
  ["modules", "Modules", "Training AED and tourniquet supplies are the first planned payloads."],
] as const;

export function Home() {
  return <div data-v2-home>
    <section className={s.publicationHero} aria-labelledby="hero-heading">
      <div>
        <p className={s.category}>MARDE Inc. / Emergency-response robotics</p>
        <h1 id="hero-heading">Response starts<br />before arrival.</h1>
        <p className={s.summary}>{site.description}</p>
        <Link className={s.missionEntry} href="/technology/#workflow">Follow the simulated mission ↓</Link>
      </div>
      <HandoffIllustration />
    </section>

    <section id="response-gap" className={s.overview}>
      <div className={s.context}>
        <h2 id="gap-heading">Between dispatch<br />and arrival.</h2>
        <p>Emergency crews may still be minutes away after a call. MARDE is developing a way to bring equipment through that final outdoor stretch while responders are en route.</p>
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
    <section className={s.invitation}>
      <div><h2 id="close-heading">Work with MARDE.</h2><p>For EMS teams, researchers and advisors.</p><Link href="/contact/">Contact MARDE ↗</Link></div>
      <nav aria-label="Company information">
        <Link id="development" href="/updates/"><span id="development-heading">Development updates</span></Link>
        <Link id="team-heading" href="/team/">Meet the team</Link>
        <Link id="faq-heading" href="/faq/">Frequently asked questions</Link>
      </nav>
    </section>
  </div>;
}
