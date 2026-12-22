export type DiscoveryPage = {
  slug: string;
  heading?: string;
  title: string;
  description: string;
  sections: { title: string; paragraphs: string[]; steps?: string[] }[];
  sources?: { title: string; url: string }[];
  published?: string;
  modified?: string;
  author?: string;
  contribution?: string;
  related?: { title: string; href: string }[];
  kind?: "research" | "update" | "platform";
};

export const sources = {
  faa: { title: "FAA: Advanced UAS operations", url: "https://www.faa.gov/uas/advanced_operations" },
  delivery: {
    title: "FAA: Package delivery by drone (Part 135)",
    url: "https://www.faa.gov/uas/advanced_operations/package_delivery_drone",
  },
  nist: {
    title: "NIST: Ground robot test methods",
    url: "https://www.nist.gov/el/intelligent-systems-division-73500/standard-test-methods-response-robots/ground-robot-tests",
  },
  radio: {
    title: "NIST: Response robot performance under attenuated radio conditions",
    url: "https://doi.org/10.6028/NIST.IR.8243",
  },
  aed: {
    title: "NEJM: Use of a drone-delivered AED in an out-of-hospital cardiac arrest",
    url: "https://www.nejm.org/doi/abs/10.1056/NEJMc2200833",
  },
  cares: {
    title: "CARES: 2024 annual report, response-time analysis",
    url: "https://beta.mycares.net/sitepages/uploads/2025/2024_flipbook/inc/html/37.html",
  },
};

const stage =
  "MARDE Inc. is a Delaware C-Corporation based in New Jersey, with an initial institutional focus on New Jersey and the Northeast United States. It is pre-seed, pre-prototype and pre-revenue. There are no deployed systems, commercial pilots or validated full-system performance results. The next milestone is an integrated, human-in-the-loop V1 demonstration. This page describes development objectives, not an available emergency-response service.";

const platforms = [
  {
    id: "air",
    heading: "How Air would carry Ground",
    transfer: "Lowering and recovery",
    question: "What can Air safely carry?",
    exercise: "A change of receiving point",
    steps: [
      "Ask the operator to identify the cleared area on the proposed scene feed. What information could be passed to the receiving team, and what remains out of view?",
      "In a tabletop exercise, mark that area unavailable. Record who pauses the transfer and who can authorize a new location.",
      "Review the separate recovery site. Could the operator confirm that Ground is secured before departure?",
    ],
    related: [
      { title: "Ground and final access", href: "/technology/ground/" },
      { title: "Aviation research", href: "/research/aviation-pathway/" },
      { title: "New Jersey site review", href: "/drone-aed-delivery-new-jersey/" },
    ],
    title: "MARDE Air | Drone transport for emergency response",
    summary:
      "MARDE Air is a proposed drone that would carry Ground and training supplies to an outdoor transfer point under human control.",
    name: "Air",
    role: "Aerial transport for emergency-response robotics",
    intro:
      "MARDE Air is the proposed aerial transport and scene-observation component. The October 2026 V1 direction is to carry Ground, lower it from hover into a cleared outdoor area and later land at an open rendezvous for pickup. Visible and thermal scene views are intended for human review, not automatic diagnosis. Aircraft configuration remains under evaluation; the airframe and transport interface are still open questions.",
    questions:
      "Air engineering must investigate the combined mass of Ground, its payload and the transport interface. Payload mass changes flight behavior, energy requirements and landing options. No payload capacity, endurance, range, launch time or weather envelope is published as an achieved MARDE result. Those values require a defined configuration, repeatable tests and explicit operating conditions before they can guide an agency decision.",
    handoff:
      "The proposed first deployment avoids landing a large aircraft beside patients. Ground would touch down under controlled tether lowering before release. Recovery is different: Air would land at a separate open rendezvous so Ground can dock and be secured. Tether control, touchdown confirmation, release faults and payload locking require staged testing before flight integration.",
    tests:
      "A useful Air evaluation would document payload configuration, launch preparation, operator involvement, flight conditions, landing accuracy and the completeness of the Air–Ground handoff. An integrated demonstration should record failed and aborted attempts, not only successful arrivals. Before any operational evaluation, MARDE and relevant partners would need an applicable aviation pathway and a defined safety plan.",
    refs: [sources.faa, sources.delivery],
  },
  {
    id: "ground",
    heading: "The last outdoor stretch",
    transfer: "Communication at the receiving point",
    question: "Can the operator confirm delivery?",
    exercise: "An outdoor gate exercise",
    steps: [
      "Mark a gate as the receiving point and agree on the outdoor boundary. Give the operator only the intended Ground view.",
      "Ask the receiving participant to confirm the location over two-way audio. Record any directions that need repeating.",
      "Separate the times of arrival, authorized release and actual retrieval. If the gate is blocked, record the stop and the reason instead of assuming indoor access.",
    ],
    related: [
      { title: "Nexus operator decisions", href: "/technology/nexus/" },
      { title: "Equipment compartments", href: "/technology/modules/" },
      { title: "Outdoor access research", href: "/research/final-access/" },
    ],
    title: "MARDE Ground | Outdoor delivery robot for EMS",
    summary:
      "MARDE Ground is a proposed operator-directed robot for carrying an AED and tourniquet across the final outdoor stretch before EMS arrives.",
    name: "Ground",
    role: "Teleoperated ground robotics for final emergency access",
    intro:
      "MARDE Ground is the proposed outdoor supply-delivery and communication component. V1 planning combines teleoperated mobility, ground video, a screen, speaker and microphone with a dedicated AED bay and an opposite-side tourniquet magazine. Dispensing would be mechanically automatic only after human authorization. Initial tests will use training equipment and simulated incidents. Indoor access, stair climbing and direct patient contact are deferred.",
    questions:
      "Ground engineering starts with supply package sizes and a bottom-up mass budget. Outdoor traction, stability, stopping, battery needs, protected carriage and reloadable dispensing need bench and chassis tests. A correct command must release the correct item at low height beside the robot, with confirmation and a defined response to a jam. No measured mobility or dispensing performance has been published.",
    handoff:
      "Ground is intended to relay scene information and two-way communication while moving to agreed outdoor receiving locations. It would not apply tourniquets, place AED electrodes or perform CPR in V1. Following an authorized retreat, Ground would return to an open rendezvous for pickup by a landed Air platform. Manually assisted docking is acceptable for initial demonstrations.",
    tests:
      "Ground evaluation should use repeatable tasks rather than promotional demonstrations. NIST response-robot test methods provide a reference for thinking about mobility, operator proficiency and communication constraints. MARDE would need to choose relevant tasks, publish conditions and record interventions, unsuccessful attempts and recovery time. Referencing these methods does not mean that Ground has passed them or received NIST certification.",
    refs: [sources.nist, sources.radio],
  },
  {
    id: "nexus",
    heading: "Who authorizes each step?",
    transfer: "Passing responsibility between people",
    question: "What if the view is out of date?",
    exercise: "A handoff with missing information",
    steps: [
      "In a simulated dispatch, give the operator an earlier scene image and a more recent report from the receiving team. Ask which information they can rely on.",
      "Pause before dispensing. Have the operator identify who requested the equipment and who can authorize release.",
      "At simulated professional handoff, compare the operator’s record with the responder’s account. Identify who authorized retreat and whether recovery was confirmed.",
    ],
    related: [
      { title: "Air transport and recovery", href: "/technology/air/" },
      { title: "Ground communication", href: "/technology/ground/" },
      { title: "Human oversight research", href: "/research/human-oversight/" },
    ],
    title: "MARDE Nexus | Human control of emergency robots",
    summary:
      "Explore how MARDE Nexus would let an operator coordinate Air and Ground, review scene information and authorize equipment delivery.",
    name: "Nexus",
    role: "Human-in-the-loop command software for Air–Ground coordination",
    intro:
      "MARDE Nexus is the proposed human-in-the-loop coordination layer for Air, Ground and responders. V1 planning includes aerial and ground video, two-way communication, supply counts, dispensing confirmation and explicit authorization of deployment, release and retreat. A responder tablet or laptop view is a demonstration objective. The website interface is illustrative and has no live aircraft, patient or dispatch connection.",
    questions:
      "Nexus engineering must investigate the information an operator needs before an action, how current that information is and how uncertainty is displayed. A readiness label is useful only if its source and limitations are clear. Communication loss, stale telemetry, ambiguous location and competing alerts need defined handling. MARDE has not published measured control latency, availability, integration coverage or operator workload results.",
    handoff:
      "Coordination means more than showing several vehicles on a screen. The person controlling Air may need to confirm that Ground can proceed, that the payload remains secured and that a handoff location is understood. An agency also needs to know who may stop the mission and how responsibility transfers to professional responders. These are proposed workflow requirements to investigate with practitioners.",
    tests:
      "A useful Nexus evaluation would measure operator understanding, missed alerts, mistaken authorizations, time to recover from communication loss and clarity of the handoff record. Controlled exercises should include interrupted and rejected missions. There is no public operational robot-control API or deployable Nexus software offered through this website. Research and requirements conversations should use the existing Contact page.",
    refs: [sources.nist, sources.radio],
  },
  {
    id: "modules",
    heading: "From storage to retrieval",
    transfer: "Who can reach the equipment?",
    question: "What needs a bench test?",
    exercise: "A reload exercise",
    steps: [
      "Record the contents and condition of each compartment before a simulated request. Use a training AED and training tourniquet.",
      "Ask a participant to identify and retrieve the authorized item. Record a missed release, damaged package or inaccessible item separately.",
      "Compare the reported inventory with the remaining contents. After reloading, repeat the request and check whether the displayed count matches the physical stock.",
    ],
    related: [
      { title: "Ground access", href: "/technology/ground/" },
      { title: "Authorization in Nexus", href: "/technology/nexus/" },
      { title: "AED timing worksheet", href: "/aed-delivery-before-ems-arrival/" },
    ],
    title: "MARDE Modules | AED and tourniquet delivery",
    summary:
      "Explore planned AED and tourniquet storage, operator-authorized dispensing and the training equipment proposed for MARDE’s first demonstration.",
    name: "Intervention Modules",
    role: "Modular response payloads for an integrated robotics platform",
    intro:
      "MARDE response payload planning now centers on outdoor AED and tourniquet delivery. Ground would have a dedicated AED bay and a reloadable tourniquet magazine, with protected low-height dispensing after operator approval. Initial demonstrations will use a training AED and packaged training kits. Direct robotic treatment, including CPR and AED electrode placement, is outside V1 and remains a longer-term research ambition.",
    questions:
      "The first engineering gates are package dimensions, Ground mass and separate bench tests of both dispensers. Tests need to measure release reliability, item condition, low-height placement, inventory confirmation and jam handling. Kit counts, exact equipment models, interfaces and total payload mass remain open. No compatibility list, medical performance or dispensing reliability has been validated.",
    handoff:
      "Payload delivery does not establish patient benefit by itself. Someone must locate the payload, understand its intended use and complete an appropriate handoff. Access, packaging and communication therefore belong in the evaluation, alongside transport. The proposed modular approach should preserve clear boundaries between robot operation, equipment use and professional clinical judgment.",
    tests:
      "Module evaluation should document retention during movement, condition after transport, identification accuracy, accessibility and the receiving person's understanding. Any future clinical capability requires evidence beyond a robotics demonstration. Published drone-AED work helps frame questions about delivery and retrieval, but it is evidence about another system and setting, not validation of a MARDE module.",
    refs: [sources.aed, sources.nist],
  },
];

export const discoveryPages: DiscoveryPage[] = [
  ...platforms.map((p) => ({
    slug: `technology/${p.id}`,
    title: p.title,
    description: p.summary,
    heading: p.heading,
    related: p.related,
    kind: "platform" as const,
    sources: p.refs,
    sections: [
      { title: p.role, paragraphs: [p.intro] },
      { title: p.transfer, paragraphs: [p.handoff] },
      { title: p.question, paragraphs: [p.questions] },
      {
        title: p.exercise,
        paragraphs: ["Proposed exercise for a controlled demonstration with trained operators."],
        steps: p.steps,
      },
      {
        title: "What to record",
        paragraphs: [
          p.tests,
          "MARDE is pre-seed and pre-prototype. No deployed system, commercial pilot or validated integrated performance is claimed.",
        ],
      },
    ],
  })),
  {
    slug: "about",
    title: "About MARDE Inc.",
    description:
      "Emergency-response robotics in development in New Jersey, with an initial focus on the Northeast United States.",
    sections: [
      {
        title: "The company and its purpose",
        paragraphs: [
          stage,
          "MARDE is investigating how coordinated robotics could extend useful capability into the interval before professional responders arrive. Its October 2026 V1 direction combines Air transport and hover lowering, outdoor Ground supply delivery and scene communication, and Nexus human coordination. Initial payload work focuses on AED and tourniquet training equipment. The goal is to complement EMS workflows and make the eventual handoff explicit.",
        ],
      },
      {
        title: "People, evidence and accountability",
        paragraphs: [
          "The public Team page describes the people and responsibilities behind the work. MARDE's current direction is to build and integrate Air V1, Ground V1 and Nexus V1, then generate evidence through controlled testing. External research helps frame the problem; it does not establish MARDE performance. Technical specifications and future medical capabilities must follow validation rather than precede it.",
          "For research, institutional requirements, investment or advising conversations, contact team@mardeinc.com or use the Contact page. The website is an information and inquiry channel, not an emergency service or an operational command interface. Public contact details and development-stage statements are intended to make the company's current position easy to verify.",
        ],
      },
    ],
  },
  {
    slug: "ems-partners",
    title: "EMS and public-safety research conversations",
    description:
      "Help define requirements for emerging emergency-response robotics before any operational evaluation.",
    sources: [sources.nist, sources.faa],
    sections: [
      {
        title: "Start with a workflow, not a deployment promise",
        paragraphs: [
          stage,
          "MARDE welcomes conversations with EMS agencies, fire departments, medical directors and municipalities about response gaps and access constraints. We are seeking practical requirements and technical feedback. This page does not announce signed partnerships, funded pilots, dispatch integration or a system available for clinical use.",
        ],
      },
      {
        title: "Questions worth bringing to the table",
        paragraphs: [
          "Where does access become difficult after a vehicle reaches the scene? Who could receive a delivered payload? What information would an operator need, and who would authorize movement? Which environments should be excluded? Discussing these questions helps define an evaluation that is useful to responders rather than a demonstration optimized for a video.",
          "Requirements should address staffing, training, communications, aborted missions and the handoff to professional care. Participants should identify what a robot must never assume about patient location, building access or clinical need. Agencies can share de-identified scenarios and general operational constraints without disclosing patient records.",
        ],
      },
      {
        title: "A staged evaluation",
        paragraphs: [
          "The proposed sequence is requirements discovery, controlled subsystem testing, integrated exercises and only then consideration of future operational evaluation. Each stage needs agreed success criteria and a record of failures as well as successes. Any later pilot would require separate scope, responsibilities, applicable approvals and an evidence-based readiness decision.",
          "Contact MARDE to discuss your role, organization and the problem you would like to explore. Existing email and contact-form channels are the appropriate starting point. There is no public mission API, live emergency service or automated enrollment into a pilot.",
        ],
      },
    ],
  },
  {
    slug: "updates",
    title: "MARDE development updates",
    description:
      "October 2026 V1 direction: outdoor AED and tourniquet delivery, scene communication and staged prototype testing.",
    sections: [
      {
        title: "15 October 2026: a narrower first demonstration",
        paragraphs: [
          "Founder-reported informal EMS discussions informed a revised V1 concept: outdoor equipment delivery and pre-arrival scene information, with human-supervised operations. Air is proposed to lower Ground from hover and later land separately for pickup. Ground planning centers on an AED bay, a reloadable tourniquet dispenser, video and two-way communication. These are design decisions, not demonstrated capabilities or formal agency requirements.",
          "The first questions are how much space the training equipment needs and how much Ground would weigh. Planned tests cover dispensing on a bench, an outdoor Ground exercise with Nexus and a fixed-rig lowering test. Aircraft sizing and any permitted flight work would follow. Initial exercises will use training equipment and simulated incidents. Indoor operation, stairs and direct robotic treatment are deferred. No named EMS agency or hospital is announced as a formal partner.",
        ],
      },
      {
        title: "What remains unverified",
        paragraphs: [
          stage,
          "This page records the public development position rather than announcing an engineering milestone. No completed prototype, successful flight, clinical outcome or partner deployment is claimed. Future updates will identify what changed, the configuration or conditions involved and the limitations of the available evidence.",
        ],
      },
      {
        title: "What future updates will report",
        paragraphs: [
          "Meaningful updates may cover requirements discovery, subsystem work, integration exercises or repeatable test results. Reports should distinguish plans from observations and identify unsuccessful attempts when relevant. An update will receive a publication date when documented progress is available; a calendar alone is not evidence of progress.",
        ],
      },
    ],
  },
];
