/**
 * Paracetamol high-yield revision short for health professionals.
 *
 * One beat = one spoken idea = one visual. Edit the script here.
 *
 * In `captions`, write {shown|spoken} when the screen should differ from the
 * voice, e.g. {4 g|four grams}. Cues (`keywords[].on` and shot cues) always
 * match the SPOKEN words.
 *
 * This file must stay free of imports: the narration script loads it directly.
 */
export type Keyword = {
  on: string;
  /** Exact display lines. Line breaks are chosen by hand. */
  lines: string[];
  gloss?: { on: string; text: string };
  tone?: "cyan" | "lime" | "coral" | "amber";
};

export type Section = "RECALL" | "BASICS" | "MECHANISM" | "KINETICS" | "METABOLISM" | "DOSING" | "TOXICITY" | "MANAGEMENT";

export type Beat = {
  id: string;
  section: Section;
  captions: string[];
  minFrames?: number;
  /** Hold after the last word. */
  tailFrames?: number;
  /** Overrides the shorter hold used once there is a voice. */
  narratedTail?: number;
  keywords: Keyword[];
};

export type Token = { show: string; say: string[] };

export const tokens = (caption: string): Token[] =>
  Array.from(caption.matchAll(/\{([^|}]+)\|([^}]+)\}(\S*)|(\S+)/g)).map((m) =>
    m[4] ? { show: m[4], say: [m[4]] } : { show: m[1] + m[3], say: `${m[2]}${m[3]}`.split(/\s+/) },
  );

export const spokenText = (beat: Beat) => beat.captions.flatMap(tokens).flatMap((t) => t.say).join(" ");

export const panadolBeats: Beat[] = [
  {
    id: "hook",
    section: "RECALL",
    captions: ["Paracetamol.", "How much do you", "really remember?"],
    keywords: [{ on: "Paracetamol", lines: ["HIGH-YIELD", "PARACETAMOL"], tone: "lime" }],
  },
  {
    id: "structure",
    section: "BASICS",
    captions: ["It is", "{N-acetyl-p-aminophenol|N-acetyl para-aminophenol}:", "analgesic and antipyretic,", "barely anti-inflammatory."],
    keywords: [
      { on: "N-acetyl", lines: ["APAP"], gloss: { on: "para-aminophenol", text: "N-acetyl-p-aminophenol" }, tone: "cyan" },
      { on: "analgesic", lines: ["ANALGESIC", "ANTIPYRETIC"], tone: "amber" },
    ],
  },
  {
    id: "cox",
    section: "MECHANISM",
    captions: ["It blocks {COX|cox} mainly", "where peroxide levels are low:", "brain, not inflamed tissue."],
    keywords: [{ on: "peroxide", lines: ["PEROXIDE-SENSITIVE"], gloss: { on: "brain", text: "acts at the peroxidase site of COX" }, tone: "cyan" }],
  },
  {
    id: "am404",
    section: "MECHANISM",
    captions: ["In the brain,", "{FAAH|F A A H} turns {p-aminophenol|para-aminophenol}", "into {AM404,|A M four oh four,}", "acting on {TRPV1|T R P V one}", "and cannabinoid pathways."],
    tailFrames: 26,
    keywords: [{ on: "A M four", lines: ["AM404"], gloss: { on: "T R P V", text: "active metabolite in the CNS" }, tone: "lime" }],
  },
  {
    id: "serotonin",
    section: "MECHANISM",
    captions: ["It may also boost", "descending serotonergic", "pain inhibition."],
    minFrames: 105,
    tailFrames: 30,
    keywords: [{ on: "descending", lines: ["DESCENDING 5-HT"], tone: "coral" }],
  },
  {
    id: "fever",
    section: "MECHANISM",
    captions: ["Fever falls as", "{PGE2|prostaglandin E two} drops", "in the hypothalamus,", "lowering the set point."],
    tailFrames: 34,
    keywords: [
      { on: "prostaglandin", lines: ["LESS PGE2"], tone: "amber" },
      { on: "set point", lines: ["SET POINT"], tone: "cyan" },
    ],
  },
  {
    id: "kinetics",
    section: "KINETICS",
    captions: ["Oral levels peak in", "{30–60 minutes,|thirty to sixty minutes,}", "and the half-life is", "{2–3 hours.|two to three hours.}"],
    tailFrames: 36,
    keywords: [
      { on: "thirty", lines: ["PEAK 30–60 min"], tone: "cyan" },
      { on: "half-life", lines: ["HALF-LIFE 2–3 h"], tone: "lime" },
    ],
  },
  {
    id: "conjugation",
    section: "METABOLISM",
    captions: ["Most is glucuronidated", "or sulfated,", "then excreted in urine."],
    keywords: [{ on: "glucuronidated", lines: ["GLUCURONIDE", "+ SULFATE"], tone: "cyan" }],
  },
  {
    id: "oxidation",
    section: "METABOLISM",
    captions: ["But {5–10%|five to ten percent} is oxidised,", "mainly by {CYP2E1,|C Y P two E one,}", "into toxic {NAPQI.|nap Q I.}"],
    tailFrames: 30,
    keywords: [
      { on: "C Y P", lines: ["CYP2E1"], tone: "amber" },
      { on: "nap Q I", lines: ["NAPQI"], gloss: { on: "nap Q I", text: "the hepatotoxic metabolite" }, tone: "coral" },
    ],
  },
  {
    id: "dose",
    section: "DOSING",
    captions: ["Adults: {500 mg to 1 g|five hundred milligrams to one gram}", "every {4–6 hours,|four to six hours,}", "maximum {4 g in 24 hours.|four grams in twenty four hours.}"],
    tailFrames: 30,
    keywords: [
      { on: "five hundred", lines: ["0.5–1 g"], tone: "cyan" },
      { on: "maximum", lines: ["MAX 4 g / 24 h"], tone: "coral" },
    ],
  },
  {
    id: "weight",
    section: "DOSING",
    captions: ["Under {50 kg,|fifty kilograms,}", "give {15 mg/kg,|fifteen milligrams per kilogram,}", "up to {60 mg/kg a day.|sixty milligrams per kilogram a day.}"],
    tailFrames: 30,
    keywords: [{ on: "fifteen", lines: ["15 mg/kg"], gloss: { on: "sixty", text: "max 60 mg/kg per day" }, tone: "lime" }],
  },
  {
    id: "risk",
    section: "DOSING",
    captions: ["Consider {3 g|three grams} a day with", "alcohol excess,", "malnutrition, liver disease", "or enzyme inducers."],
    tailFrames: 28,
    keywords: [{ on: "three grams", lines: ["REDUCE TO 3 g"], gloss: { on: "alcohol", text: "when hepatotoxicity risk is higher" }, tone: "amber" }],
  },
  {
    id: "combos",
    section: "DOSING",
    captions: ["Always count the paracetamol", "in combination products", "before you prescribe."],
    tailFrames: 30,
    keywords: [{ on: "combination", lines: ["HIDDEN", "PARACETAMOL"], tone: "amber" }],
  },
  {
    id: "warfarin",
    section: "DOSING",
    captions: ["And regular use", "can raise the {INR|I N R}", "in patients on warfarin."],
    tailFrames: 24,
    keywords: [{ on: "warfarin", lines: ["WARFARIN: INR"], gloss: { on: "warfarin", text: "monitor with regular dosing" }, tone: "amber" }],
  },
  {
    id: "glutathione",
    section: "TOXICITY",
    captions: ["Glutathione normally", "mops up {NAPQI|nap Q I}", "and makes it harmless."],
    keywords: [{ on: "Glutathione", lines: ["GLUTATHIONE"], tone: "cyan" }],
  },
  {
    id: "overdose",
    section: "TOXICITY",
    captions: ["In overdose,", "conjugation saturates,", "glutathione runs out,", "and {NAPQI|nap Q I} binds liver proteins."],
    tailFrames: 30,
    keywords: [
      { on: "saturates", lines: ["SATURATION"], tone: "amber" },
      { on: "runs out", lines: ["GSH DEPLETED"], tone: "coral" },
      { on: "binds", lines: ["PROTEIN ADDUCTS"], tone: "coral" },
    ],
  },
  {
    id: "zone3",
    section: "TOXICITY",
    captions: ["Necrosis is centrilobular:", "{zone 3,|zone three,}", "where {CYP2E1|C Y P two E one} is richest."],
    tailFrames: 28,
    keywords: [{ on: "zone", lines: ["ZONE 3"], gloss: { on: "where", text: "centrilobular necrosis" }, tone: "coral" }],
  },
  {
    id: "stages",
    section: "TOXICITY",
    captions: ["{Day 1:|Day one:}", "often silent, or just nausea.", "{Days 2–3:|Days two to three:}", "right upper quadrant pain,", "rising transaminases.", "{Days 3–4:|Days three to four:}", "peak injury, possible liver failure."],
    tailFrames: 28,
    keywords: [
      { on: "Day one", lines: ["0–24 h"], tone: "cyan" },
      { on: "Days two", lines: ["24–72 h"], tone: "amber" },
      { on: "Days three", lines: ["72–96 h"], tone: "coral" },
    ],
  },
  {
    id: "nomogram",
    section: "MANAGEMENT",
    captions: ["After one acute ingestion,", "plot a level taken", "at least {4 hours|four hours} afterwards."],
    keywords: [{ on: "plot", lines: ["NOMOGRAM"], gloss: { on: "four hours", text: "Rumack–Matthew, from 4 hours" }, tone: "cyan" }],
  },
  {
    id: "lines",
    section: "MANAGEMENT",
    captions: ["Treat from {150 mg/L|one hundred and fifty milligrams per litre}", "at {4 hours|four hours} in the {US,|U S,}", "but from {100|one hundred} in the {UK.|U K.}"],
    tailFrames: 34,
    keywords: [{ on: "one hundred", lines: ["150 vs 100"], gloss: { on: "U S", text: "mg/L at 4 h: US line vs UK line" }, tone: "amber" }],
  },
  {
    id: "staggered",
    section: "MANAGEMENT",
    captions: ["Staggered or uncertain timing?", "The nomogram is invalid.", "{UK|U K} advice: start", "acetylcysteine at once."],
    tailFrames: 28,
    keywords: [
      { on: "Staggered", lines: ["STAGGERED?"], tone: "amber" },
      { on: "invalid", lines: ["NOMOGRAM", "NOT VALID"], tone: "coral" },
    ],
  },
  {
    id: "nac",
    section: "MANAGEMENT",
    captions: ["Acetylcysteine", "restores glutathione,", "and works best", "within {8 hours.|eight hours.}"],
    tailFrames: 30,
    keywords: [
      { on: "Acetylcysteine", lines: ["ACETYLCYSTEINE"], tone: "lime" },
      { on: "within", lines: ["WITHIN 8 h"], tone: "lime" },
    ],
  },
  {
    id: "regimen",
    section: "MANAGEMENT",
    captions: ["The classic {IV|I V} course:", "{300 mg/kg|three hundred milligrams per kilogram}", "over {21 hours,|twenty one hours,}", "or {12 hours|twelve hours} with {SNAP.|snap.}"],
    tailFrames: 34,
    narratedTail: 30,
    keywords: [{ on: "three hundred", lines: ["300 mg/kg"], gloss: { on: "snap", text: "SNAP: the UK 12-hour regimen" }, tone: "lime" }],
  },
  {
    id: "kings",
    section: "MANAGEMENT",
    captions: [
      "Transplant referral?",
      "King's College criteria:",
      "{pH under 7.3|p H under seven point three} after fluids,",
      "or all three of:",
      "{INR over 6.5,|I N R over six point five,}",
      "{creatinine over 300,|creatinine over three hundred,}",
      "and grade {3–4|three to four} encephalopathy.",
    ],
    tailFrames: 36,
    keywords: [{ on: "King's", lines: ["KING'S COLLEGE"], gloss: { on: "criteria", text: "poor prognosis: refer for transplant" }, tone: "coral" }],
  },
  {
    id: "recall",
    section: "RECALL",
    captions: ["Remember:", "{4 g|four grams} a day,", "first level at {4 hours,|four hours,}", "antidote within {8.|eight.}"],
    tailFrames: 75,
    narratedTail: 60,
    keywords: [{ on: "Remember", lines: ["REMEMBER", "4 · 4 · 8"], tone: "lime" }],
  },
];
