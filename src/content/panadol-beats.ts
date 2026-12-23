/**
 * Editorial source of truth for the Panadol short.
 *
 * One beat = one spoken sentence = one visual idea.
 * `captions` is the sentence, split by hand into on-screen phrases.
 * `keywords[].on` is the spoken word or phrase that triggers a big on-screen term.
 * The renderer reads this file; change the edit here, not in the components.
 */
export type Keyword = {
  /** Word or phrase in the sentence that triggers the term. */
  on: string;
  /** Exact display lines. Line breaks are chosen by hand. */
  lines: string[];
  /** Optional short explanation that appears on a later word. */
  gloss?: { on: string; text: string };
  tone?: "cyan" | "lime" | "coral" | "amber";
};

export type Beat = {
  id: string;
  captions: string[];
  /** Shortest length of the beat at 30 fps, even if the sentence ends sooner. */
  minFrames: number;
  /** Hold after the last word. */
  tailFrames?: number;
  keywords: Keyword[];
  /** Note for the editor: what the picture does during this sentence. */
  visual: string;
};

export const panadolBeats: Beat[] = [
  {
    id: "hook",
    captions: ["What happens", "after you take", "Panadol?"],
    minFrames: 84,
    keywords: [{ on: "What", lines: ["WHAT HAPPENS", "NEXT?"], tone: "lime" }],
    visual: "A tablet spins into frame, lands with a ripple, camera pushes in.",
  },
  {
    id: "ingredient",
    captions: ["Many Panadol products", "contain paracetamol,", "also called acetaminophen."],
    minFrames: 135,
    keywords: [
      { on: "paracetamol", lines: ["PARACETAMOL"], gloss: { on: "acetaminophen", text: "also called acetaminophen" }, tone: "cyan" },
    ],
    visual: "Same tablet drops away; the paracetamol molecule draws itself bond by bond.",
  },
  {
    id: "analgesic",
    captions: ["It is an analgesic,", "which means it helps", "relieve pain."],
    minFrames: 105,
    keywords: [{ on: "analgesic", lines: ["ANALGESIC"], gloss: { on: "relieve pain", text: "helps relieve pain" }, tone: "coral" }],
    visual: "A jagged pain trace is swept into a calm one on 'relieve'.",
  },
  {
    id: "antipyretic",
    captions: ["It is also an antipyretic,", "meaning it can help", "reduce fever."],
    minFrames: 105,
    keywords: [{ on: "antipyretic", lines: ["ANTIPYRETIC"], gloss: { on: "reduce fever", text: "helps reduce fever" }, tone: "amber" }],
    visual: "Thermometer column is high on the keyword, then settles on 'reduce'.",
  },
  {
    id: "pain-pathway",
    captions: ["Pain signals are processed", "through the nervous system,", "including the brain."],
    minFrames: 120,
    keywords: [
      { on: "Pain signals", lines: ["PAIN SIGNALS"], tone: "coral" },
      { on: "brain", lines: ["BRAIN"], tone: "lime" },
    ],
    visual: "Camera tracks one signal from the hand, up the arm and spinal cord, into the brain.",
  },
  {
    id: "central-action",
    captions: ["Paracetamol acts mainly", "in the central", "nervous system."],
    minFrames: 105,
    keywords: [{ on: "central nervous system", lines: ["CENTRAL", "NERVOUS SYSTEM"], tone: "lime" }],
    visual: "Same shot: pull back, the body fades, brain and spinal cord light up.",
  },
  {
    id: "fever",
    captions: ["It can also help bring", "a raised temperature down."],
    minFrames: 96,
    keywords: [{ on: "raised temperature", lines: ["TEMPERATURE", "DOWN"], tone: "cyan" }],
    visual: "A temperature dial counts down and cools from coral to cyan.",
  },
  {
    id: "not-cure",
    captions: ["But symptom relief", "does not mean", "the underlying cause", "has been treated."],
    minFrames: 135,
    keywords: [
      { on: "symptom relief", lines: ["SYMPTOM RELIEF"], tone: "cyan" },
      { on: "underlying cause", lines: ["RELIEF ≠ CURE"], tone: "coral" },
    ],
    visual: "The calmed symptom layer peels away to show the cause is still there.",
  },
  {
    id: "duplicate-products",
    captions: ["Check cold and flu", "medicines too,", "because some contain", "paracetamol as well."],
    minFrames: 150,
    tailFrames: 42,
    keywords: [
      { on: "cold and flu", lines: ["COLD & FLU", "MEDICINES"], tone: "amber" },
      { on: "paracetamol", lines: ["CHECK THE", "ACTIVE INGREDIENTS"], tone: "amber" },
    ],
    visual: "Three packs slide in; a scan reveals which ones repeat paracetamol.",
  },
  {
    id: "liver-warning",
    captions: ["Taking too much", "paracetamol can cause", "serious liver damage."],
    minFrames: 126,
    tailFrames: 36,
    keywords: [
      { on: "too much", lines: ["TOO MUCH"], tone: "amber" },
      { on: "liver damage", lines: ["LIVER DAMAGE"], tone: "coral" },
    ],
    visual: "Level passes the label maximum; a warning pulse crosses the liver.",
  },
  {
    id: "urgent-help",
    captions: ["If an overdose is suspected,", "seek urgent medical advice,", "even if you feel well."],
    minFrames: 180,
    tailFrames: 66,
    keywords: [{ on: "overdose", lines: ["SUSPECTED", "OVERDOSE?"], tone: "coral" }],
    visual: "Calm, locked end frame with one clear action.",
  },
];
