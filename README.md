# Medical short-video pipeline

A silent, vertical Panadol explainer of about 51 seconds, rendered with Remotion. Each sentence of the script has its own animated shot, with keyword pop-ups and word-by-word captions. See `VIDEO_WORKFLOW.md`.

## Render locally

```bash
npm install
npx remotion browser ensure
npm run render
```

The MP4 is written to `out/panadol-educational-short.mp4`.

## Automated rendering

Pushing to `main` triggers `.github/workflows/render-video.yml`. The workflow installs dependencies, type-checks the project, prepares the headless browser, renders the composition, and uploads the MP4 as a downloadable Actions artifact.

## Video details

- 1080 × 1920 (9:16), 30 frames per second
- 11 sentence beats; length follows the sentences (currently 1,521 frames)
- Silent; word timing is a placeholder until narration is added
- Illustrations are SVG/React components; fonts are bundled from npm

## Medical note

This is general educational content, not personal medical advice. Panadol is a brand of paracetamol (acetaminophen) in many markets; formulations can vary. Always follow the specific product label and local professional advice. Taking too much paracetamol can cause serious liver damage. If an overdose is suspected, seek urgent medical advice even if the person feels well.
