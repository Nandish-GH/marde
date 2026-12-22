import { pageMetadata } from "../metadata";
import { site } from "../../lib/site-config";
import { Editorial, PageIntro, Closing } from "../../components/v2/editorial";
import { Kicker, Action } from "../../components/v2/primitives";
import s from "../../components/v2/editorial.module.css";
export const metadata = pageMetadata({
  title: "Support MARDE | Help Build V1",
  description:
    "Support early MARDE research and development through GoFundMe. Help build Air V1, Ground V1 and Nexus V1, working toward an integrated human-in-the-loop demonstration.",
  path: "/support",
});
export default function SupportPage() {
  return (
    <Editorial>
      <PageIntro
        eyebrow="SUPPORT MARDE R&D"
        title={
          <>
            Help build
            <br />
            <span>what comes next.</span>
          </>
        }
        text="MARDE is pre-seed, pre-prototype and pre-revenue. Early support helps turn a defined system concept into hardware, software and measured evidence."
      />
      <section className={`${s.section} ${s.split}`}>
        <div className={s.copy}>
          <Kicker number="01">THE NEXT MILESTONE</Kicker>
          <h2>
            Air V1.
            <br />
            Ground V1.
            <br />
            Nexus V1.
          </h2>
          <p className={s.lead}>One integrated, human-in-the-loop demonstration.</p>
          <p>
            That means engineering the parts, bringing them together and testing the complete
            operator-directed workflow. This is the development work your support helps move forward.
          </p>
        </div>
        <aside className={s.supportPanel}>
          <Kicker>MAKE THE NEXT STEP POSSIBLE</Kicker>
          <h2>Support the work.</h2>
          <p>
            Contribute to MARDE’s early research and development through the MARDE GoFundMe campaign.
          </p>
          <small>
            Support is not an equity investment or a tax-deductible charitable donation. GoFundMe handles contributions on its own website. A contribution does not reserve equipment or guarantee a
            pilot.
          </small>
          <Action href={site.donateUrl}>Donate on GoFundMe</Action>
        </aside>
      </section>
      <section className={`${s.section} ${s.blueprint}`}>
        <Kicker number="02">WHAT SUPPORT HELPS FUND</Kicker>
        <div className={s.wideHeading}>
          <h2>
            Make. Connect.
            <br />
            Measure.
          </h2>
          <p>High-level development priorities, grounded in the current stage of the company.</p>
        </div>
        <ol className={s.progression}>
          {[
            [
              "01 / COMPONENTS",
              "Build the first systems",
              "Hardware components, early fabrication and software development for the V1 platform.",
            ],
            [
              "02 / INTEGRATION",
              "Connect the workflow",
              "Air–Ground–Nexus coordination and operator-interface development.",
            ],
            [
              "03 / VALIDATION",
              "Prepare to test",
              "Controlled test preparation, measured engineering evaluation and regulatory readiness work.",
            ],
          ].map(([label, title, text]) => (
            <li key={label}>
              <span>{label}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className={`${s.section} ${s.split}`}>
        <div className={s.copy}>
          <Kicker number="03">MORE WAYS TO CONTRIBUTE</Kicker>
          <h2>Experience matters, too.</h2>
        </div>
        <div>
          <p className={s.lead}>Technical feedback. Operational insight. A useful introduction.</p>
          <p>
            Investment, advising, EMS and research conversations begin with our team. Tell us where your
            experience connects with the platform.
          </p>
          <Action href="/contact/">Start a conversation</Action>
        </div>
      </section>
      <Closing
        title="Stay close to the development."
        text="Follow our work on Instagram and TikTok, or contact the team to learn more about MARDE’s current direction."
      />
    </Editorial>
  );
}
