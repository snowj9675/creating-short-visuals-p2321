// Speaks each sentence with ElevenLabs and records when every word is said.
// Writes public/narration/<beat>.mp3 and src/content/narration.json, which the
// video reads to time its terms, captions and animations.
//
// Needs ELEVEN_API. Optional: ELEVEN_VOICE_ID, ELEVEN_MODEL. Needs Node 22.18+.
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { panadolBeats, spokenText } from "../src/content/panadol-beats.ts";

const KEY = (process.env.ELEVEN_API ?? "").trim();
const MODEL = process.env.ELEVEN_MODEL || "eleven_multilingual_v2";
const SETTINGS = { stability: 0.5, similarity_boost: 0.75, speed: 1.12 };
const API = "https://api.elevenlabs.io/v1";
const CACHE = ".narration-cache";

// Tried in order when no voice is chosen. The first is a long-lived voice that
// some plans cannot use through the API; the second stops working after 2026.
const PREFERRED = [
  { id: "BFd5oBc2DDna33pSi4Gf", name: "Alicia" },
  { id: "Xb7hH8MSUJpSbSDYk0k2", name: "Alice" },
];

if (!KEY) {
  console.error("ELEVEN_API is empty. Add it under Settings > Secrets and variables > Actions.");
  process.exit(1);
}

class VoiceUnavailable extends Error {}

const request = async (url, init = {}) => {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, { ...init, headers: { "xi-api-key": KEY, "content-type": "application/json" } });
    if (res.ok) return res.json();
    const body = (await res.text()).slice(0, 400);
    if ((res.status === 429 || res.status >= 500) && attempt < 4) {
      await new Promise((r) => setTimeout(r, attempt * 3000));
      continue;
    }
    const message = `ElevenLabs answered ${res.status}: ${body}`;
    if (/quota_exceeded/.test(body)) throw new Error(`Monthly ElevenLabs characters are used up. ${message}`);
    if (res.status === 402 || res.status === 404 || /voice_not_found|library voice|voice.{0,20}not available/i.test(body)) {
      throw new VoiceUnavailable(message);
    }
    throw new Error(message);
  }
};

/** Character times to word times. Words are whatever is separated by spaces. */
const toWords = ({ characters, character_start_times_seconds: starts, character_end_times_seconds: ends }) => {
  const words = [];
  let current = null;
  characters.forEach((ch, i) => {
    if (/\s/.test(ch)) {
      current = null;
      return;
    }
    if (!current) words.push((current = { word: "", startMs: Math.round(starts[i] * 1000), endMs: 0 }));
    current.word += ch;
    current.endMs = Math.round(ends[i] * 1000);
  });
  return words;
};

const sentences = panadolBeats.map((b) => ({ id: b.id, text: spokenText(b) }));
let spent = 0;

const speak = async (voice, i) => {
  const { text } = sentences[i];
  const hash = createHash("sha256").update(JSON.stringify([text, voice, MODEL, SETTINGS])).digest("hex").slice(0, 24);
  try {
    return { audio: await readFile(`${CACHE}/${hash}.mp3`), words: JSON.parse(await readFile(`${CACHE}/${hash}.json`, "utf8")) };
  } catch {
    // Not cached yet.
  }
  const body = { text, model_id: MODEL, voice_settings: SETTINGS };
  // Neighbouring sentences keep the tone continuous. Newer models reject these fields.
  if (MODEL === "eleven_multilingual_v2") {
    body.previous_text = sentences[i - 1]?.text;
    body.next_text = sentences[i + 1]?.text;
  }
  const json = await request(`${API}/text-to-speech/${voice}/with-timestamps?output_format=mp3_44100_128`, { method: "POST", body: JSON.stringify(body) });
  const audio = Buffer.from(json.audio_base64, "base64");
  const words = toWords(json.alignment);
  if (words.length !== text.split(/\s+/).length) throw new Error(`Timing for "${text}" returned ${words.length} words`);
  await writeFile(`${CACHE}/${hash}.mp3`, audio);
  await writeFile(`${CACHE}/${hash}.json`, JSON.stringify(words));
  spent += text.length;
  return { audio, words };
};

const speakAll = async (voice) => {
  const results = [];
  for (let i = 0; i < sentences.length; i++) results.push(await speak(voice, i));
  return results;
};

await mkdir(CACHE, { recursive: true });
await mkdir("public/narration", { recursive: true });

const chosen = process.env.ELEVEN_VOICE_ID?.trim();
let candidates = chosen ? [{ id: chosen, name: "chosen voice" }] : PREFERRED;
if (!chosen) {
  // Keep the voice of the previous run, so only edited sentences are spoken again.
  const last = await readFile(`${CACHE}/voice.json`, "utf8").then(JSON.parse).catch(() => null);
  if (last) candidates = [last, ...PREFERRED.filter((v) => v.id !== last.id)];
}

let used = null;
let results = null;
const tryVoices = async (list) => {
  for (const voice of list) {
    try {
      results = await speakAll(voice.id);
      used = voice;
      return;
    } catch (e) {
      if (!(e instanceof VoiceUnavailable)) throw e;
      console.warn(`Voice ${voice.name} (${voice.id}) is not available. ${e.message}`);
    }
  }
};
await tryVoices(candidates);
if (!results && !chosen) {
  const { voices } = await request(`${API}/voices`);
  await tryVoices(voices.slice(0, 5).map((v) => ({ id: v.voice_id, name: v.name })));
}
if (!results) {
  console.error("No usable voice. Set the repository variable ELEVEN_VOICE_ID to a voice your account can use.");
  process.exit(1);
}

const manifest = {};
for (const [i, { audio, words }] of results.entries()) {
  const { id } = sentences[i];
  await writeFile(`public/narration/${id}.mp3`, audio);
  manifest[id] = { audio: `narration/${id}.mp3`, words };
}
await writeFile("src/content/narration.json", `${JSON.stringify(manifest, null, 2)}\n`);
await writeFile(`${CACHE}/voice.json`, JSON.stringify(used));
console.log(`Voice: ${used.name} (${used.id}), model ${MODEL}. ${sentences.length} sentences, ${spent} new characters used.`);
