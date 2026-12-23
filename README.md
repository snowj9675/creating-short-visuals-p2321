# Illustrated short-video experiment

A 35-second, silent, vertical Panadol explainer rendered with Remotion. All artwork in this first prototype is built from SVG and CSS/React vector shapes; no stock footage, image-generation API, audio service, or API key is required.

## Render locally

```bash
npm install
npx remotion browser ensure
npm run render
```

The MP4 is written to `out/panadol-educational-short.mp4`.

## Automated rendering

Pushing to `main` triggers `.github/workflows/render-video.yml`. The workflow installs dependencies, prepares the headless browser, renders the composition, and uploads the MP4 as a downloadable Actions artifact.

## Video details

- 1080 × 1920 (9:16)
- 30 frames per second
- 1,050 frames / 35 seconds
- Silent, illustrated educational explainer

## Medical note

This is general educational content, not personal medical advice. Panadol is a brand of paracetamol (acetaminophen) in many markets; formulations can vary. Always follow the product label and local professional advice. Taking too much paracetamol can cause serious liver damage.

This commit also serves as the initial pipeline trigger test.
