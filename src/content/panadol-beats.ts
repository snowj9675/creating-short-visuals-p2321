/**
 * Amiodarone pulmonary toxicity explainer.
 * One beat = one spoken idea = one visual. Keep this file import-free for narration generation.
 */
export type Keyword = { on: string; lines: string[]; gloss?: { on: string; text: string }; tone?: "cyan" | "lime" | "coral" | "amber" };
export type Section = "INTRO" | "LUNG" | "ACCUMULATION" | "CELL INJURY" | "FIBROSIS" | "GAS EXCHANGE";
export type Beat = { id: string; section: Section; captions: string[]; minFrames?: number; tailFrames?: number; narratedTail?: number; keywords: Keyword[] };
export type Token = { show: string; say: string[] };
export const tokens = (caption: string): Token[] =>
  Array.from(caption.matchAll(/\{([^|}]+)\|([^}]+)\}(\S*)|(\S+)/g)).map((m) =>
    m[4] ? { show: m[4], say: [m[4]] } : { show: m[1] + m[3], say: `${m[2]}${m[3]}`.split(/\s+/) },
  );
export const spokenText = (beat: Beat) => beat.captions.flatMap(tokens).flatMap((t) => t.say).join(" ");

export const panadolBeats: Beat[] = [
  { id: "hook", section: "INTRO", captions: ["Why can", "{amiodarone|am-ee-oh-da-rone}", "scar the lungs?"], keywords: [{ on: "amiodarone", lines: ["AMIODARONE", "PULMONARY TOXICITY"], tone: "lime" }] },
  { id: "drug", section: "INTRO", captions: ["It is a widely used", "antiarrhythmic,", "but pulmonary toxicity is", "one of its serious risks."], keywords: [{ on: "antiarrhythmic", lines: ["CLASS III", "ANTIARRHYTHMIC"], tone: "cyan" }, { on: "pulmonary toxicity", lines: ["LUNG INJURY"], tone: "coral" }] },
  { id: "fibrosis", section: "LUNG", captions: ["Fibrosis means excess", "connective tissue,", "especially collagen,", "building up inside an organ."], keywords: [{ on: "collagen", lines: ["COLLAGEN", "DEPOSITION"], tone: "amber" }] },
  { id: "stiff", section: "LUNG", captions: ["In the lungs, that scarring", "makes the tissue stiffer", "and less able to expand", "as you breathe in."], keywords: [{ on: "stiffer", lines: ["↓ COMPLIANCE"], tone: "coral" }, { on: "expand", lines: ["RESTRICTIVE"], tone: "cyan" }] },
  { id: "lipophilic", section: "ACCUMULATION", captions: ["Amiodarone is highly", "lipid-soluble,", "so it can accumulate", "inside lung cells."], keywords: [{ on: "lipid-soluble", lines: ["HIGHLY LIPOPHILIC"], tone: "lime" }] },
  { id: "cells", section: "ACCUMULATION", captions: ["It is found in", "alveolar macrophages", "and type two pneumocytes:", "the cells lining the alveoli."], keywords: [{ on: "macrophages", lines: ["ALVEOLAR", "MACROPHAGES"], tone: "cyan" }, { on: "pneumocytes", lines: ["TYPE II", "PNEUMOCYTES"], tone: "amber" }] },
  { id: "phospholipids", section: "ACCUMULATION", captions: ["It can disrupt lysosomal", "phospholipid breakdown,", "causing phospholipids", "to accumulate inside cells."], keywords: [{ on: "phospholipid breakdown", lines: ["LYSOSOMAL", "PHOSPHOLIPASES"], tone: "amber" }, { on: "accumulate", lines: ["PHOSPHOLIPIDOSIS"], tone: "coral" }] },
  { id: "injury", section: "CELL INJURY", captions: ["Alongside this, oxidative", "stress and mitochondrial", "dysfunction can injure", "the alveolar cells."], keywords: [{ on: "oxidative stress", lines: ["REACTIVE OXYGEN", "SPECIES"], tone: "coral" }, { on: "mitochondrial", lines: ["MITOCHONDRIAL", "DYSFUNCTION"], tone: "amber" }] },
  { id: "inflammation", section: "CELL INJURY", captions: ["Cell injury can trigger", "inflammation and release", "signals that promote", "tissue repair and scarring."], keywords: [{ on: "inflammation", lines: ["INFLAMMATORY", "SIGNALLING"], tone: "cyan" }] },
  { id: "tgf", section: "FIBROSIS", captions: ["One important signal is", "{transforming growth factor beta|transforming growth factor beta},", "or {TGF-beta|T G F beta}.", "It can activate fibroblasts."], keywords: [{ on: "T G F beta", lines: ["TGF-β"], gloss: { on: "fibroblasts", text: "fibrosis-promoting growth signal" }, tone: "lime" }] },
  { id: "collagen", section: "FIBROSIS", captions: ["Fibroblasts then produce", "extracellular matrix,", "including collagen,", "which can build up in the lung."], keywords: [{ on: "collagen", lines: ["COLLAGEN", "ACCUMULATION"], tone: "coral" }] },
  { id: "barrier", section: "GAS EXCHANGE", captions: ["The scarring can thicken", "the alveolar-capillary", "barrier, where oxygen", "normally diffuses into blood."], keywords: [{ on: "alveolar-capillary", lines: ["THICKENED", "GAS BARRIER"], tone: "amber" }] },
  { id: "exchange", section: "GAS EXCHANGE", captions: ["A thicker barrier makes", "oxygen diffusion harder,", "while stiff lungs are harder", "to expand with each breath."], keywords: [{ on: "oxygen diffusion", lines: ["↓ DIFFUSION"], tone: "cyan" }, { on: "harder to expand", lines: ["↓ COMPLIANCE"], tone: "coral" }] },
  { id: "caveat", section: "GAS EXCHANGE", captions: ["The full mechanism is", "not completely settled,", "and not every patient", "taking amiodarone develops fibrosis."], keywords: [{ on: "not completely settled", lines: ["MULTIFACTORIAL", "MECHANISM"], tone: "lime" }, { on: "not every patient", lines: ["UNCOMMON, BUT", "IMPORTANT"], tone: "amber" }] },
];
