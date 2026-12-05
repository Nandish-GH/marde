import s from "./product-graphic.module.css";

const studies = {
  air: { title: "Aerial transport", steps: ["Carry Ground", "Lower to a cleared area", "Rendezvous for recovery"] },
  ground: { title: "Outdoor access", steps: ["Receive operator direction", "Approach outdoors", "Present the training payload"] },
  modules: { title: "Medical supplies", steps: ["Load training equipment", "Confirm human authorization", "Release for handoff"] },
};

export function ProductGraphic({ type }: { type: keyof typeof studies }) {
  const { title, steps } = studies[type];
  return <figure className={s.figure}>
    <figcaption>{title} / Concept sequence</figcaption>
    <ol>{steps.map(step => <li key={step}>{step}</li>)}</ol>
  </figure>;
}
