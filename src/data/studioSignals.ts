export type StudioSignalState =
  | "PLAYABLE"
  | "TESTED"
  | "INTEGRATED"
  | "WITNESSED_OPERATIONALLY"
  | "CAPTURE_REQUIRED";

export interface StudioSignal {
  id: string;
  project: string;
  date: string;
  state: StudioSignalState;
  title: string;
  summary: string;
  sourceLabel: string;
  sourceUrl?: string;
  proofCeiling: string;
  action?: {
    label: string;
    kind: "section" | "external";
    target: string;
  };
}

export const STUDIO_SIGNALS: StudioSignal[] = [
  {
    id: "savage-crown-dec26-everything-has-its-place",
    project: "Savage Crown",
    date: "2026-12-26",
    state: "INTEGRATED",
    title: "Everything has its place, and an offer is what it shows",
    summary:
      "Savage Crown reached v0.2.298 on Dec 26. Cody's own playtests named the problem plain: too many objects on the map were the wrong scale or scattered like nobody meant them. So the work turned to maturity of what already exists \u2014 placement with logic and organization, everything on the land with its own size and its own reason to stand there. The same stretch: potential and mastery governing what a body can hold, 48 living weapons, a world that knows you, gifts that are still there tomorrow, and a body that keeps its own time. Still a hungry soul in a grafted body, still one graft crossing death into a new parallel reality. Coming along great, by Cody's verdict \u2014 and still needing refinement. Both things, same as ever.",
    sourceLabel: "Private owner commits 3c9d0ba, 9ac07b9, c8fc173; BuildStamp v0.2.298 (2026-12-26)",
    proofCeiling:
      "Owner-repo integration evidence at v0.2.298; placement/scale maturity is work in progress judged by Cody's playtests, not a solved claim. Exact-current device footage and Cody's visual acceptance remain open; no public demo or release date is established.",
    action: {
      label: "View Savage Crown",
      kind: "section",
      target: "project-card-savage-crown",
    },
  },
  {
    id: "savage-crown-dec22-reflection",
    project: "Savage Crown",
    date: "2026-12-22",
    state: "INTEGRATED",
    title: "The reflection was stale, so here is the actual week",
    summary:
      "Savage Crown moved a lot while this site was still quoting Dec 17. By Dec 21 it was at v0.2.284 \u2014 ricochet vaults, hazard/primer reactions, a wound compass, wider creature/technique/world variety, early-game gains re-sequenced so they are earned instead of dumped, and save v33 banking residue while a paid offer waits. Dec 22 kept tightening: counter-evolution reads your real build, independent save pins caught real seams, and performance work landed with exactness pinned. Still made at home, still janky in places, still starting to feel awesome. No new footage is being passed off here; exact-current device capture is still owed.",
    sourceLabel: "Private owner commits b4b6bb3, 45e30fd, 17f54ad, f61d1cd, 8bf81bf, 5ba3775, 49e1758; CURRENT_TASK v0.2.284 receipt",
    proofCeiling:
      "Owner-repo integration and test/APK evidence from the v0.2.284 receipt (native, JNI, JVM and 4-ABI build checks). Cody's device play and visual acceptance remain the gate; no public demo, release date, or performance-on-your-phone claim is established.",
    action: {
      label: "View Savage Crown",
      kind: "section",
      target: "project-card-savage-crown",
    },
  },
  {
    id: "bone-league-seeded-map",
    project: "Bone League: Black Bracket",
    date: "2026-12-21",
    state: "TESTED",
    title: "Same seed, same circle",
    summary:
      "Bone League got seeded circle-map generation through its RNG owner on Dec 21, with a replay suite wired into npm test. Supporting proof, not a new lead \u2014 but the work is real and the map can be checked instead of trusted.",
    sourceLabel: "Private owner commit e50d604",
    proofCeiling:
      "Owner-repo test evidence. The public demo capture on this site is still the Dec 18 browser session, including its Q1 stall disclosure; no claim that the live demo already contains the Dec 21 map work.",
    action: {
      label: "View Bone League",
      kind: "section",
      target: "project-card-bone-league",
    },
  },
  {
    id: "monkeys-ear-sample-deck-recall",
    project: "Monkey's Ear",
    date: "2026-12-19",
    state: "TESTED",
    title: "The sample deck learned to remember itself",
    summary:
      "Monkey's Ear gained a sample/capture deck in December: eight mono slots with 32-slice chop maps, live capture commit, and a complete recall surface — deck behavior and chop maps survive preset and VST3 state save/reopen through fresh-object probes, and a Dec 19 fix unshadowed the deck parameters behind a single parameter owner. Voice/Vocal remains the validation candidate; the deck is a tested engine surface, not a release.",
    sourceLabel: "Monkey's Ear owner commits 9d8158b, 70eed46, 7cbc110; Wave 4 receipt PASS",
    sourceUrl:
      "https://github.com/ultramonkey23/monkeys-ear/blob/master/receipts/receipt_20261205_wave4_sample_deck_params.md",
    proofCeiling:
      "Owner receipt and probe evidence on development hosts (14/14 test battery at the Wave 4 head). Windows VST3 host probes, REAPER save/reopen listening, and stable distribution remain open; no commercial release or audio-quality claim is established.",
    action: {
      label: "Read the audio boundary",
      kind: "section",
      target: "studio-sound",
    },
  },
  {
    id: "what-we-fed-quig-hears",
    project: "WHAT WE FED",
    date: "2026-12-19",
    state: "INTEGRATED",
    title: "Quig now hears the bond decisions",
    summary:
      "In WHAT WE FED, capture offers and creature level-ups were orphan signals since the June signal map; on Dec 19 they were wired into Quig's narrative system, so the guide marks bond decision points without stopping play. The same pass made profile saves atomic — a torn save is refused instead of trusted.",
    sourceLabel: "Private owner commits 799390a, d8575e6",
    proofCeiling:
      "Owner-repo integration evidence. Showcase capture is still required and no public build, release date, or player-comprehension claim is established.",
    action: {
      label: "View WHAT WE FED",
      kind: "section",
      target: "project-card-what-we-fed",
    },
  },
  {
    id: "savage-crown-buildcraft-pillar",
    project: "Savage Crown",
    date: "2026-12-18",
    state: "INTEGRATED",
    title: "Buildcraft is a pillar, not a pause between fights",
    summary:
      "Savage Crown's public record now states its real composition: roughly 45% combat, 30% buildcraft-experimentation, 25% story-adventure. Daily versioned builds reached v0.2.233 on Dec 17, and Deep Roots grafts connected ordered weapon expression to impact, credit, and preview on Dec 18.",
    sourceLabel: "Private owner commits 5c9d7b8, 220aff3",
    proofCeiling:
      "Composition percentages are design goals from the owner README, not shipped-content measurement. Combat feel is the creator's verdict; onboarding remains the named weakness. Exact-current device proof is still open.",
    action: {
      label: "View Savage Crown",
      kind: "section",
      target: "project-card-savage-crown",
    },
  },
  {
    id: "ghengis-mon-armies-learn",
    project: "GHENGIS MON",
    date: "2026-12-18",
    state: "TESTED",
    title: "The rival host learned to read your rescue",
    summary:
      "Ghengis Mon's autonomous armies gained counter-adaptation (DIVE READ), adaptive BattleRhythm war-cadence music, Transfigurative Devour Grade Ascension, the War Standard Command Loom, and army-level Kuramoto phase coupling since late November.",
    sourceLabel: "Private owner commits 1f55ebc, a043506, aa15c5b, ae2204a, 0a7239e",
    proofCeiling:
      "Test and headless evidence from the owner repo. Still in development at VERSION 0.1.0; no public build, release date, or final-art claim is established.",
    action: {
      label: "View Ghengis Mon",
      kind: "section",
      target: "project-card-ghengis-mon",
    },
  },
  {
    id: "box-arena-vault",
    project: "Box o' Battles",
    date: "2026-12-18",
    state: "INTEGRATED",
    title: "The Box started keeping its own history",
    summary:
      "Saved native battle runs connect to an Arena Vault and Theatre playback; battle-index comparison feeds historical browsing; suppression and recovery are no longer confused with terminal outcomes. The public Studios matrix is still pinned and has not absorbed these owner surfaces yet.",
    sourceLabel: "Private owner commits 1d2414f, 877b599, f3eaf85",
    proofCeiling:
      "Owner-repo integration evidence. Public matrix unchanged; win outlook remains a model estimate labeled NOT CANON, uncalibrated and not independently adjudicated.",
    action: {
      label: "Open the Box",
      kind: "section",
      target: "box-o-battles",
    },
  },
  {
    id: "monkeys-ear-vocal-release-candidate",
    project: "Monkey's Ear",
    date: "2026-09-16",
    state: "TESTED",
    title: "Vocal is the first Monkey's Ear module approaching release",
    summary:
      "Monkey's Ear is a connected ecosystem of VST3 effects and instruments: each module must work usefully on its own and can become richer when compatible Monkey's Ear peers are present. Vocal is the current near-term release candidate. The Synth and the remaining suite modules are still under development and are not being presented as sale-ready. Current Windows validation preserves VST3 artifacts, and focused host probes show Vocal automation reaching its DSP controls.",
    sourceLabel: "Monkey's Ear Connected Module Standard",
    sourceUrl:
      "https://github.com/ultramonkey23/monkeys-ear/blob/main/docs/STANDALONE_MODULE_STANDARD.md",
    proofCeiling:
      "The connected-module architecture, Vocal module boundary, Windows artifact preservation, deterministic DSP checks, and focused host-side validation are real. The full Monkey's Ear suite is not release-ready, and the Synth and other modules remain farther from release. Vocal still needs its human REAPER/listening product gate, stranger-friendly packaging, broader compatibility evidence, support flow, pricing, and paying-user validation before a broad commercial claim is justified.",
    action: {
      label: "Explore Monkey's Ear",
      kind: "external",
      target: "https://github.com/ultramonkey23/monkeys-ear",
    },
  },
  {
    id: "savage-crown-generated-life-body-v2",
    project: "Savage Crown",
    date: "2026-09-14",
    state: "CAPTURE_REQUIRED",
    title: "Generated-Life Body V2 now travels through the real identity path",
    summary:
      "Savage Crown's current JUDGEMENT path now carries a bounded authored modular body family through the same causal identity route that survives placement, REBIRTH, and the first vessel. This replaces the Body V1 direction that failed device acceptance instead of marketing the failed visual as finished work.",
    sourceLabel: "Private owner commit e5126bf",
    proofCeiling:
      "Source integration and the current generated-life path are real. Exact-current APK/device capture, phone-scale body and passive-VFX inspection, GPU evidence, and Cody's visual/play-feel acceptance are still open, so this is a development signal—not a release claim.",
    action: {
      label: "View Savage Crown",
      kind: "section",
      target: "project-card-savage-crown",
    },
  },
  {
    id: "box-o-battles-math-spine-v0-1",
    project: "Box o' Battles",
    date: "2026-08-02",
    state: "TESTED",
    title: "The Arbiter no longer guesses",
    summary:
      "The legacy evidence-string stub now fails closed. The owner repository evaluates six-step permanent-defeat routes, collapses correlated routes, combines independent groups, separates reliability from route advantage, fingerprints replay inputs, and rejects manipulated outputs.",
    sourceLabel: "Private owner merge 02b9b84",
    proofCeiling:
      "Generic engine, replay, persistence, HTTP behavior, and remote CI are proven. BOB #003 has not been recomputed through this engine; franchise dogfood, sensitivity analysis, calibration, and independent validation remain open.",
    action: {
      label: "Open the Box",
      kind: "section",
      target: "box-o-battles",
    },
  },
  {
    id: "studios-visual-evidence-rank",
    project: "Ultramonkeydog Studios",
    date: "2026-08-02",
    state: "WITNESSED_OPERATIONALLY",
    title: "Visual evidence now outranks asset novelty",
    summary:
      "The site removed a weak utility-sigil showcase, added evidence-ranked media states, corrected stale Savage Crown claims, and passed the hosted deployment gate.",
    sourceLabel: "Studios merge e41e534",
    sourceUrl:
      "https://github.com/ultramonkey23/Ultramonkeydog-studios-/commit/e41e534fff4cde2e8de9804f3c11f19ec5ab666d",
    proofCeiling:
      "Code and hosted deployment are proven. Final human visual approval remains separate.",
  },
  {
    id: "savage-crown-live-visual-strain",
    project: "Savage Crown",
    date: "2026-08-02",
    state: "TESTED",
    title: "Player strain now reads live build stats",
    summary:
      "The player path derives VisualStrain from live elasticity, entropy, and discordance instead of pinning every run to one fixed strain.",
    sourceLabel: "Private owner commit 2f3801b",
    proofCeiling:
      "Host tests passed for the current path. Category-dispatched anatomy is a recognized owner-law contradiction under repair; same-version device capture and Cody's visual judgment are also still required.",
    action: {
      label: "View Savage Crown",
      kind: "section",
      target: "project-card-savage-crown",
    },
  },
  {
    id: "box-o-battles-owner-card",
    project: "Box o' Battles",
    date: "2026-08-02",
    state: "INTEGRATED",
    title: "BOB #003 remains an owner-held immutable card",
    summary:
      "Box o' Battles owns the validated BOB #003 packet; it stays vendored and guarded in Studios, and the front-door archive casefile now carries its contradiction disclosure where a reader actually looks. The packet predates the merged Math Spine core and is not presented as a fresh recomputation.",
    sourceLabel: "BOB #003 public card packet",
    proofCeiling:
      "Packet validation and Studios integration are proven. Generation by the current Math Spine, statistical calibration, and independent matchup validation are not.",
    action: {
      label: "Open the Box",
      kind: "section",
      target: "box-o-battles",
    },
  },
  {
    id: "box-o-battles-0003-generic-replay-drift",
    project: "Box o' Battles",
    date: "2026-08-29",
    state: "TESTED",
    title: "Replayed on the current engine, BOB #003 flips",
    summary:
      "The owner's dossier benchmark replays Vader vs Sauron through the current generic engine at 5000 trials. It returns Sauron at a coin-flip margin, where the card recorded Darth Vader at a narrow one. The winner reverses. The replay is a generic dossier run against a neutral 60m courtyard, not a regeneration of the authored card, and the owner labels it a candidate dual run rather than authority — but it is the closest thing to a recomputation that exists, and it disagrees.",
    sourceLabel: "Private owner merge 56b8c4d — make profile-sim-check",
    proofCeiling:
      "The replay is deterministic and reproducible. It does not overturn the card: a generic dossier replay and the authored Arbiter card are different computations, and neither is calibrated or independently adjudicated. Treat the card's winner as unsettled rather than confirmed.",
    action: {
      label: "Open the Box",
      kind: "section",
      target: "box-o-battles",
    },
  },
  {
    id: "what-we-fed-title-capture",
    project: "WHAT WE FED",
    date: "2026-08-02",
    state: "CAPTURE_REQUIRED",
    title: "The real title composition must be captured as a whole",
    summary:
      "The title is a live composition of the Ruins backdrop, lair silhouette, title rail, particles, mist, typography, and supporting sigil—not one isolated bitmap.",
    sourceLabel: "Current TitleScreen owner",
    sourceUrl:
      "https://github.com/ultramonkey23/what-we-fed/blob/master/scenes/ui/TitleScreen.gd",
    proofCeiling:
      "Repository ownership is known. A current full-scene capture has not yet been approved for public showcase.",
    action: {
      label: "View WHAT WE FED",
      kind: "section",
      target: "project-card-what-we-fed",
    },
  },
];
