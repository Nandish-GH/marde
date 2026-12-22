import { OpeningReveal } from "./motion";
import Link from "next/link";
import { site } from "../../lib/site-config";
import { HandoffIllustration } from "./handoff-illustration";
import { responseStats, faqs } from "../../lib/content/v2";
import { Questions } from "./interactions";
import { Arrow, Kicker } from "./primitives";
import { SystemGlyph } from "./system-glyph";
import s from "./home.module.css";

const platform = [
  ["air", "Air", "Air would carry Ground and lower it from hover."],
  ["ground", "Ground", "A trained operator would guide Ground on the final outdoor approach."],
  ["nexus", "Nexus", "Nexus would show the operator when a decision is needed."],
  ["modules", "Modules", "Training AED and tourniquet supplies would be released on authorization."],
] as const;

export function Home() {
  return (
    <div data-v2-home>
      <OpeningReveal />
      <section className={s.publicationHero} aria-labelledby="hero-heading">
        <div>
          <h1 id="hero-heading">
            Response starts
            <br />
            before arrival.
          </h1>
          <p className={s.summary}>{site.description}</p>
          <Link id="close-heading" className={s.missionEntry} href="/contact/">
            Contact MARDE ↗
          </Link>
        </div>
        <HandoffIllustration />
      </section>

      <section className={`${s.section} ${s.gap}`} id="response-gap" aria-labelledby="gap-heading">
        <Kicker number="01">The response gap</Kicker>
        <div className={s.sectionIntro} data-reveal="editorial">
          <h2 id="gap-heading">
            The EMS response gap.
            <br />
            <span>Before arrival.</span>
          </h2>
          <div>
            <p className={s.lead}>
              Dispatch is not the same
              <br className={s.desktopBreak} /> as intervention.
            </p>
            <p>
              In a time-critical emergency, professional help can still be minutes away. We’re exploring
              how coordinated robotics can bring equipment within reach while responders are on the way.
            </p>
          </div>
        </div>
        <div className={s.stats}>
          {responseStats.map((stat) => (
            <article className={s.stat} key={stat.label} data-reveal="stat">
              <div className={s.statValue}>
                <span data-count={stat.value}>{stat.value}</span>
                <span>{stat.unit}</span>
              </div>
              <h3>{stat.label}</h3>
              <a href={stat.href} target="_blank" rel="noreferrer">
                {stat.source}
                <Arrow diagonal />
              </a>
            </article>
          ))}
        </div>
        <p className={s.sourceNote}>
          2024 CARES non-traumatic out-of-hospital cardiac arrest data. Response times run from 911 call
          receipt to arrival on scene; analyses exclude missing times and arrests witnessed by a 911
          responder. These are registry findings, not MARDE performance results.
        </p>
      </section>
      <section className={s.overview}>
        <div>
          <Kicker number="02">System overview</Kicker>
          <h2 id="system-heading">The platform</h2>
        </div>
        <div id="system" className={s.platform}>
          {platform.map(([id, name, role]) => (
            <Link
              className={s.entry}
              key={id}
              href={`/technology/${id}/`}
              id={id === "ground" ? "access-heading" : undefined}
            >
              <SystemGlyph type={id} />
              <strong>{name}</strong>
              <span>{role}</span>
              <Arrow diagonal />
            </Link>
          ))}
          <nav aria-label="Technology details">
            <Link id="workflow" href="/technology/#workflow">
              <span id="workflow-heading">Explore the Technology</span>
            </Link>
            <Link id="home-nexus" href="/technology/#nexus">
              <span id="nexus-heading">Inside Nexus</span>
            </Link>
          </nav>
        </div>
      </section>
      <section
        className={`${s.section} ${s.development}`}
        id="development"
        aria-labelledby="development-heading"
      >
        <Kicker number="03">Current development</Kicker>
        <div className={s.sectionIntro} data-reveal="editorial">
          <h2 id="development-heading">
            Air, Ground and Nexus V1.
            <br />
            <span>Build. Integrate. Validate.</span>
          </h2>
          <div>
            <span className={s.stage}>PRE-SEED / PRE-PROTOTYPE</span>
            <p className={s.lead}>Our next milestone: an integrated human-in-the-loop demonstration.</p>
            <p>
              We’re planning a simulated dispatch, outdoor delivery and recovery with training equipment.
            </p>
          </div>
        </div>
        <ol className={s.roadmap}>
          {[
            { name: "Build", time: "NOW", text: "Air, Ground, and Nexus V1 engineering." },
            {
              name: "Integrate",
              time: "NEXT",
              text: "Demonstrate the complete, operator-directed workflow.",
            },
            {
              name: "Validate",
              time: "THEN",
              text: "Controlled testing, measured reliability, and appropriate regulatory pathways.",
            },
            {
              name: "Pilot",
              time: "LATER",
              text: "A possible partner evaluation after testing and approvals.",
            },
          ].map((step, i) => (
            <li key={step.name} data-reveal="roadmap">
              <span className={s.roadmapDot} />
              <div>
                <span className={s.roadmapTime}>{step.time}</span>
                <h3>
                  <span>0{i + 1}</span>
                  {step.name}
                </h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className={`${s.section} ${s.gap}`} aria-labelledby="research-heading">
        <Kicker number="04">Evidence and development</Kicker>
        <div className={s.sectionIntro}>
          <h2 id="research-heading">
            Emergency robotics research.
            <br />
            <span>Evidence before claims.</span>
          </h2>
          <div>
            <p>
              Developing emergency-response robotics in New Jersey raises practical questions about
              delivery, access and human control. Our six sourced research articles examine drone-AED
              evidence, final-access challenges, human oversight, aviation pathways, response gaps and
              early-stage EMS evaluation. External findings frame our objectives; they do not establish
              MARDE performance.
            </p>
            <p>
              MARDE is pre-prototype and has no deployed systems or announced commercial pilots. We
              welcome research and requirements conversations while working toward an integrated,
              operator-directed V1 demonstration.
            </p>
            <div className={s.actions}>
              <Link className={s.quietLink} href="/drone-aed-delivery-new-jersey/">
                Drone AED delivery in New Jersey
                <Arrow diagonal />
              </Link>
              <Link className={s.quietLink} href="/aed-delivery-before-ems-arrival/">
                AED delivery before EMS arrival
                <Arrow diagonal />
              </Link>
              <Link className={s.quietLink} href="/teleoperated-ground-robot-emergency-response/">
                Teleoperated ground access
                <Arrow diagonal />
              </Link>
              <Link className={s.quietLink} href="/research/">
                Read the research
                <Arrow diagonal />
              </Link>
              <Link className={s.quietLink} href="/research/drone-aed-evidence/">
                Drone-AED evidence
                <Arrow diagonal />
              </Link>
              <Link className={s.quietLink} href="/for-ems-agencies/">
                EMS evaluation guide
                <Arrow diagonal />
              </Link>
              <Link className={s.quietLink} href="/ems-partners/">
                EMS requirements
                <Arrow diagonal />
              </Link>
              <Link className={s.quietLink} href="/updates/">
                Development status
                <Arrow diagonal />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className={`${s.section} ${s.faq}`} id="faq" aria-labelledby="faq-heading">
        <div>
          <Kicker number="05">A few clear answers</Kicker>
          <h2 id="faq-heading">
            Emergency robotics.
            <br />
            <span>Your questions.</span>
          </h2>
          <Link href="/faq/" className={s.quietLink}>
            All questions
            <Arrow diagonal />
          </Link>
        </div>
        <Questions items={faqs.slice(0, 4)} />
      </section>
      <nav className={s.directory} aria-label="Company information">
        <Link id="team-heading" href="/team/">
          Meet the team
        </Link>
      </nav>
    </div>
  );
}
