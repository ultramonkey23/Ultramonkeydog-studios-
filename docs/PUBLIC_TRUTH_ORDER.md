# Public Truth Order

Status: active Studios presentation contract

## Why this exists

A polished consumer can accidentally outrun the system that owns the claim. That happened when the website presented a sophisticated Box o' Battles card while the Box repository still contained a placeholder evaluator that selected combatant A whenever any evidence string existed.

The correction is not to make the public layer less ambitious. It is to inspect and advance the owner first, then present exactly what the owner has actually produced.

## Required inspection order

Before adding or promoting a public capability claim:

1. inspect repository truth and current main;
2. inspect the owner code that creates the output;
3. inspect schemas, constants, and persistence/replay ownership;
4. inspect tests and runtime or deployment proof;
5. inspect the consumer and its transformation of the owner output;
6. state contradictions, missing evidence, and proof ceiling;
7. only then improve presentation.

## Owner-before-consumer laws

- A consumer must not imply that it calculated an owner-held result.
- A historical or imported packet must state whether the current engine recomputed it.
- A polished card is not proof of a working evaluator.
- Green consumer CI is not owner-engine proof.
- Owner implementation, integration, tests, witnessed operation, calibration, and independent validation remain distinct states.
- Private owner repositories may be cited by short merge identity without publishing inaccessible URLs.
- When owner and consumer truth conflict, narrow the public claim immediately; do not preserve the stronger marketing story.

## Box o' Battles application

Current state after owner merge `02b9b842`:

- the generic deterministic Math Spine is implemented and remotely tested;
- the old unstructured winner stub fails closed;
- providers cannot set winner, margin, reliability, route share, or replay identity;
- correlation control, persistence, HTTP behavior, replay, and manipulation rejection are tested;
- BOB #003 remains a validated immutable packet that predates this merge;
- BOB #003 has not yet been recomputed through the new engine — and cannot be regenerated
  from the owner repository, which holds no BOB-0003 request input, only a generic dossier
  replay;
- calibration and independent validation remain open.

Resolved since, at owner merge `56b8c4d`:

- the Knull vs. base Batman Who Laughs dogfood and its adversarial sensitivity cases are
  merged and under test;
- the owner's full proof gate (`make all`) passes for the first time — 187 tests, with the
  legacy corpus damage held by a fingerprint baseline rather than left red.

The BOB #003 card component was retired on 2026-08-29. The site had grown two
stacked Box widgets — the operable arena and the frozen card — showing the same
kinds of thing, which is a duplicate rather than depth. The card packet remains
vendored and guarded in this repository; nothing renders it.

The disclosure below did not retire with it. The arena carries every pairing
that also has a reviewed verdict and states plainly when the compiled candidate
contradicts it. Since 2026-12-26 the front-door archive casefile itself also
carries the BOB #003 contradiction disclosure and the borrowed-fighter
boundary, rendered from the `BOX_FRONT_DOOR` data owner in `src/data.ts` and
guarded by `scripts/public-truth-order-check.mjs` — the casefile is where a
reader looks first, so disclosure only inside the arena was not enough. Box
keeps its front-door prominence; Savage Crown leads the studio, Box is the
argument pit, and neither claim is inflated to hold that place.

Open contradiction, disclosed on the card rather than resolved:

- the owner's dossier benchmark replays Vader vs Sauron through the current generic engine
  at 5000 trials and returns **Sauron at a coin-flip margin**. The card records **Darth Vader
  at a narrow margin**. The winner reverses.
- These are different computations — a generic dossier replay against a neutral courtyard is
  not a regeneration of the authored Arbiter card, and the owner labels the replay a candidate
  dual run, not authority. Neither is calibrated.
- Under the owner-before-consumer laws below, the public claim is narrowed rather than
  preserved. Selecting Vader vs Sauron in the arena shows the current engine's Sauron beside
  a "contradicts the reviewed verdict" panel naming BOB-0003's Darth Vader ruling. Neither is
  promoted over the other, and neither is calibrated.

Resolved at owner matrix v0.2 (2026-10-08):

- every arena result now leads with the Math Spine's `win_outlook` — who wins and
  how likely — exported by the owner and rendered read-only here;
- the outlook is labeled `WIN PROBABILITY — MODEL ESTIMATE, NOT CANON`: a
  Bradley-Terry-style estimate over evidence-graded route scores, never canon
  truth or calibrated odds;
- the older rule "compiled candidates are not win probabilities" is narrowed, not
  dropped: they carry the owner's model estimate and nothing stronger. Route share
  and evidence confidence remain separate measurements and are not win
  probabilities;
- the Vader vs Sauron disclosure above is unchanged in shape: the current engine's
  candidate (Sauron, a ~52/48 model estimate) still contradicts BOB #003's
  reviewed Darth Vader ruling, neither is calibrated, and neither is promoted.

## Presentation gate

A Studios signal or project card passes this contract only when a reader can tell:

- who owns the capability;
- what artifact or behavior was tested;
- whether the displayed packet was generated by the current owner implementation;
- what remains unproven;
- whether the public site is presenting, transforming, or calculating.
