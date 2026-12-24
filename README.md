# Medical short-video pipeline

A narrated, vertical medical explainer built with Remotion. The current short explains the proposed mechanisms behind amiodarone-associated pulmonary toxicity and fibrosis.

Each spoken beat has its own visual sequence, animated key terms and word-synchronised captions. The visual style uses a dark cinematic palette, custom SVG/React medical illustrations, and separate title, artwork and caption lanes.

## Render

Pushing to `main` or opening a pull request targeting `main` runs `.github/workflows/render-video.yml`. The workflow generates sentence-level narration with ElevenLabs, renders the MP4, and uploads the video and narration/timing artifacts.

### Settings (Settings > Secrets and variables > Actions)

| Name | Type | Needed | Purpose |
| --- | --- | --- | --- |
| `ELEVEN_API` | secret | yes | ElevenLabs API key |
| `ELEVEN_VOICE_ID` | variable | no | Choose a voice |
| `ELEVEN_MODEL` | variable | no | Default `eleven_multilingual_v2` |

Spoken sentences are cached, so unchanged lines are not generated again.

## Render locally

```bash
npm install
npx remotion browser ensure
ELEVEN_API=... npm run narrate
npm run render
```

Without narration, the timeline uses an estimated speaking pace.

## Video details

- 1080 x 1920 (9:16), 30 frames per second
- Sentence-level beats, with word-level caption and keyword timing
- Custom SVG/React illustrations; Anton and Manrope fonts bundled from npm

## Medical note

This is an educational overview, not a diagnostic or treatment protocol. Amiodarone-associated pulmonary injury can take several forms; fibrosis is one possible outcome, not an inevitable effect. The pathogenesis is multifactorial and not completely understood. Have the scientific content reviewed against current references before publication.

The video should not imply that phospholipidosis, oxidative stress, mitochondrial dysfunction or TGF-β signalling alone fully explains every case.
