# Medical short-video pipeline

A 42-second, silent, vertical Panadol explainer rendered with Remotion. The current visual direction is a premium medical-editorial style: dark cinematic backgrounds, restrained accent colors, detailed SVG diagrams, animated scientific callouts, and concise educational information.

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

- 1080 × 1920 (9:16)
- 30 frames per second
- 1,260 frames / 42 seconds
- Six scenes: active ingredient, pain signalling, fever, symptom relief versus cure, and safe use
- Silent; audio and narration can be added in a later production pass
- All current diagrams and illustrations are authored as SVG/React components; no external image API is required

## Medical note

This is general educational content, not personal medical advice. Panadol is a brand of paracetamol (acetaminophen) in many markets; formulations can vary. Always follow the specific product label and local professional advice. Taking too much paracetamol can cause serious liver damage. If an overdose is suspected, seek urgent medical advice even if the person feels well.
