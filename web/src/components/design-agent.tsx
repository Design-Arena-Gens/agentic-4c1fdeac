"use client";

import { useMemo, useState } from "react";

type Deliverable =
  | "Marketing Site"
  | "Product UI"
  | "Brand System"
  | "Design System"
  | "Pitch Deck"
  | "Visual Assets";

type ArtDirection =
  | "Minimal & Calm"
  | "Bold & Expressive"
  | "Playful & Friendly"
  | "Editorial & Premium"
  | "Futuristic & Techy";

type CollaborationMode = "Design Sprint" | "Ongoing Partner" | "Workshop" | "Rapid Experiment";

interface DesignInput {
  projectName: string;
  missionStatement: string;
  audience: string;
  brandKeywords: string;
  tone: ArtDirection;
  primaryDeliverables: Deliverable[];
  collaborationMode: CollaborationMode;
  successMetrics: string;
  constraints: string;
}

interface Palette {
  name: string;
  description: string;
  tags: string[];
  colors: string[];
}

interface TypographyPreset {
  name: string;
  description: string;
  tags: string[];
  primary: string;
  secondary: string;
}

interface LayoutStrategy {
  label: string;
  suitedFor: string[];
  headline: string;
  highlights: string[];
}

interface Ritual {
  title: string;
  cadence: string;
  purpose: string;
  template: string;
}

interface SprintPlay {
  title: string;
  description: string;
  outcome: string;
}

interface DesignBrief {
  visionStatement: string;
  voicePrinciples: string[];
  standoutMoments: string[];
  palette: Palette;
  typography: TypographyPreset;
  layoutStrategy: LayoutStrategy;
  tasksByPhase: Record<string, string[]>;
  rituals: Ritual[];
  sprintPlays: SprintPlay[];
  moodboardPrompts: string[];
  metrics: string[];
}

interface IterationNote {
  timestamp: string;
  feedback: string;
  iterationFocus: string[];
  quickWins: string[];
}

const deliverableOptions: Deliverable[] = [
  "Marketing Site",
  "Product UI",
  "Brand System",
  "Design System",
  "Pitch Deck",
  "Visual Assets",
];

const paletteLibrary: Palette[] = [
  {
    name: "Coastal Clarity",
    description: "Soft gradients and marine neutrals for calming, wellness-driven brands.",
    tags: ["calm", "wellness", "mindful", "organic", "clarity", "soothing", "sustainable"],
    colors: ["#0B7285", "#15AABF", "#E9F5F9", "#F4F1DE", "#5E503F"],
  },
  {
    name: "Launchpad Neon",
    description: "High contrast palette tuned for bold product launches and tech statements.",
    tags: ["bold", "tech", "startup", "electric", "motion", "futuristic", "impact"],
    colors: ["#0D0C1D", "#FF2965", "#12F7D6", "#241D40", "#FFFFFF"],
  },
  {
    name: "Editorial Noir",
    description: "Luxurious monochrome with warm highlights suited for premium storytelling.",
    tags: ["premium", "editorial", "luxury", "fashion", "storytelling", "heritage"],
    colors: ["#111111", "#3D3D3D", "#F5F5F5", "#C0A080", "#8C6239"],
  },
  {
    name: "Playground Pop",
    description: "Bright, approachable hues that support playful narratives and community-centric apps.",
    tags: ["playful", "friendly", "community", "education", "vibrant"],
    colors: ["#FF7B54", "#FFB26B", "#FFD56F", "#939B62", "#3772FF"],
  },
  {
    name: "Quantum Signal",
    description: "Synthetic gradients and deep purples tuned for AI, data, and future-forward platforms.",
    tags: ["ai", "data", "futuristic", "innovation", "science", "techy", "analysis"],
    colors: ["#0D0221", "#5A189A", "#9D4EDD", "#00F5D4", "#F7F7FF"],
  },
];

const typographyLibrary: TypographyPreset[] = [
  {
    name: "Modern Systems",
    description: "Humanist sans with geometric companion for crisp product UI and accessibility.",
    tags: ["product", "ui", "system", "minimal", "clarity", "calm"],
    primary: "IBM Plex Sans",
    secondary: "General Sans",
  },
  {
    name: "Editorial Drama",
    description: "High contrast display serif paired with neutral grotesque for expressive brands.",
    tags: ["editorial", "luxury", "storytelling", "fashion", "premium"],
    primary: "Canela",
    secondary: "Neue Haas Grotesk",
  },
  {
    name: "Playful Rhythm",
    description: "Rounded sans with a confident display face for community or education experiences.",
    tags: ["playful", "friendly", "community", "education", "vibrant"],
    primary: "Quicksand",
    secondary: "Cabinet Grotesk",
  },
  {
    name: "Futurist Grid",
    description: "Tech-forward neo-grotesk pairing optimized for dashboards and dense UIs.",
    tags: ["tech", "ai", "data", "product", "futuristic"],
    primary: "Söhne",
    secondary: "Space Grotesk",
  },
  {
    name: "Wellness Flow",
    description: "Soft sans with subtle curves balanced by a refined serif for mindful atmospheres.",
    tags: ["calm", "wellness", "mindful", "organic", "holistic"],
    primary: "Source Sans 3",
    secondary: "Lora",
  },
];

const layoutStrategies: LayoutStrategy[] = [
  {
    label: "Narrative Cascade",
    suitedFor: ["Marketing Site", "Visual Assets", "Pitch Deck"],
    headline: "Lead with a transformational narrative, crescendo into proof.",
    highlights: [
      "Hero anchored by problem-solution framing with supporting motion cue.",
      "Story chapters that pair impact stats with experiential imagery.",
      "Micro-interactions that pull the user through the narrative arc.",
    ],
  },
  {
    label: "Product Signal Grid",
    suitedFor: ["Product UI", "Design System", "Marketing Site"],
    headline: "Modular grid with interaction hotspots for feature storytelling.",
    highlights: [
      "Feature clusters grouped by persona jobs-to-be-done.",
      "Persistent action rail with contextual CTAs and metrics.",
      "Pattern library built around tokenized spacing scale.",
    ],
  },
  {
    label: "Workshop Canvas",
    suitedFor: ["Brand System", "Visual Assets", "Workshop"],
    headline: "Flexible canvas supporting co-creation and remixable modules.",
    highlights: [
      "Moodboard stacks with drag-and-swap interactions.",
      "Framework cards that anchor strategic discussions.",
      "Live annotation layer for collaborative synthesis.",
    ],
  },
];

const designRituals: Ritual[] = [
  {
    title: "Monday Align",
    cadence: "Weekly",
    purpose: "Re-surface goals, sprint focus, and success signals.",
    template: "Miro board with goal check, experiments radar, and blockers heatmap.",
  },
  {
    title: "Usability Pulse",
    cadence: "Bi-weekly",
    purpose: "Collect quick feedback on interaction prototypes.",
    template: "Maze or Useberry test script with 5 targeted tasks.",
  },
  {
    title: "Narrative Edit",
    cadence: "Weekly",
    purpose: "Tighten messaging and storytelling alignment.",
    template: "Notion doc with headline laddering and copy tone sliders.",
  },
  {
    title: "DesignOps Sync",
    cadence: "Monthly",
    purpose: "Review component library health and documentation debt.",
    template: "FigJam canvas with component audit and adoption metrics.",
  },
];

const sprintPlays: SprintPlay[] = [
  {
    title: "Lightning Immersion",
    description: "Curate 8-10 competitive references and extract edge patterns.",
    outcome: "Shared vocabulary on moments to steal, elevate, or avoid.",
  },
  {
    title: "Critical Storyboarding",
    description: "Sketch the ideal user path and annotate with emotional beats.",
    outcome: "Prioritized storyboard that guides UI hierarchy decisions.",
  },
  {
    title: "Prototype Theatre",
    description: "Run 20-minute guided walkthroughs collecting visceral reactions.",
    outcome: "Signal map of wow moments, friction zones, and opportunities.",
  },
  {
    title: "Atomic Tokens Audit",
    description: "Define color, type, spacing tokens and map to components.",
    outcome: "Token set ready for Figma variables and code handoff.",
  },
];

const metricsLibrary: Record<Deliverable, string[]> = {
  "Marketing Site": ["Visitor-to-demo conversion", "Average scroll depth", "Interaction dwell time"],
  "Product UI": ["Task completion rate", "Feature adoption velocity", "NPS for primary persona"],
  "Brand System": ["Brand recall in surveys", "Asset usage consistency", "Time to create new asset"],
  "Design System": ["Component adoption coverage", "Time-to-build reduction", "Bug rate on new releases"],
  "Pitch Deck": ["Investor meeting conversion", "Average slide dwell time", "Story recall in follow-ups"],
  "Visual Assets": ["Engagement lift per channel", "Share rate", "Content production velocity"],
};

const defaultInput: DesignInput = {
  projectName: "Aurora OS revamp",
  missionStatement: "Reposition the platform as a trusted AI copilot for ambitious product teams.",
  audience: "Heads of Product, Staff Designers, Innovation Leads in mid-market SaaS teams.",
  brandKeywords: "visionary, focused, kinetic, credible, data-rich, empowering",
  tone: "Futuristic & Techy",
  primaryDeliverables: ["Marketing Site", "Product UI", "Design System"],
  collaborationMode: "Design Sprint",
  successMetrics:
    "Lift demo signups by 25%, improve prototype conversion to spec by 30%, expand design system adoption beyond core squad.",
  constraints: "Aggressive 6-week timeline, needs to align with in-flight rebrand, must stay accessible (WCAG AA).",
};

function tokenize(input: string): string[] {
  return input
    .toLowerCase()
    .split(/[^a-z0-9]+/g)
    .map((token) => token.trim())
    .filter((token) => token.length > 1);
}

function scoreMatch(tokens: string[], tags: string[]): number {
  return tags.reduce((score, tag) => (tokens.includes(tag) ? score + 2 : score), 0);
}

function pickPalette(tokens: string[]): Palette {
  const best = paletteLibrary
    .map((palette) => ({
      palette,
      score: scoreMatch(tokens, palette.tags),
    }))
    .sort((a, b) => b.score - a.score);

  return best[0]?.score ? best[0].palette : paletteLibrary[0];
}

function pickTypography(tokens: string[]): TypographyPreset {
  const best = typographyLibrary
    .map((preset) => ({
      preset,
      score: scoreMatch(tokens, preset.tags),
    }))
    .sort((a, b) => b.score - a.score);

  return best[0]?.score ? best[0].preset : typographyLibrary[0];
}

function pickLayout(deliverables: Deliverable[]): LayoutStrategy {
  const candidates = layoutStrategies.map((strategy) => ({
    strategy,
    score: deliverables.reduce(
      (total, deliverable) => (strategy.suitedFor.includes(deliverable) ? total + 2 : total),
      0,
    ),
  }));
  const ranked = candidates.sort((a, b) => b.score - a.score);
  return ranked[0].score > 0 ? ranked[0].strategy : layoutStrategies[0];
}

function splitSentences(input: string): string[] {
  return input
    .split(/[.!?]+/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function createBrief(input: DesignInput): DesignBrief {
  const keywordTokens = tokenize(input.brandKeywords);

  const voicePrinciples = [
    "Lead with clarity, avoid buzzwords, speak with confident warmth.",
    "Balance visionary claims with pragmatic proof and snapshots.",
    "Echo the user's hero narrative; position the brand as orchestration layer.",
  ];

  const standoutMoments = [
    "Immersive hero moment that telegraphs transformation in under 5 seconds.",
    "Narrative checkpoints that convert metrics into visceral proof.",
    "Invite interaction through motion cues tied to product value.",
  ];

  if (keywordTokens.includes("calm") || keywordTokens.includes("wellness")) {
    voicePrinciples[0] = "Use grounded, mindful language anchored in benefits rather than hype.";
    standoutMoments[0] = "Breathing hero with subtle motion and restorative white space.";
  }

  if (keywordTokens.includes("playful")) {
    voicePrinciples[1] = "Lean into conversational tone with moments of delight and surprise.";
    standoutMoments[1] = "Interactive storyline with easter-egg microcopy and bold color pivots.";
  }

  if (keywordTokens.includes("premium") || keywordTokens.includes("luxury")) {
    voicePrinciples[2] = "Protect sense of craft; edit ruthlessly to leave only intentional details.";
    standoutMoments[2] = "Editorial storytelling anchored by dramatic typographic hierarchy.";
  }

  const palette = pickPalette(keywordTokens);
  const typography = pickTypography(keywordTokens);
  const layoutStrategy = pickLayout(input.primaryDeliverables);

  const tasksByPhase = {
    "Discover & Frame": [
      "Run lighting immersion to map category signals and whitespace.",
      "Draft product north star narrative anchored to customer outcomes.",
      "Synthesize current asset audit highlighting gaps and debt.",
    ],
    "Synthesize & Concept": [
      "Map experience storyboard aligned to collaborator journeys.",
      "Explore three divergent art directions with tonal variants.",
      "Prototype hero + primary interaction moment; validate internally.",
    ],
    "Design & Systemize": [
      "Translate approved direction into component library tokens.",
      "Craft responsive layouts for key breakpoints with motion notes.",
      "Document usage guidelines and redlines for engineering handoff.",
    ],
    "Launch & Amplify": [
      "Ship QA checklist across accessibility, performance, and states.",
      "Orchestrate content rollout using playbook for social + email.",
      "Plan learning agenda for post-launch measurement and iteration.",
    ],
  };

  const metrics = input.primaryDeliverables
    .flatMap((deliverable) => metricsLibrary[deliverable])
    .filter(Boolean);

  const moodboardPrompts = [
    "Capture three references that embody the emotional high point of the journey.",
    "Collect motion studies that communicate pace and clarity simultaneously.",
    "Source iconography or illustration referencing the brand's core metaphor.",
    "Document tactile textures or gradients that can stretch across mediums.",
  ];

  return {
    visionStatement: input.missionStatement,
    voicePrinciples,
    standoutMoments,
    palette,
    typography,
    layoutStrategy,
    tasksByPhase,
    rituals: designRituals.slice(0, 3),
    sprintPlays: sprintPlays.slice(0, 3),
    moodboardPrompts,
    metrics,
  };
}

function formatTimestamp(): string {
  return new Date().toLocaleString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    month: "short",
    day: "numeric",
  });
}

export function DesignAgent() {
  const [input, setInput] = useState<DesignInput>(defaultInput);
  const [brief, setBrief] = useState<DesignBrief>(() => createBrief(defaultInput));
  const [iterationNotes, setIterationNotes] = useState<IterationNote[]>([]);
  const [feedback, setFeedback] = useState("");

  const keywordTokens = useMemo(() => tokenize(input.brandKeywords), [input.brandKeywords]);

  const vibeKeywords = useMemo(() => {
    const unique = Array.from(new Set(keywordTokens));
    return unique.slice(0, 6);
  }, [keywordTokens]);

  const handleDeliverableToggle = (value: Deliverable) => {
    setInput((prev) => {
      const exists = prev.primaryDeliverables.includes(value);
      return {
        ...prev,
        primaryDeliverables: exists
          ? prev.primaryDeliverables.filter((item) => item !== value)
          : [...prev.primaryDeliverables, value],
      };
    });
  };

  const regenerateBrief = () => {
    setBrief(createBrief(input));
  };

  const recordFeedback = () => {
    if (!feedback.trim()) return;

    const tokens = tokenize(feedback);
    const focus: string[] = [];
    const quickWins: string[] = [];

    if (tokens.some((token) => token.includes("color"))) {
      focus.push("Revisit palette contrast and accessibility.");
      quickWins.push("Run palette through contrast checker and adjust token ramp.");
    }
    if (tokens.includes("type") || tokens.includes("typography")) {
      focus.push("Stress-test type pairing across breakpoints.");
      quickWins.push("Prototype key screens using alternative weights or sizes.");
    }
    if (tokens.includes("copy") || tokens.includes("tone")) {
      focus.push("Align narrative voice with positioning statement.");
      quickWins.push("Refresh hero copy using voice principles as guardrails.");
    }
    if (tokens.includes("motion")) {
      focus.push("Define motion guidelines tied to brand tempo.");
      quickWins.push("Produce 2 micro-interaction explorations with storyboards.");
    }
    if (!focus.length) {
      focus.push("Synthesize feedback and run prioritization workshop.");
      quickWins.push("Document nuggets in iteration log and align next sprint.");
    }

    const details = splitSentences(feedback).map((sentence, idx) => `${idx + 1}. ${sentence}`);

    setIterationNotes((prev) => [
      {
        timestamp: formatTimestamp(),
        feedback: details.join("\n"),
        iterationFocus: focus,
        quickWins,
      },
      ...prev,
    ]);
    setFeedback("");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="absolute inset-x-0 top-0 -z-10 overflow-hidden">
        <div className="mx-auto h-[360px] w-[720px] rounded-full bg-gradient-to-r from-indigo-500/30 via-cyan-400/30 to-emerald-400/30 blur-3xl" />
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-24 pt-16 md:px-12 lg:px-16">
        <header className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Design Ops Agent</p>
              <h1 className="mt-2 text-4xl font-semibold tracking-tight text-white md:text-5xl">
                Launch-ready orchestration for product design leaders
              </h1>
            </div>
            <div className="rounded-full border border-cyan-400/50 bg-slate-900/60 px-4 py-2 text-xs uppercase tracking-[0.2em] text-cyan-200/80">
              Adaptive Playbooks
            </div>
          </div>
          <p className="max-w-3xl text-lg text-slate-300 md:text-xl">
            Feed the agent your mission, audience, and guardrails. It synthesizes a high-signal design brief,
            orchestrates rituals, recommends palettes and type systems, and surfaces iteration plays so you can ship
            intentional work faster.
          </p>
        </header>

        <section className="grid gap-6 lg:grid-cols-[360px_1fr]">
          <div className="rounded-3xl border border-white/5 bg-white/5 p-6 shadow-lg shadow-cyan-500/5 backdrop-blur">
            <h2 className="text-lg font-semibold text-white">Input Strategy</h2>
            <p className="mt-1 text-sm text-slate-300">
              Set the context and the agent shapes the engagement plan around it.
            </p>
            <div className="mt-6 flex flex-col gap-4">
              <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">
                Project name
                <input
                  value={input.projectName}
                  onChange={(event) => setInput((prev) => ({ ...prev, projectName: event.target.value }))}
                  className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white outline-none ring-cyan-400/40 transition focus:ring-2"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">
                Mission statement
                <textarea
                  value={input.missionStatement}
                  onChange={(event) => setInput((prev) => ({ ...prev, missionStatement: event.target.value }))}
                  className="min-h-[96px] rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white outline-none ring-cyan-400/40 transition focus:ring-2"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">
                Audience snapshot
                <textarea
                  value={input.audience}
                  onChange={(event) => setInput((prev) => ({ ...prev, audience: event.target.value }))}
                  className="min-h-[72px] rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white outline-none ring-cyan-400/40 transition focus:ring-2"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">
                Brand keywords & feelings
                <textarea
                  value={input.brandKeywords}
                  onChange={(event) => setInput((prev) => ({ ...prev, brandKeywords: event.target.value }))}
                  className="min-h-[72px] rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white outline-none ring-cyan-400/40 transition focus:ring-2"
                  placeholder="e.g. confident, human, kinetic, luminous"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">
                Success metrics
                <textarea
                  value={input.successMetrics}
                  onChange={(event) => setInput((prev) => ({ ...prev, successMetrics: event.target.value }))}
                  className="min-h-[72px] rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white outline-none ring-cyan-400/40 transition focus:ring-2"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">
                Constraints & notes
                <textarea
                  value={input.constraints}
                  onChange={(event) => setInput((prev) => ({ ...prev, constraints: event.target.value }))}
                  className="min-h-[72px] rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white outline-none ring-cyan-400/40 transition focus:ring-2"
                />
              </label>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="grid gap-4 rounded-3xl border border-white/5 bg-white/5 p-6 shadow-lg shadow-cyan-500/5 backdrop-blur md:grid-cols-2">
              <div className="flex flex-col gap-3">
                <span className="text-sm font-medium text-white">Art direction bias</span>
                <select
                  value={input.tone}
                  onChange={(event) =>
                    setInput((prev) => ({ ...prev, tone: event.target.value as ArtDirection }))
                  }
                  className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white outline-none ring-cyan-400/40 transition focus:ring-2"
                >
                  <option value="Minimal & Calm">Minimal & Calm</option>
                  <option value="Bold & Expressive">Bold & Expressive</option>
                  <option value="Playful & Friendly">Playful & Friendly</option>
                  <option value="Editorial & Premium">Editorial & Premium</option>
                  <option value="Futuristic & Techy">Futuristic & Techy</option>
                </select>
              </div>
              <div className="flex flex-col gap-3">
                <span className="text-sm font-medium text-white">Collaboration mode</span>
                <select
                  value={input.collaborationMode}
                  onChange={(event) =>
                    setInput((prev) => ({
                      ...prev,
                      collaborationMode: event.target.value as CollaborationMode,
                    }))
                  }
                  className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white outline-none ring-cyan-400/40 transition focus:ring-2"
                >
                  <option value="Design Sprint">Design Sprint</option>
                  <option value="Ongoing Partner">Ongoing Partner</option>
                  <option value="Workshop">Workshop</option>
                  <option value="Rapid Experiment">Rapid Experiment</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <span className="text-sm font-medium text-white">Primary deliverables</span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {deliverableOptions.map((option) => {
                    const active = input.primaryDeliverables.includes(option);
                    return (
                      <button
                        key={option}
                        onClick={() => handleDeliverableToggle(option)}
                        className={[
                          "rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-wide transition",
                          active
                            ? "border-cyan-400/60 bg-cyan-500/20 text-cyan-100 shadow shadow-cyan-500/40"
                            : "border-white/10 bg-slate-900/60 text-slate-300 hover:border-cyan-400/30 hover:text-white",
                        ].join(" ")}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="md:col-span-2 flex flex-wrap items-center gap-3">
                <span className="text-xs uppercase tracking-[0.3em] text-slate-400">Detected vibe</span>
                <div className="flex flex-wrap gap-2">
                  {vibeKeywords.map((keyword) => (
                    <span
                      key={keyword}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
              <div className="md:col-span-2 flex flex-wrap justify-end gap-3">
                <button
                  onClick={() => setInput(defaultInput)}
                  className="rounded-full border border-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-200 transition hover:border-white/20 hover:bg-white/10"
                >
                  Reset sample
                </button>
                <button
                  onClick={regenerateBrief}
                  className="rounded-full border border-cyan-400/50 bg-cyan-500/20 px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-100 shadow-lg shadow-cyan-500/30 transition hover:bg-cyan-500/30"
                >
                  Generate brief
                </button>
              </div>
            </div>

            {brief && (
              <div className="flex flex-col gap-6">
                <section className="rounded-3xl border border-white/5 bg-white/5 p-6 shadow-lg shadow-cyan-500/5 backdrop-blur">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Vision</p>
                      <h2 className="mt-1 text-2xl font-semibold text-white">{input.projectName}</h2>
                    </div>
                    <div className="rounded-full border border-white/10 bg-slate-900/70 px-3 py-1 text-xs text-slate-200">
                      {input.collaborationMode}
                    </div>
                  </div>
                  <p className="mt-4 text-lg text-slate-200">{brief.visionStatement}</p>
                  <div className="mt-6 grid gap-4 md:grid-cols-3">
                    <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                      <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Voice anchors</p>
                      <ul className="mt-3 space-y-2 text-sm text-slate-200">
                        {brief.voicePrinciples.map((principle) => (
                          <li key={principle} className="leading-relaxed">
                            {principle}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                      <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Moments to craft</p>
                      <ul className="mt-3 space-y-2 text-sm text-slate-200">
                        {brief.standoutMoments.map((moment) => (
                          <li key={moment} className="leading-relaxed">
                            {moment}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                      <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Success signals</p>
                      <ul className="mt-3 space-y-2 text-sm text-slate-200">
                        {brief.metrics.map((metric) => (
                          <li key={metric} className="leading-relaxed">
                            {metric}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </section>

                <section className="grid gap-4 md:grid-cols-[1.15fr_0.85fr]">
                  <div className="rounded-3xl border border-white/5 bg-gradient-to-br from-white/5 via-white/10 to-cyan-500/10 p-6 shadow-lg shadow-cyan-500/10 backdrop-blur">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-white">Palette signal — {brief.palette.name}</h3>
                      <span className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Color tokens</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-200">{brief.palette.description}</p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      {brief.palette.colors.map((color) => (
                        <div
                          key={color}
                          className="flex min-w-[120px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60"
                        >
                          <div className="h-16" style={{ backgroundColor: color }} />
                          <div className="px-3 py-2 text-xs text-slate-200">{color}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-4">
                    <div className="rounded-3xl border border-white/5 bg-white/5 p-6 shadow-lg shadow-cyan-500/10 backdrop-blur">
                      <h3 className="text-lg font-semibold text-white">Type pairing</h3>
                      <p className="mt-1 text-sm text-slate-300">{brief.typography.description}</p>
                      <div className="mt-4 space-y-3 text-sm text-slate-100">
                        <div>
                          <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Primary display</p>
                          <p className="mt-1 text-base">{brief.typography.primary}</p>
                        </div>
                        <div>
                          <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Secondary system</p>
                          <p className="mt-1 text-base">{brief.typography.secondary}</p>
                        </div>
                      </div>
                    </div>
                    <div className="rounded-3xl border border-white/5 bg-white/5 p-6 shadow-lg shadow-cyan-500/10 backdrop-blur">
                      <h3 className="text-lg font-semibold text-white">Layout strategy</h3>
                      <p className="mt-1 text-sm text-slate-300">{brief.layoutStrategy.headline}</p>
                      <ul className="mt-4 space-y-2 text-sm text-slate-200">
                        {brief.layoutStrategy.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </section>

                <section className="rounded-3xl border border-white/5 bg-white/5 p-6 shadow-lg shadow-cyan-500/10 backdrop-blur">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">Delivery path</h3>
                    <span className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Phased roadmap</span>
                  </div>
                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    {Object.entries(brief.tasksByPhase).map(([phase, tasks]) => (
                      <div key={phase} className="rounded-2xl border border-white/10 bg-slate-900/60 p-5">
                        <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">{phase}</p>
                        <ul className="mt-3 space-y-2 text-sm text-slate-200">
                          {tasks.map((task) => (
                            <li key={task}>{task}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
                  <div className="rounded-3xl border border-white/5 bg-white/5 p-6 shadow-lg shadow-cyan-500/10 backdrop-blur">
                    <h3 className="text-lg font-semibold text-white">Rituals & plays</h3>
                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                      {brief.rituals.map((ritual) => (
                        <div key={ritual.title} className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-semibold text-white">{ritual.title}</p>
                            <span className="text-[10px] uppercase tracking-[0.3em] text-cyan-200/70">
                              {ritual.cadence}
                            </span>
                          </div>
                          <p className="mt-2 text-xs text-slate-300">{ritual.purpose}</p>
                          <p className="mt-3 rounded-lg border border-white/5 bg-slate-900/60 px-3 py-2 text-[11px] text-slate-200">
                            {ritual.template}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6">
                      <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Sprint accelerators</p>
                      <div className="mt-3 grid gap-3 md:grid-cols-3">
                        {brief.sprintPlays.map((play) => (
                          <div key={play.title} className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                            <p className="text-sm font-semibold text-white">{play.title}</p>
                            <p className="mt-2 text-xs text-slate-300">{play.description}</p>
                            <p className="mt-3 text-[11px] text-cyan-200/80">{play.outcome}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-4">
                    <div className="rounded-3xl border border-white/5 bg-white/5 p-6 shadow-lg shadow-cyan-500/10 backdrop-blur">
                      <h3 className="text-lg font-semibold text-white">Moodboard prompts</h3>
                      <ul className="mt-3 space-y-3 text-sm text-slate-200">
                        {brief.moodboardPrompts.map((prompt) => (
                          <li key={prompt}>{prompt}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-3xl border border-white/5 bg-white/5 p-6 shadow-lg shadow-cyan-500/10 backdrop-blur">
                      <h3 className="text-lg font-semibold text-white">Metric stack</h3>
                      <p className="mt-1 text-sm text-slate-300">
                        Align measurement with the stated success metrics to validate design outcomes.
                      </p>
                      <ul className="mt-3 space-y-2 text-sm text-slate-200">
                        {brief.metrics.map((metric) => (
                          <li key={metric}>{metric}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </section>

                <section className="rounded-3xl border border-white/5 bg-white/5 p-6 shadow-lg shadow-cyan-500/10 backdrop-blur">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold text-white">Feedback synthesizer</h3>
                        <p className="text-sm text-slate-300">
                          Paste stakeholder notes and the agent returns iteration focus areas.
                        </p>
                      </div>
                      <button
                        onClick={recordFeedback}
                        className="rounded-full border border-cyan-400/50 bg-cyan-500/20 px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-100 shadow shadow-cyan-500/40 transition hover:bg-cyan-500/30"
                      >
                        Capture
                      </button>
                    </div>
                    <textarea
                      value={feedback}
                      onChange={(event) => setFeedback(event.target.value)}
                      placeholder="e.g. Marketing wants stronger social proof, motion feels too fast, typography needs more warmth."
                      className="min-h-[120px] rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none ring-cyan-400/40 transition focus:ring-2"
                    />
                    <div className="grid gap-4 md:grid-cols-2">
                      {iterationNotes.length === 0 && (
                        <div className="rounded-2xl border border-dashed border-white/10 bg-slate-900/40 p-6 text-sm text-slate-300">
                          Inject feedback after workshops or reviews to see prioritized iteration moves.
                        </div>
                      )}
                      {iterationNotes.map((note) => (
                        <div key={note.timestamp} className="rounded-2xl border border-white/10 bg-slate-900/60 p-5">
                          <div className="flex items-center justify-between text-xs text-slate-400">
                            <span>{note.timestamp}</span>
                            <span>Iteration pulse</span>
                          </div>
                          <pre className="mt-3 whitespace-pre-wrap text-sm text-slate-200">{note.feedback}</pre>
                          <div className="mt-4">
                            <p className="text-[11px] uppercase tracking-[0.3em] text-cyan-200/70">
                              Focus this round
                            </p>
                            <ul className="mt-2 space-y-1 text-sm text-slate-200">
                              {note.iterationFocus.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </div>
                          <div className="mt-4">
                            <p className="text-[11px] uppercase tracking-[0.3em] text-cyan-200/70">Quick wins</p>
                            <ul className="mt-2 space-y-1 text-sm text-slate-200">
                              {note.quickWins.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
