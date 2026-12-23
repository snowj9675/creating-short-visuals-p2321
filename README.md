# Medical short-video pipeline

A narrated, vertical paracetamol revision short for health professionals (about 3 minutes), rendered with Remotion. Each sentence of the script has its own animation, with key terms and word-by-word captions timed to the voice. See `VIDEO_WORKFLOW.md`.

Covers mechanism, kinetics, metabolism, dosing, toxicity and overdose management.

## Get the video

Pushing to `main` runs `.github/workflows/render-video.yml`, which speaks the script with ElevenLabs, renders the video and uploads two artifacts:

- `panadol-educational-short`: the MP4
- `panadol-narration`: the audio per sentence and its word timings

### Settings (Settings > Secrets and variables > Actions)

| Name | Type | Needed | Purpose |
| --- | --- | --- | --- |
| `ELEVEN_API` | secret | yes | ElevenLabs API key |
| `ELEVEN_VOICE_ID` | variable | no | Choose the voice |
| `ELEVEN_MODEL` | variable | no | Default `eleven_multilingual_v2` |

Spoken sentences are cached, so a new run only uses characters for sentences that changed. A full script is about 2,300 characters.

## Render locally

```bash
npm install
npx remotion browser ensure
ELEVEN_API=... npm run narrate   # optional; needs Node 22.18+
npm run render
```

Without narration the render is silent, with an estimated speaking pace.

## Video details

- 1080 x 1920 (9:16), 30 frames per second
- 25 sentence beats; length follows the voice, kept under 3 minutes
- Illustrations are SVG/React components; fonts are bundled from npm

## Medical note

A revision aid for health professionals, not a prescribing or treatment protocol. Thresholds, nomogram lines and acetylcysteine regimens differ between countries and change over time: check current local guidance, and have the script reviewed before publishing.

Note that the free ElevenLabs plan does not include a commercial licence.
