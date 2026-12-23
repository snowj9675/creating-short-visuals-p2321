# Short-video production workflow

The project is moving from slide-like scenes to sentence-led motion design.

## Editorial source of truth

- `src/content/panadol-beats.ts` contains the script as ordered sentence-sized visual beats.
- Each beat owns one spoken sentence, a temporary silent-edit duration, a visual concept, a motion/action description, a composition type, and an optional on-screen text cue.
- Do not write one large paragraph and then decorate it. The script determines the edit.
- The beat manifest is an editorial blueprint at this stage. The current Remotion composition has not yet been refactored to render from it.

## Visual rules

1. One primary visual idea per beat. Avoid dashboard layouts, repeated title/diagram/footer templates, and persistent information cards.
2. Every beat needs a visual change: reveal, transformation, tracking move, camera push/pull, orbit, match cut, or purposeful transition.
3. Use close-ups and full-frame visual storytelling. Diagrams should be simplified, cinematic and legible—not classroom charts.
4. Keep text in explicit safe zones. Text and artwork must have separate layout bounds; no accidental overlap or crossing.
5. Show only the words that help the current sentence. Keyword emphasis should be brief and timed to the word, then leave.
6. Keep typography consistent: a small set of sizes, weights, alignments and entrance/exit behaviours.
7. Motion must explain something. Avoid decorative floating particles or motion that has no relationship to the narration.

## Timing and narration (later phase)

Narration is deliberately not part of the current build.

When narration is introduced:
- Record or generate narration one sentence at a time, preserving the beat IDs.
- Store audio per beat and derive each beat's actual duration from its audio length plus deliberate transition handles.
- Add word/phrase alignment data for emphasis terms. For example, the `antipyretic` cue should appear at the timestamp where that word is spoken.
- Use those timestamps to trigger text, highlights, object movement and transitions.
- Do not estimate timing from sentence character counts. Use actual audio alignment.
- Keep a silent preview mode using the same beat timeline so visual editing can continue without narration.

## Render and review loop

1. Edit the beat manifest and visual components.
2. Run TypeScript and beat-manifest validation.
3. Render a low-resolution review preview first.
4. Inspect representative frames and the complete motion, checking text safe zones, collisions, pacing, continuity and readability.
5. Revise before rendering the final 1080x1920 MP4.
6. Upload the final render and a review preview/contact sheet as workflow artifacts.

## Quality gate

A render is not approved merely because it compiles. It must pass:
- No clipped or colliding text.
- No text crossing artwork accidentally.
- No long static presentation-like layouts.
- A meaningful visual change during every sentence beat.
- Text appears only when useful and remains readable on a phone.
- Scene transitions feel continuous rather than like six unrelated slides.
- Medical claims are accurate, appropriately qualified and supported by the source script.

## Current status

The sentence-led Panadol beat blueprint has been added. The existing six-scene Remotion composition is still the old implementation; the next engineering step is to refactor the renderer to consume the beat manifest and replace the repeated slide template with shot-based animated compositions. Narration remains out of scope until the silent visual edit is approved.
