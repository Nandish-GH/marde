import { pageMetadata } from "../metadata";
import Link from "next/link";
import { Editorial, PageIntro, Closing } from "../../components/v2/editorial";
import { Kicker } from "../../components/v2/primitives";
import { ProductGraphic } from "../../components/v2/product-graphic";
import { NexusConcept, ResponseSequence } from "../../components/v2/interactions";
import s from "../../components/v2/editorial.module.css";
export const metadata = pageMetadata({
  title: "MARDE Technology | Air, Ground, Nexus & Modules",
  description:
    "Explore MARDE’s proposed outdoor AED and tourniquet delivery platform, hover deployment, scene communication and human-supervised coordination.",
  path: "/technology",
});
export default function TechnologyPage() {
  return (
    <Editorial>
      <PageIntro
        eyebrow="THE MARDE PLATFORM"
        title={
          <>
            Distance. Access.
            <br />
            <span>One coordinated system.</span>
          </>
        }
        text="Air, Ground, Nexus and Modules are being developed together to extend useful response capability toward the patient before EMS arrives."
      />
      <div className={s.jump} aria-label="Technology sections">
        {["Air", "Ground", "Nexus", "Modules"].map((name, i) => (
          <a href={`#${name.toLowerCase()}`} key={name}>
            <span>0{i + 1}</span>
            {name} ↓
          </a>
        ))}
      </div>
      <section id="air" className={`${s.section} ${s.split}`}>
        <div className={s.copy}>
          <Kicker number="01">MARDE AIR / DISTANCE</Kicker>
          <h2>
            Move the response
            <br />
            toward the scene.
          </h2>
          <p className={s.lead}>Aerial transport for the integrated Ground and payload system.</p>
          <p>
            Air V1 is being planned to carry Ground, lower it from hover into a cleared outdoor area and
            relay visible and thermal scene views for human review. For recovery, Air would land at a
            separate open rendezvous. Aircraft configuration and performance remain open engineering
            questions.
          </p>
          <ul>
            <li>Transport within a coordinated mission</li>
            <li>Proposed hover lowering and landed recovery</li>
            <li>Geometry and performance to be validated</li>
          </ul>
        </div>
        <ProductGraphic type="air" />
      </section>
      <section id="ground" className={`${s.section} ${s.blueprint} ${s.split} ${s.reverse}`}>
        <div className={s.copy}>
          <Kicker number="02">MARDE GROUND / ACCESS</Kicker>
          <h2>
            Continue beyond
            <br />
            aerial arrival.
          </h2>
          <p className={s.lead}>The final approach is a ground problem.</p>
          <p>
            Ground V1 is planned for outdoor teleoperation, scene video, a screen and two-way audio. A
            dedicated AED bay and a reloadable tourniquet dispenser would place equipment nearby after
            operator authorization. Initial demonstrations will use training equipment and simulated
            incidents; indoor access and stair climbing are deferred.
          </p>
          <ul>
            <li>Teleoperated first</li>
            <li>Dedicated AED bay and tourniquet dispenser</li>
            <li>Outdoor mobility and dispensing remain untested objectives</li>
          </ul>
        </div>
        <ProductGraphic type="ground" />
      </section>
      <section id="nexus" className={`${s.section} ${s.dark}`}>
        <Kicker number="03">MARDE NEXUS / COORDINATION</Kicker>
        <div className={s.wideHeading}>
          <h2>
            Human control.
            <br />A shared view.
          </h2>
          <p>
            Nexus is the proposed command layer for aerial and ground feeds, supply status, responder
            communication and explicit authorization of deployment, dispensing and retreat. The interface
            below is illustrative, with no live dispatch integration.
          </p>
        </div>
        <NexusConcept />
        <div className={s.wideHeading}>
          <h3>Authorization is part of the architecture.</h3>
          <p>
            The underlying software is still in development. Nexus V1 is not an autonomous medical
            decision system. Consequential actions remain with trained operators.
          </p>
        </div>
      </section>
      <section id="modules" className={`${s.section} ${s.split}`}>
        <div className={s.copy}>
          <Kicker number="04">INTERVENTION MODULES / CAPABILITY</Kicker>
          <h2>
            A platform built
            <br />
            to carry more purpose.
          </h2>
          <p className={s.lead}>Adaptable payloads, coordinated with the response.</p>
          <p>
            V1 planning focuses on a dedicated AED bay and a reloadable tourniquet magazine, with
            low-height dispensing after human approval. Early bench and outdoor tests will use training
            equipment. No robotic application of AED electrodes, tourniquets or CPR is included in V1.
          </p>
          <p>
            Advanced medical modules would require further engineering, clinical, operational and
            regulatory validation. They are not current MARDE treatment capabilities.
          </p>
        </div>
        <ProductGraphic type="modules" />
      </section>
      <section id="workflow" className={`${s.section} ${s.dark}`}>
        <Kicker number="05">THE INTENDED V1 WORKFLOW</Kicker>
        <div className={s.wideHeading}>
          <h2>
            From dispatch
            <br />
            to professional care.
          </h2>
          <p>One conceptual sequence. Clear responsibility at every transition.</p>
        </div>
        <ResponseSequence dark />
      </section>
      <section className={s.section}>
        <Kicker number="06">EVIDENCE BEFORE EXPANSION</Kicker>
        <div className={s.wideHeading}>
          <h2>
            Build. Integrate.
            <br />
            Then prove the workflow.
          </h2>
          <p>
            The immediate work is to define supply sizes and Ground mass, bench-test the dispensers, then
            develop outdoor Ground and basic Nexus. Fixed-rig tether testing and aircraft sizing precede
            any permitted integrated demonstration. We remain pre-prototype, with no validated
            full-system performance or commercial pilots.
          </p>
        </div>
        <ol className={s.progression}>
          <li>
            <span>V1 / DEVELOPMENT FOCUS</span>
            <h3>Human-directed</h3>
            <p>Operator review, teleoperation and controlled system integration.</p>
          </li>
          <li>
            <span>FOLLOWING VALIDATION</span>
            <h3>Assisted operation</h3>
            <p>
              Explore assistance that can be evaluated against measured reliability and operator needs.
            </p>
          </li>
          <li>
            <span>LONGER-TERM DIRECTION</span>
            <h3>Progressive autonomy</h3>
            <p>
              Expand only as engineering evidence, operational evaluation and applicable approvals
              support it.
            </p>
          </li>
        </ol>
      </section>
      <section className={s.section}>
        <h2>Explore the platform in detail.</h2>
        <div className={s.jump}>
          {["air", "ground", "nexus", "modules"].map((id) => (
            <a key={id} href={`/technology/${id}/`}>
              MARDE {id[0].toUpperCase() + id.slice(1)} →
            </a>
          ))}
        </div>
        <p>
          <Link href="/ems-partners/">Discuss EMS requirements</Link> ·{" "}
          <Link href="/research/">Read the evidence library</Link>
        </p>
      </section>
      <Closing />
    </Editorial>
  );
}
