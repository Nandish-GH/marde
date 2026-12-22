"use client";
import { useEffect, useRef, useState } from "react";
import { Accordion } from "radix-ui";
import { workflow } from "../../lib/content/v2";
import { Arrow } from "./primitives";
import { SystemGlyph } from "./system-glyph";

import s from "./interactions.module.css";

function useSelectionMotion(selection: number) {
  const ref = useRef<HTMLDivElement>(null);
  const previous = useRef(selection);
  useEffect(() => {
    const changed = previous.current !== selection;
    previous.current = selection;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    if (!changed || reduce.matches || !ref.current) return;
    const animations = [...ref.current.querySelectorAll("h3,p,li,[data-state-graphic]")].map((el) =>
      el.animate(
        [
          { opacity: 0.75, transform: "translateY(3px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 220, easing: "cubic-bezier(.22,1,.36,1)" },
      ),
    );
    const cancel = () => animations.forEach((animation) => animation.cancel());
    const preferenceChanged = () => {
      if (reduce.matches) cancel();
    };
    reduce.addEventListener("change", preferenceChanged);
    return () => {
      cancel();
      reduce.removeEventListener("change", preferenceChanged);
    };
  }, [selection]);
  return ref;
}

function useFlowMarker(active: number) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const marker = root.querySelector<HTMLElement>("[data-flow-marker]");
    const move = () => {
      const node = root.querySelector<HTMLElement>(`[data-flow-node="${active}"]`);
      if (!marker || !node) return;
      const bounds = root.getBoundingClientRect();
      const target = node.getBoundingClientRect();
      marker.style.transform = `translate(${target.left - bounds.left + target.width / 2}px, ${target.bottom - bounds.top + 7}px)`;
    };
    move();
    const observer = new ResizeObserver(move);
    observer.observe(root);
    return () => observer.disconnect();
  }, [active]);
  return ref;
}

export function ResponseSequence({ dark = false }: { dark?: boolean }) {
  const [active, setActive] = useState(0);
  const selection = useSelectionMotion(active);
  const graphic = useFlowMarker(active);
  return (
    <div className={`${s.sequence} ${dark ? s.darkSequence : ""}`}>
      <div data-js-only ref={graphic} className={s.flowGraphic} aria-hidden="true">
        <i className={s.flowMarker} data-flow-marker />
        {["dispatch", "nexus", "air", "ground", "modules", "handoff"].map((type, i) => (
          <div key={type} data-current={active === i} data-complete={active > i}>
            <div data-flow-node={i}>
              {type === "dispatch" ? (
                <span>911</span>
              ) : type === "handoff" ? (
                <span>EMS</span>
              ) : (
                <SystemGlyph type={type} />
              )}
            </div>
            <span>{["Dispatch", "Coordinate", "Reach", "Access", "Extend", "Handoff"][i]}</span>
          </div>
        ))}
      </div>
      <ol data-js-only className={s.sequenceSteps} aria-label="Conceptual response sequence">
        {workflow.map((step, i) => (
          <li key={step.name} data-active={active === i}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              aria-controls="response-detail"
            >
              <span className={s.stepIndex}>0{i + 1}</span>
              <span className={s.stepName}>{step.name}</span>
              <span className={s.stepAction}>{step.action}</span>
            </button>
          </li>
        ))}
      </ol>
      <div
        data-js-only
        id="response-detail"
        ref={selection}
        className={s.sequenceDetail}
        aria-live="polite"
        aria-atomic="true"
      >
        <span className={s.detailNumber}>0{active + 1}</span>
        <div>
          <span className={s.conceptLabel}>
            CONCEPTUAL WORKFLOW / {workflow[active].action.toUpperCase()}
          </span>
          <h3>{workflow[active].name}</h3>
          <p>{workflow[active].text}</p>
        </div>
        <button
          onClick={() => setActive((active + 1) % workflow.length)}
          type="button"
          className={s.next}
          aria-label="Next response step"
        >
          <Arrow />
        </button>
      </div>
      <p data-js-only className={s.sequenceNote}>
        Select a step to explore. This is the intended V1 workflow, not a live mission.
      </p>
      <div className={s.transcript} data-transcript="" data-markdown-content>
        {workflow.map((step) => (
          <p key={step.name}>
            {step.name}: {step.text}
          </p>
        ))}
      </div>
    </div>
  );
}

const views = [
  {
    label: "Mission review",
    heading: "A shared operational picture.",
    text: "Review the intended route and system readiness before authorizing a mission.",
    status: "Operator review required",
    items: ["Mission context", "Air / Ground readiness", "Planned handoff"],
  },
  {
    label: "Human authorization",
    heading: "Consequential actions stay human.",
    text: "A trained operator reviews context and authorizes each consequential transition.",
    status: "Human authorization required",
    items: ["Operator decision", "System constraints", "Authorization record"],
  },
  {
    label: "Air–Ground handoff",
    heading: "Coordinate the transition.",
    text: "Keep the aerial approach, ground access, and operator control connected through a single workflow.",
    status: "Operator-directed handoff",
    items: ["Air arrival context", "Ground control", "EMS coordination"],
  },
] as const;

export function NexusConcept() {
  const [active, setActive] = useState(0);
  const selection = useSelectionMotion(active);
  return (
    <div className={s.nexusPanel} ref={selection} data-reveal="graphic">
      <div className={s.nexusBar}>
        <strong>
          <SystemGlyph type="nexus" /> NEXUS
        </strong>
        <span>V1 CONCEPT INTERFACE</span>
        <span className={s.notLive}>NOT LIVE</span>
      </div>
      <div className={s.transcript} data-transcript="" data-markdown-content>
        {views.map((view) => (
          <p key={view.label}>
            <strong>{view.label}</strong> — {view.text}
          </p>
        ))}
      </div>
      <div data-js-only className={s.nexusModes} role="group" aria-label="Explore Nexus concepts">
        {views.map((view, i) => (
          <button
            key={view.label}
            type="button"
            aria-pressed={active === i}
            onClick={() => setActive(i)}
          >
            {view.label}
            <span>0{i + 1}</span>
          </button>
        ))}
      </div>
      <div className={s.nexusBody}>
        <div
          className={s.map}
          role="img"
          aria-label="Illustrative route connecting Air staging, Ground access, and the EMS handoff"
        >
          <span className={s.mapLabel}>ILLUSTRATIVE SITE CONTEXT</span>
          <svg viewBox="0 0 620 330" aria-hidden="true">
            <defs>
              <pattern id="nexus-grid-v2" width="36" height="36" patternUnits="userSpaceOnUse">
                <path d="M36 0H0v36" fill="none" stroke="#949494" strokeOpacity=".12" />
              </pattern>
            </defs>
            <rect width="620" height="330" fill="url(#nexus-grid-v2)" />
            <g fill="#313131" stroke="#484848" strokeWidth="1">
              <path d="M50 60h100v54H50zM185 20h75v110h-75zM360 30h75v73h-75zM475 38h112v76H475zM45 224h90v68H45zM176 237h115v65H176zM343 228h67v65h-67zM470 218h105v87H470z" />
            </g>
            <path d="M0 177H620M314 0v330" stroke="#424242" strokeWidth="26" />
            <path
              d="M83 166H313Q326 166 326 151V139q0-14 18-14h159"
              fill="none"
              stroke="#a9a9a9"
              strokeWidth="2.5"
              strokeDasharray={active === 0 ? "6 5" : undefined}
            />
            <path
              d="M503 125v53h-93"
              fill="none"
              stroke="#d3d3d3"
              strokeWidth="2"
              strokeDasharray="3 4"
            />
            <circle cx="83" cy="166" r="7" fill="#a9a9a9" />
            <circle cx="503" cy="125" r="7" fill="#a9a9a9" />
            <circle cx="410" cy="178" r="7" fill="#e8e8e8" />
            <g
              className={s.mapMarker}
              style={{
                transform: `translate(${active === 2 ? 410 : active === 1 ? 503 : 83}px, ${active === 2 ? 178 : active === 1 ? 125 : 166}px)`,
              }}
            >
              <circle r="20" fill="none" stroke="#bcbcbc" strokeOpacity=".65" />
              <circle r="5" fill="#f0f0f0" />
            </g>
          </svg>
          <div className={s.mapLegend}>
            <span>
              <i />
              Air staging
            </span>
            <span>
              <i />
              Ground access
            </span>
            <span>
              <i />
              EMS handoff
            </span>
          </div>
        </div>
        <div data-js-only className={s.operator} aria-live="polite" aria-atomic="true">
          <span className={s.conceptLabel}>OPERATOR WORKSPACE</span>
          <h3>{views[active].heading}</h3>
          <p>{views[active].text}</p>
          <ul>
            {views[active].items.map((item) => (
              <li key={item}>
                <span>+</span>
                {item}
              </li>
            ))}
          </ul>
          <div className={s.authorization}>
            <span aria-hidden="true">◇</span>
            {views[active].status}
          </div>
        </div>
      </div>
      <div
        data-js-only
        role="group"
        className={s.systemStatus}
        aria-label="Illustrative system review fields"
      >
        <div>
          <span>AIR</span>
          <strong>{active === 2 ? "Handoff context" : "Transport review"}</strong>
        </div>
        <div>
          <span>GROUND</span>
          <strong>{active === 2 ? "Operator control" : "Access review"}</strong>
        </div>
        <div>
          <span>MODULE</span>
          <strong>Payload review</strong>
        </div>
        <div>
          <span>SYSTEM HEALTH</span>
          <strong>Review required</strong>
        </div>
      </div>
      <div className={s.nexusFoot}>
        <span>HUMAN-IN-THE-LOOP BY DESIGN</span>
        <span>Concept only · No patient or mission data</span>
      </div>
    </div>
  );
}

export function Questions({ items }: { items: readonly { question: string; answer: string }[] }) {
  return (
    <>
      <noscript>
        {items.map((item) => (
          <details className={s.question} key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </noscript>
      <Accordion.Root data-js-only className={s.questions} type="single" collapsible>
        {items.map((item, i) => (
          <Accordion.Item className={s.question} key={item.question} value={String(i)}>
            <Accordion.Header>
              <Accordion.Trigger>
                <span>{item.question}</span>
                <i aria-hidden="true">+</i>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content forceMount className={s.answer}>
              <div className={s.answerBody}>
                <div>
                  <p>{item.answer}</p>
                </div>
              </div>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </>
  );
}
