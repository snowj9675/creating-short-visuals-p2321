# Short-video production workflow

The video is built from sentences: **one sentence = one beat = one visual idea**.

## Where to edit

| To change | Edit |
| --- | --- |
| Script, on-screen terms, beat length | `src/content/panadol-beats.ts` |
| Voice, speed, model | `scripts/generate-narration.mjs` |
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
- Keep one picture going when sentences share a subject (metabolism, depletion, nomogram).
- Carry an object across a cut where possible (tablet to molecule).
- The only header is the section name and progress bar.

## Review loop

1. Edit the beat file or a shot.
2. `npm run check`
3. `npm run review` (stills in `out/review/`), or `npm run studio` to scrub.
4. Watch the full motion on a phone, then `npm run render`.

## Writing lines for the voice

Write `{shown|spoken}` when the screen and the voice should differ:

```ts
captions: ["maximum {4 g in 24 hours.|four grams in twenty four hours.}"]
```

Captions show the first part and the voice says the second. Keyword and animation
cues match the **spoken** words. Spell out numbers, units and abbreviations on the
spoken side, so they are read correctly.

## Narration

The render workflow runs `scripts/generate-narration.mjs`, which speaks each
sentence, saves the audio to `public/narration/` and writes word timings to
`src/content/narration.json`. Terms, captions, animations and beat lengths follow
those timings. The committed `narration.json` stays empty.

If a voice is slow enough to push the video past 3 minutes, playback is sped up
just enough to fit (`RATE` in `src/timeline.ts`).

## Quality gate

- No clipped or colliding text, and nothing crossing a label.
- A meaningful visual change in every sentence.
- Readable on a phone.
- Medical statements accurate and appropriately qualified.
- Listen once for mispronounced terms; fix them on the spoken side.
