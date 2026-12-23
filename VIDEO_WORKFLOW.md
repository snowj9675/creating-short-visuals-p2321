# Short-video production workflow

The video is built from sentences: **one sentence = one beat = one visual idea**.

## Where to edit

| To change | Edit |
| --- | --- |
| Script, on-screen terms, beat length | `src/content/panadol-beats.ts` |
| Narration timing | `src/content/word-timings.ts` |
| Animation for a sentence | `src/shots/` |
| Text zones, colours, fonts | `src/design.ts` |

## Layout rules

The frame has three zones that never overlap:

1. **Term lane** (top): one large term at a time, shown when its word is spoken.
2. **Stage** (middle): all animation. It is masked, so artwork cannot reach the text.
3. **Caption lane** (bottom): the sentence, a short phrase at a time, word by word.

Text that is too long for its lane stops the render with an error. A term or cue
that does not appear in its sentence also stops the render. Labels drawn *inside*
an illustration are not checked automatically, so look at them in the review frames.

## Visual rules

- Every sentence changes the picture, and the motion explains the sentence.
- Keep the camera going when two sentences share a subject (see `Pathway`).
- Carry an object across a cut where possible (tablet to molecule, trace to thermometer).
- No header, footer, information cards or slide layouts.

## Review loop

1. Edit the beat file or a shot.
2. `npm run check`
3. `npm run review` (stills in `out/review/`), or `npm run studio` to scrub.
4. Watch the full motion on a phone, then `npm run render`.

## Adding narration (after the silent edit is approved)

Current word timing is a placeholder speaking pace. To sync to a real voice:

1. Record one audio file per beat into `public/narration/<beat-id>.mp3`.
2. Get word-level timestamps for each file from a transcription or alignment tool.
3. Add them to `src/content/word-timings.ts`. Words must match the captions.

Terms, captions, animation cues and beat lengths then move to the real timings.
Audio playback is wired in but has not yet been tested with a real recording.
`minFrames` still sets the shortest length of each beat, so lower it if a fast
reading leaves dead air.

## Quality gate

- No clipped or colliding text, and nothing crossing a label.
- A meaningful visual change in every sentence.
- Readable on a phone.
- Medical statements accurate and appropriately qualified.
