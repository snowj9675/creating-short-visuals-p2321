/**
 * The editorial source of truth for the Panadol short.
 *
 * Each beat is one sentence-sized unit. Visuals are designed around the
 * sentence, never the other way around. Audio is intentionally absent for now;
 * the narration fields are retained so later word/phrase timestamps can drive
 * the same visual cues without rebuilding the edit.
 */

export type VisualBeat = {
  id: string;
  narrationText: string;
  durationFrames: number;
  visual: {
    concept: string;
    action: string;
    composition: "hero" | "macro" | "diagram" | "split" | "warning";
    camera: "push-in" | "pull-out" | "pan" | "orbit" | "tracking" | "locked";
  };
  onScreenText?: {
    exactText: string;
    trigger: "beat-start" | "keyword";
    keyword?: string;
    placement: "top-safe" | "bottom-safe" | "left-safe" | "right-safe" | "center";
  };
};

/**
 * First editorial pass: short, sentence-led beats.
 * Durations are temporary silent-edit timings at 30 fps. They will be refined
 * against recorded narration later. Do not turn these into slide-sized scenes.
 */
export const panadolBeats: VisualBeat[] = [
  {
    id: "hook",
    narrationText: "What happens after you take Panadol?",
    durationFrames: 90,
    visual: {
      concept: "A single tablet enters a dark, clinical macro environment.",
      action: "Fast controlled push-in; tablet rotates into frame, catches a narrow highlight, then the camera follows it into the next shot.",
      composition: "hero",
      camera: "push-in",
    },
    onScreenText: {
      exactText: "WHAT HAPPENS NEXT?",
      trigger: "beat-start",
      placement: "bottom-safe",
    },
  },
  {
    id: "ingredient",
    narrationText: "Many Panadol products contain paracetamol, also called acetaminophen.",
    durationFrames: 120,
    visual: {
      concept: "The tablet resolves into a clean molecular/chemical identity visual.",
      action: "Tablet surface transitions into a molecular structure; the ingredient name assembles from individual characters without crossing the molecule.",
      composition: "macro",
      camera: "orbit",
    },
    onScreenText: {
      exactText: "PARACETAMOL",
      trigger: "keyword",
      keyword: "paracetamol",
      placement: "bottom-safe",
    },
  },
  {
    id: "analgesic",
    narrationText: "It is an analgesic, which means it helps relieve pain.",
    durationFrames: 105,
    visual: {
      concept: "A simplified pain signal travels along a nerve pathway.",
      action: "Follow one luminous signal through the nerve; as the sentence defines the term, ANALGESIC locks into a dedicated typography lane, then the signal softens.",
      composition: "diagram",
      camera: "pan",
    },
    onScreenText: {
      exactText: "ANALGESIC",
      trigger: "keyword",
      keyword: "analgesic",
      placement: "top-safe",
    },
  },
  {
    id: "antipyretic",
    narrationText: "It is also an antipyretic, meaning it can help reduce fever.",
    durationFrames: 105,
    visual: {
      concept: "A temperature column rises, then settles toward a comfortable range.",
      action: "Thermometer fills in one continuous motion; the word ANTIPYRETIC appears precisely on its spoken keyword, then the temperature animation eases down.",
      composition: "macro",
      camera: "push-in",
    },
    onScreenText: {
      exactText: "ANTIPYRETIC",
      trigger: "keyword",
      keyword: "antipyretic",
      placement: "left-safe",
    },
  },
  {
    id: "pain-pathway",
    narrationText: "Pain signals are processed through the nervous system, including the brain.",
    durationFrames: 120,
    visual: {
      concept: "A clean anatomical nerve-to-brain pathway, not a classroom-labelled chart.",
      action: "Camera tracks the signal from peripheral nerve toward a restrained brain silhouette; labels appear only as each structure is introduced.",
      composition: "diagram",
      camera: "tracking",
    },
  },
  {
    id: "central-action",
    narrationText: "Paracetamol acts mainly in the central nervous system.",
    durationFrames: 105,
    visual: {
      concept: "The brain and spinal pathway become the visual focus.",
      action: "A controlled orbit reveals the central nervous system; the highlighted region pulses once while all nonessential labels fade away.",
      composition: "hero",
      camera: "orbit",
    },
    onScreenText: {
      exactText: "CENTRAL NERVOUS SYSTEM",
      trigger: "keyword",
      keyword: "central nervous system",
      placement: "bottom-safe",
    },
  },
  {
    id: "fever",
    narrationText: "It can also help bring a raised temperature down.",
    durationFrames: 90,
    visual: {
      concept: "A thermometer transitions from a raised reading toward a lower reading.",
      action: "Use a match cut from the previous glowing signal to the thermometer column; keep the scale illustrative, not a dosing guide.",
      composition: "macro",
      camera: "pull-out",
    },
  },
  {
    id: "not-cure",
    narrationText: "But symptom relief does not mean the underlying cause has been treated.",
    durationFrames: 120,
    visual: {
      concept: "The symptom layer fades while the underlying cause remains visible.",
      action: "Peel away the pain/fever overlay to reveal the unchanged source layer beneath; avoid a static tick-and-cross comparison card.",
      composition: "split",
      camera: "pull-out",
    },
    onScreenText: {
      exactText: "RELIEF ≠ CURE",
      trigger: "keyword",
      keyword: "underlying cause",
      placement: "center",
    },
  },
  {
    id: "duplicate-products",
    narrationText: "Check cold and flu medicines too, because some contain paracetamol as well.",
    durationFrames: 120,
    visual: {
      concept: "Several everyday medicine packs converge on one shared ingredient.",
      action: "Packs slide into frame; ingredient panels align, duplicate paracetamol labels illuminate, and the camera isolates the repeated ingredient.",
      composition: "diagram",
      camera: "pan",
    },
    onScreenText: {
      exactText: "CHECK THE ACTIVE INGREDIENTS",
      trigger: "keyword",
      keyword: "paracetamol",
      placement: "bottom-safe",
    },
  },
  {
    id: "liver-warning",
    narrationText: "Taking too much paracetamol can cause serious liver damage.",
    durationFrames: 120,
    visual: {
      concept: "A medically restrained liver illustration with a clear warning visual.",
      action: "Camera moves from the repeated ingredient to the liver; a warning pulse travels across the organ, with no graphic injury imagery.",
      composition: "warning",
      camera: "push-in",
    },
    onScreenText: {
      exactText: "OVERDOSE CAN DAMAGE THE LIVER",
      trigger: "keyword",
      keyword: "liver damage",
      placement: "bottom-safe",
    },
  },
  {
    id: "urgent-help",
    narrationText: "If an overdose is suspected, seek urgent medical advice, even if you feel well.",
    durationFrames: 120,
    visual: {
      concept: "A clear urgent-action end frame, visually distinct from the explainer beats.",
      action: "The moving scene resolves into one calm, high-contrast action message; hold long enough to read.",
      composition: "warning",
      camera: "locked",
    },
    onScreenText: {
      exactText: "SUSPECTED OVERDOSE? SEEK URGENT MEDICAL HELP.",
      trigger: "keyword",
      keyword: "overdose",
      placement: "center",
    },
  },
];
