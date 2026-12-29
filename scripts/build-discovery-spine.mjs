/**
 * Public Discovery Spine.
 *
 * The front door at "/" is a single React page. Search engines, social cards,
 * link previews and anyone who wants to send someone to ONE project all need a
 * durable URL that contains real text. This script emits those URLs as static
 * HTML after the Vite build, straight from src/data.ts.
 *
 * src/data.ts stays the only owner of public project claims. This script
 * presents that data; it never invents a claim, a status, or a proof state.
 *
 * Output:
 *   dist/play/index.html      playable-right-now hub
 *   dist/press/index.html     shareable studio facts, approved copy and contact
 *   dist/dispatches/<slug>/index.html   durable studio editorials
 *   dist/<project-id>/index.html   one durable page per property
 *   dist/sitemap.xml
 */

import { build } from "esbuild";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");
const ORIGIN = "https://ultramonkeydog-studios.vercel.app";
const OG_IMAGE = `${ORIGIN}/assets/studio-share-v3.png`;
const CONTACT = "haringcody@gmail.com";
let TESTER_FUNNEL = null; // set from src/data.ts in main(); single claim owner
let BOX_FRONT_DOOR = null; // same owner pattern for Box claims
const testerMailto = () => `mailto:${CONTACT}?subject=${encodeURIComponent(TESTER_FUNNEL.subject)}&body=${encodeURIComponent(TESTER_FUNNEL.mailtoBody)}`;
const testerBlock = () => `<h2>${esc(TESTER_FUNNEL.headline)}</h2><p>${esc(TESTER_FUNNEL.ask)}</p><ul>${TESTER_FUNNEL.commitments.map((item) => `<li>${esc(item)}</li>`).join("")}</ul><p><a class="cta" href="${esc(testerMailto())}">Raise a hand for January ↗</a><a class="cta cta--ghost" href="/follow">Follow by RSS</a></p><p class="contact-boundary">${esc(TESTER_FUNNEL.boundary)}</p><p class="limit">${esc(TESTER_FUNNEL.footageNote)}</p><p class="limit">${esc(TESTER_FUNNEL.aggregateNote)}</p><p class="limit">${esc(TESTER_FUNNEL.freshnessNote)}</p>`;
const ITCH = "https://monkeydog23.itch.io/";
const GITHUB_PROFILE = "https://github.com/ultramonkey23";
const SITE_VERIFICATION =
  process.env.VITE_GOOGLE_SITE_VERIFICATION ||
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
  "";

/** Load src/data.ts without duplicating it: bundle to a temp ESM file and import. */
async function loadProjectData() {
  const outfile = path.join(
    fs.mkdtempSync(path.join(os.tmpdir(), "umd-spine-")),
    "data.mjs",
  );
  await build({
    entryPoints: [path.join(ROOT, "src", "data.ts")],
    outfile,
    bundle: true,
    format: "esm",
    platform: "node",
    logLevel: "silent",
  });
  return import(pathToFileURL(outfile).href);
}

const ACCENTS = {
  "neon-green": "#8fe36b",
  "electric-blue": "#5cc8ff",
  violet: "#b489ff",
  "warm-amber": "#f2b74c",
  crimson: "#ff5d5d",
};

/**
 * What a visitor can actually do, derived from the data rather than asserted.
 * This is the hierarchy the flat front door does not express.
 */
function actionTier(project) {
  // Active work matters more than old public demos. Preserve archival truth
  // without turning a two-day Lab proof into the studio's acquisition product.
  if (project.id === "muttpit") {
    return { rank: 9, label: "PLAYABLE LAB PROOF — ARCHIVED", priority: "0.3" };
  }
  if (project.id === "bone-league") {
    return { rank: 8, label: "EARLIER PLAYABLE PROJECT", priority: "0.3" };
  }
  if (project.id === "savage-crown") {
    return { rank: 0, label: "MAIN GAME RIGHT NOW — IN DEVELOPMENT", priority: "0.9" };
  }
  if (project.id === "ghengis-mon") {
    return { rank: 2, label: "CREATURE WARFARE — IN DEVELOPMENT", priority: "0.7" };
  }
  if (["what-we-fed", "fretfang", "borrowed-weight"].includes(project.id)) {
    return { rank: 1, label: "ACTIVE GAME — IN DEVELOPMENT", priority: "0.8" };
  }
  if (project.id === "voidwalking") {
    return { rank: 1, label: "ORIGINAL MUSIC — FILM FINISHED", priority: "0.8" };
  }
  if (project.demoUrl) {
    return { rank: 4, label: "PLAYABLE PORTFOLIO", priority: "0.6" };
  }
  if (project.publicVisual.mediaState === "PRECOMPUTED_MATRIX") {
    return { rank: 4, label: "INTERACTIVE MATCHUP MATRIX", priority: "0.6" };
  }
  return { rank: 5, label: "IN DEVELOPMENT", priority: "0.5" };
}

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const STYLE = `
:root{color-scheme:dark;--bone:#e9e3d6;--ink:#060608;--dim:#9b93a6;--edge:#241f2e}
*{box-sizing:border-box}
body{margin:0;background:var(--ink);color:var(--bone);
  font:16px/1.6 ui-sans-serif,system-ui,"Segoe UI",Helvetica,Arial,sans-serif}
a{color:var(--accent)}
.wrap{max-width:820px;margin:0 auto;padding:28px 20px 72px}
.crumb{font:600 12px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.14em;
  text-transform:uppercase;color:var(--dim)}
.crumb a{color:var(--dim);text-decoration:none;border-bottom:1px solid var(--edge)}
.crumb a:hover{color:var(--bone)}
.tier{display:inline-block;margin:26px 0 10px;padding:5px 11px;border:1px solid var(--accent);
  border-radius:2px;color:var(--accent);
  font:700 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.16em}
h1{margin:.1em 0 .12em;font-size:clamp(2rem,7vw,3.1rem);line-height:1.02;letter-spacing:-.02em}
.tone{margin:0 0 20px;color:var(--accent);font-size:1.05rem}
.lede{font-size:1.12rem;color:#cfc8bd}
h2{margin:44px 0 12px;font-size:.79rem;letter-spacing:.2em;text-transform:uppercase;color:var(--dim);
  font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
ul{margin:0;padding-left:1.15em}
li{margin:.42em 0}
.tags{display:flex;flex-wrap:wrap;gap:7px;padding:0;list-style:none;margin:14px 0 0}
.tags li{margin:0;padding:4px 9px;border:1px solid var(--edge);border-radius:2px;
  font-size:.76rem;color:var(--dim)}
.cta{display:inline-block;margin:6px 10px 6px 0;padding:13px 22px;border-radius:3px;
  background:var(--accent);color:var(--ink);font-weight:800;text-decoration:none;letter-spacing:.02em}
.cta--ghost{background:transparent;color:var(--bone);border:1px solid var(--edge);font-weight:600}
.card{border:1px solid var(--edge);border-left:2px solid var(--accent);border-radius:3px;
  padding:15px 17px;margin:11px 0;background:#0b0a10}
.card h3{margin:0 0 6px;font-size:1rem}
.state{font:700 10px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.13em;
  color:var(--accent);display:block;margin-bottom:7px}
.limit{margin:9px 0 0;padding-left:11px;border-left:1px solid var(--edge);color:var(--dim);font-size:1rem}
.next{display:flex;flex-wrap:wrap;gap:9px;padding:0;list-style:none;margin:14px 0 0}
.next li{margin:0}
.next a{display:inline-block;padding:8px 13px;border:1px solid var(--edge);border-radius:2px;
  color:var(--bone);text-decoration:none;font-size:1rem}
.wrap{overflow-wrap:break-word}
a:focus-visible{outline:3px solid var(--accent);outline-offset:4px}
.captures{margin:16px 0 0}
.captures figure{margin:0 0 22px}
.captures img{display:block;width:100%;height:auto;border:1px solid var(--edge);border-radius:3px}
.captures a{display:block;border-radius:3px}
.captures a:hover img{border-color:var(--accent)}
.captures a:focus-visible{outline:3px solid var(--accent);outline-offset:5px}
.captures .capture-hint{color:var(--accent);white-space:nowrap}
.captures figcaption{margin-top:8px;font:600 11px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;
  letter-spacing:.11em;text-transform:uppercase;color:var(--dim)}
.cta,.next a{min-height:44px}
@media(max-width:480px){.wrap{padding:20px 16px 48px}.cta{display:block;margin-right:0;text-align:center}h1{font-size:clamp(1.8rem,8vw,2.3rem)}}
.next a:hover{border-color:var(--accent);color:var(--accent)}
footer{margin-top:56px;padding-top:20px;border-top:1px solid var(--edge);color:var(--dim);font-size:.86rem}
`.trim();

function page({
  slug,
  title,
  description,
  accent,
  body,
  crumbHref = "/play",
  crumbLabel = "Play",
  pageClass = "",
  stylesheet = "",
  ogImage = OG_IMAGE,
  ogImageAlt = "Ultramonkeydog Studios: We make weird things that bite back. AI-assisted studio illustration, not gameplay.",
  ogImageWidth = 1200,
  ogImageHeight = 630,
  jsonLd = "",
}) {
  const url = `${ORIGIN}/${slug}`;
  // Dispatch pages are dated articles: give them Article structured data so
  // search engines can render headline, date and author as rich results.
  const dispatchDate = slug.startsWith("dispatches/")
    ? DISPATCHES.find(([dispatchSlug]) => `dispatches/${dispatchSlug}` === slug)?.[2]
    : undefined;
  const structuredData =
    jsonLd ||
    (dispatchDate
      ? JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: title,
          description,
          url,
          datePublished: dispatchDate,
          dateModified: dispatchDate,
          author: { "@type": "Person", name: "Cody Haring" },
          publisher: {
            "@type": "Organization",
            name: "Ultramonkeydog Studios",
            url: `${ORIGIN}/`,
          },
          mainEntityOfPage: url,
        })
      : "");
  // Every route carries its breadcrumb trail as structured data so search
  // engines can render the site hierarchy under the result.
  const crumbItems = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Ultramonkeydog Studios",
      item: `${ORIGIN}/`,
    },
  ];
  if (slug !== "404" && crumbHref && crumbHref !== "/") {
    crumbItems.push({
      "@type": "ListItem",
      position: crumbItems.length + 1,
      name: crumbLabel,
      item: crumbHref.startsWith("/") ? `${ORIGIN}${crumbHref}` : crumbHref,
    });
  }
  if (slug !== "404") {
    crumbItems.push({
      "@type": "ListItem",
      position: crumbItems.length + 1,
      name: title,
      item: url,
    });
  }
  const breadcrumbLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbItems,
  });
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="author" content="Cody Haring">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
${SITE_VERIFICATION ? `<meta name="google-site-verification" content="${esc(SITE_VERIFICATION)}">` : ""}
<link rel="canonical" href="${url}">
<link rel="alternate" type="application/rss+xml" title="Ultramonkeydog Studios Dispatches" href="/feed.xml">
<link rel="icon" href="/assets/studio-mark.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="preload" href="/assets/fonts/barlow-condensed-latin-900-normal.woff2" as="font" type="font/woff2" crossorigin>
<meta property="og:type" content="website">
<meta property="og:site_name" content="Ultramonkeydog Studios">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${esc(ogImage)}">
<meta property="og:image:width" content="${esc(ogImageWidth)}">
<meta property="og:image:height" content="${esc(ogImageHeight)}">
<meta property="og:image:alt" content="${esc(ogImageAlt)}">
<meta name="twitter:image:alt" content="${esc(ogImageAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${esc(ogImage)}">
<meta name="theme-color" content="#060608">
${structuredData ? `<script type="application/ld+json">${structuredData}</script>` : ""}
<script type="application/ld+json">${breadcrumbLd}</script>
<script defer src="/_vercel/insights/script.js"></script>
${stylesheet ? `<link rel="stylesheet" href="${esc(stylesheet)}">` : ""}
<style>:root{--accent:${accent}}
${STYLE}</style>
</head>
<body class="${esc(pageClass)}">
<div class="wrap">
<p class="crumb"><a href="/">Ultramonkeydog Studios</a> &nbsp;/&nbsp; <a href="${esc(crumbHref)}">${esc(crumbLabel)}</a></p>
${body}
<footer>
<p>Ultramonkeydog Studios — creator-owned, directed by Cody Haring.
Every state label on this page is copied from the studio's project record, including the parts that are not finished.</p>
<p><a href="/">Back to the front door</a> &middot; <a href="/follow">Follow by RSS</a> &middot; <a href="/press">Press &amp; collaboration</a> &middot; <a href="mailto:${CONTACT}">${CONTACT}</a></p>
</footer>
</div>
</body>
</html>
`;
}

function receiptsDispatch(projects) {
  const muttpit = projects.find((project) => project.id === "muttpit");
  if (!muttpit?.demoUrl) throw new Error("MUTTPIT public play URL is required for the receipts dispatch");
  const capture = muttpit.publicVisual.evidence?.find((item) => item.id === "muttpit-bout");
  if (!capture?.src) throw new Error("MUTTPIT runtime bout capture is required for the receipts dispatch");
  const captureUrl = `${ORIGIN}${capture.src}`;
  const body = [
    `<article class="dispatch">`,
    `<header class="dispatch-hero"><div><p class="dispatch-kicker">STUDIO DISPATCH 02 / OCTOBER 8, 2026</p><h1><span>A fight</span><span>should keep</span><em>its receipts.</em></h1><p class="dispatch-deck">Why MUTTPIT makes the outcome inspectable—and why that matters more than pretending the machine is magic.</p><a class="dispatch-cta" href="${esc(muttpit.demoUrl)}">Enter the Pit ↗</a><p class="dispatch-boundary">Free browser build. No account. No install. Keyboard or touch.</p></div><figure><img src="${esc(capture.src)}" width="${esc(capture.width ?? 1280)}" height="${esc(capture.height ?? 757)}" alt="${esc(capture.alt)}"><figcaption>REAL RUNTIME CAPTURE / SHIPPED BROWSER BUILD</figcaption></figure></header>`,
    `<section class="dispatch-body"><p class="dispatch-lead">Most auto-battlers ask you to trust the result. MUTTPIT lets the result show its work.</p><p>You draft four scarred, junk-armored mongrels. You decide each dog’s bite order. Then you mail that exact kennel into the Pit. The fight resolves from the two builds and a seed: same kennels, same seed, same event log, same replay hash.</p><p>That does not make the dogs predictable. Temperament, strain, stats, scars and the order of their moves still collide. It makes the consequence legible. When your kennel gets broken, you can inspect why, change the build and send it back meaner.</p><blockquote>Randomness can create a story. Hidden causality only creates an excuse.</blockquote><p>The idea comes from the same obsession running through Ultramonkeydog Studios: growth should change identity and action, and feedback should reveal cause, state, timing and consequence. In MUTTPIT, the receipts are part of the fantasy. The Pit is brutal. The verdict is not a shrug.</p></section>`,
    `<section class="dispatch-mechanism"><p class="dispatch-kicker">THE LOOP</p><ol><li><span>01</span><strong>Draft a kennel.</strong><p>Four dogs. Six strains. Different stats, temperaments and grudges.</p></li><li><span>02</span><strong>Write the bite order.</strong><p>The sequence of attacks is part of the build, not decoration.</p></li><li><span>03</span><strong>Mail it to a rival.</strong><p>Share a Kennel Code. No synchronous lobby or live-service account.</p></li><li><span>04</span><strong>Audit the verdict.</strong><p>The event log and Verdict Packet make the outcome replayable and tamper-evident.</p></li></ol></section>`,
    `<section class="dispatch-body"><h2>Made by one outsider, with a lot of strange machinery</h2><p>I’m Cody Haring, a self-taught autistic creator. I use AI as a bridge across code, art and production, then direct, test, reject and reshape the result until it belongs to this studio. MUTTPIT’s dog art is AI-assisted and art-directed; its game rules, interface, writing and final decisions are human-directed.</p><p>This is a small game, not the studio’s flagship and not a promise that everything else is ready. It is real work you can play today—and a clean sample of what Ultramonkeydog values: creatures as mechanics, systems with consequences, and enough honesty to show where the machine ends and the human judgment begins.</p><p class="dispatch-boundary">Public proof: the browser build and captures linked here were live when this dispatch was published. Audience demand, long-term balance and commercial readiness are not established.</p></section>`,
    `<section class="dispatch-end"><p class="dispatch-kicker">THE PIT IS OPEN</p><h2>Build four dogs.<br>Send back a verdict.</h2><p><a class="dispatch-cta" href="${esc(muttpit.demoUrl)}">Play MUTTPIT now ↗</a><a class="dispatch-link" href="/muttpit">Read the game record</a></p></section>`,
    `</article>`,
  ];
  return page({
    slug: "dispatches/the-pit-keeps-receipts",
    title: "A Fight Should Keep Its Receipts — Ultramonkeydog Studios",
    description: "Inside MUTTPIT’s deterministic mailed-in fights: draft four mongrels, write their bite order, and inspect the verdict instead of trusting a black box.",
    accent: "#efad47",
    body: body.join("\n"),
    crumbHref: "/muttpit",
    crumbLabel: "MUTTPIT",
    pageClass: "dispatch-page",
    stylesheet: "/assets/studio-dispatch-v1.css",
    ogImage: captureUrl,
    ogImageAlt: capture.alt,
    ogImageWidth: capture.width ?? 1280,
    ogImageHeight: capture.height ?? 757,
  });
}

function privateEngineDispatch() {
  const body = [
    `<article class="engine-dispatch">`,
    `<header class="engine-hero"><div><p class="engine-kicker">STUDIO DISPATCH 03 / OCTOBER 10, 2026</p><h1>The machine stays <em>private.</em><br>The work has to survive <strong>in public.</strong></h1><p class="engine-deck">Ultramonkeydog Studios is one human director using AI as a bridge across disciplines—not a secret team, an effortless content factory, or a machine replacing judgment.</p><p><a class="engine-cta" href="/press">Open the public studio record ↗</a></p></div><figure><img src="/assets/studio-transformation-cover-v2.webp" width="1024" height="1536" alt="Studio illustration of a small vulnerable creature transforming into a large bone-armored predator"><figcaption>AI-ASSISTED STUDIO ILLUSTRATION / NOT GAMEPLAY</figcaption></figure></header>`,
    `<section class="engine-body"><p class="engine-lead">The private system can help Cody move faster. It cannot make the work worth caring about.</p><p>I’m Cody Haring: a self-taught autistic creator building games, audio tools and unusual software. I use a private creation engine to coordinate research, criticism and execution across disciplines I could not staff in the traditional way.</p><p>That engine is leverage, not authorship. I originate the concepts, design the systems, set the constraints, reject the wrong answers, integrate the pieces and decide what earns release. When the machinery produces generic work, the answer is not to market it harder. The answer is to cut it, correct it or make it stranger.</p><blockquote>Private machinery earns nothing. Public work has to carry its own weight.</blockquote></section>`,
    `<section class="engine-ledger" aria-labelledby="ledger-title"><div><p class="engine-kicker">THE PUBLIC / PRIVATE LINE</p><h2 id="ledger-title">No magic curtain.<br><em>A hard boundary.</em></h2></div><dl><div><dt>PUBLIC</dt><dd>Playable artifacts, honest status, source when a project is ready, visible limitations and a direct way to respond.</dd></div><div><dt>PRIVATE</dt><dd>The studio’s internal creation system, working state, private research and unreleased project material.</dd></div><div><dt>HUMAN</dt><dd>Concept, taste, system design, criticism, integration, acceptance and the final decision to ship—or not.</dd></div></dl></section>`,
    `<section class="engine-body"><h2>Proof is the part a stranger can touch.</h2><p>The studio website and press record are public. MUTTPIT is a small playable sample, not the flagship. Prehensile is still experimental and not yet presented as a public product. The flagship worlds remain in development.</p><p>Those boundaries matter. A build passing on one machine is not broad compatibility. An accessibility intention is not an accessibility outcome. A strange internal architecture is not audience demand. Each claim has to stop where the evidence stops.</p><p class="engine-boundary">Current proof ceiling: public pages, one browser-playable portfolio sample, bounded development evidence described on the studio record. Audience demand, commercial readiness, broad compatibility and sustained autonomous operation are not established.</p></section>`,
    `<section class="engine-end"><p class="engine-kicker">ONE HUMAN DIRECTOR / WORK YOU CAN INSPECT</p><h2>Don’t trust the machine.<br><em>Judge what survived it.</em></h2><p><a class="engine-cta" href="/press">Meet Cody + inspect the record ↗</a><a class="engine-link" href="/#creation-tools">See the creation tools</a></p></section>`,
    `</article>`,
  ];
  return page({
    slug: "dispatches/the-machine-stays-private",
    title: "The Machine Stays Private. The Work Has to Survive in Public. — Ultramonkeydog Studios",
    description: "Cody Haring on building Ultramonkeydog Studios with a private AI-assisted creation engine, human direction, and public proof that stops where the evidence stops.",
    accent: "#c8ff3d",
    body: body.join("\n"),
    crumbHref: "/#cody",
    crumbLabel: "Cody Haring",
    pageClass: "engine-page",
    stylesheet: "/assets/studio-engine-dispatch-v1.css",
  });
}

const DISPATCHES = [
  ["everything-has-its-place", "Everything Has Its Place", "2026-12-26", "Savage Crown at v0.2.298: placement with logic, 48 living weapons, January tester ask, and footage still owed before any pretty claim."],
  ["still-at-home-still-moving", "Still at Home, Still Moving", "2026-12-22", "The site was quoting Dec 17 while Savage Crown kept moving. Here is what actually landed Dec 21-22, and what still needs real footage."],
  ["the-reflection-catches-up", "The Reflection Catches Up", "2026-12-18", "Studios is a mirror, not the workshop. The work moved since November 23; here is what the reflection shows now."],
  ["victory-should-open-the-market", "Victory Should Open the Market", "2026-10-30", "Why battle consequences should become the next decision instead of another results-screen gate."],
  ["a-monster-should-not-borrow-a-human-skeleton", "A Monster Should Not Borrow a Human Skeleton", "2026-10-28", "A creature-motion method: body plan, contact, consequence, then surface."],
  ["before-the-first-frame-there-was-a-song", "Before the First Frame, There Was a Song", "2026-10-26", "VOIDWALKING begins with Cody’s original master and lyrics—not a trailer brief looking for music."],
  ["the-first-second-has-teeth", "The First Second Has Teeth", "2026-10-24", "What the studio’s first reel taught us about earning attention before asking for it."],
  ["silhouette-before-surface-editor-copy", "Silhouette Before Surface: editor copy", "2026-10-22", "A complete, text-first reviewer package for editors considering the creature-design article."],
  ["keep-the-strange-in-your-feed", "Keep the strange in your feed.", "2026-10-20", "Follow the studio’s public dispatches by RSS: a direct address, short summaries, and no studio signup."],
  ["silhouette-before-surface", "Silhouette Before Surface: Four Tests for Creatures That Behave", "2026-10-18", "A practical peer-facing exercise: shadow, action, consequence, surface—and where measurement must stop."],
  ["pick-your-strange", "Pick your strange.", "2026-10-16", "A first visit to the studio: creature worlds, sound, tools, and the human behind them."],
  ["a-level-up-should-change-the-question", "A Level-Up Should Change the Question", "2026-10-14", "Growth, attachment, and the choices power makes harder."],
  ["a-monster-should-survive-as-a-shadow", "A Monster Should Survive as a Shadow", "2026-10-12", "Silhouette, action, consequence, then surface."],
  ["the-machine-stays-private", "The Machine Stays Private. The Work Has to Survive in Public.", "2026-10-10", "Human direction, private machinery, public work."],
  ["the-pit-keeps-receipts", "A Fight Should Keep Its Receipts", "2026-10-08", "The studio’s smaller browser-game sample and its inspectable outcomes."],
];


function dec26Dispatch() {
  return page({
    slug: "dispatches/everything-has-its-place",
    title: "Everything Has Its Place — Ultramonkeydog Studios",
    description: "Savage Crown reached v0.2.298 on Dec 26: map placement with logic and scale, potential and mastery, 48 living weapons, the January closed-test ask, and footage still owed.",
    accent: "#ff5d5d",
    crumbHref: "/dispatches",
    crumbLabel: "Dispatches",
    body: `<article>
<header><p class="tier">STUDIO DISPATCH / DECEMBER 26, 2026</p><h1>Everything has its place,<br>and an offer is what it shows.</h1><p class="lede">My own playtests said it plain: too many objects on the map were the wrong scale, or scattered like nobody meant them. So the work turned to maturity of what already exists.</p></header>
<section><p>By Dec 26 Savage Crown was at v0.2.298. Placement got logic and organization — everything on the land with its own size and its own reason to stand there. The same stretch: potential and mastery governing what a body can hold, 48 living weapons (grafts are living weapons that announce their verb and source creature, not body parts), a world that knows you, gifts still there tomorrow, a body that keeps its own time. Still a hungry soul in a grafted body. Die, and one graft crosses into a new parallel reality — not the whole body, nobody's kid. Coming along great, by my verdict, and still needing refinement. Both things, same as ever.</p><p><a class="cta cta--ghost" href="/savage-crown">Read the Savage Crown record</a></p></section>
<section>${testerBlock()}</section>
<section><p class="limit">Honest limits: exact-current device footage and my visual acceptance remain open. Captures exist in the bank; unaccepted or unlabeled footage does not get promoted to sell a test. Combat feels excellent and the jank is real. Onboarding is still the weakness — which is exactly what real testers are for.</p></section>
</article>`,
  });
}

function reflectionDispatch() {
  return page({
    slug: "dispatches/the-reflection-catches-up",
    title: "The Reflection Catches Up — Ultramonkeydog Studios",
    description: "Studios is a mirror, not the workshop. The work moved since November 23; here is what the reflection shows now — Savage Crown, Ghengis Mon, Box o' Battles, and BORROWED WEIGHT.",
    accent: "#ff5d5d",
    crumbHref: "/dispatches",
    crumbLabel: "Dispatches",
    body: `<article>
<header><p class="tier">STUDIO DISPATCH / DECEMBER 18, 2026</p><h1>The reflection<br>catches up.</h1><p class="lede">Studios is a mirror, not the workshop. The work moved; here is what the mirror shows now.</p></header>
<section><p>Ultramonkeydog Studios is a reflection. The games are built elsewhere — in private repos, on real devices, under test batteries — and this page catches up when the reflection is refreshed. It had not been refreshed since November 23. The work did not wait.</p></section>
<section><h2>Savage Crown states its real shape</h2><p>Roughly 45% combat, 30% buildcraft-experimentation, 25% story-adventure. Buildcraft is not a pause between fights; it is a pillar of play. Daily versioned builds reached v0.2.233, and Deep Roots grafts now connect ordered weapon expression to impact, credit, and preview. The combat already feels excellent by its creator's verdict. Onboarding is the honest weakness, and Quig's living-menu language is the work aimed at it.</p><p><a class="cta cta--ghost" href="/savage-crown">Read the Savage Crown record</a></p></section>
<section><h2>Ghengis Mon's armies learned</h2><p>A Support dives to body-block a finishing blow — and now the rival host reads the rescue, switches prey, or holds its pounce for the window's edge. BattleRhythm drives adaptive war-cadence music and army-level phase coupling. Devour ascends through grades. The war standard looms. Still in development, still VERSION 0.1.0, no release claim dressed up as one.</p><p><a class="cta cta--ghost" href="/ghengis-mon">Read the Ghengis Mon record</a></p></section>
<section><h2>The Box started keeping its own history</h2><p>Saved native runs in an Arena Vault, Theatre playback, historical browsing that preserves superseded outcomes instead of quietly rewriting them. The public matrix on this site is still pinned — the owner engine is ahead of the reflection, and the card now says so.</p><p><a class="cta cta--ghost" href="/box-o-battles">Read the Box record</a></p></section>
<section><h2>A new name joins the record</h2><p><strong>BORROWED WEIGHT.</strong> You never throw the first punch. Three kaiju, one rib-kiln, and every blow you parry becomes Momentum Debt you repay all at once. No public capture yet, no public release — the card claims the systems, not a screenshot.</p><p><a class="cta cta--ghost" href="/borrowed-weight">Read the Borrowed Weight record</a></p></section>
<section><p class="limit">Boundary: percentages are design goals. Test batteries are not player validation. Captures marked required are required. The mirror shows what the work can prove, and labels the rest.</p></section>
</article>`,
  });
}

function dec22Dispatch() {
  return page({
    slug: "dispatches/still-at-home-still-moving",
    title: "Still at Home, Still Moving — Ultramonkeydog Studios",
    description: "Savage Crown moved past the site's Dec 17 snapshot: v0.2.284 ricochet vaults, wider variety, save v33, and Dec 22 tightening, with footage still owed.",
    accent: "#ff5d5d",
    crumbHref: "/dispatches",
    crumbLabel: "Dispatches",
    body: `<article>
<header><p class="tier">STUDIO DISPATCH / DECEMBER 22, 2026</p><h1>Still at home.<br>Still moving.</h1><p class="lede">If you know the guitar and producer stuff, same house. Savage Crown is just the thing with its teeth in me right now, and it moved faster than this site did.</p></header>
<section><p>The reflection was quoting Dec 17. The game was not waiting around for it. By Dec 21 Savage Crown was at v0.2.284 \u2014 Ricochet Vaults, Crisp Telegraph, Wound Compass. Stone vaults your shots can bounce through. Hazards that answer when you prime something. A compass that tells you where the hurt came from instead of leaving you guessing.</p></section>
<section><h2>More real options, not the same few stacked louder</h2><p>Creature archetypes widened, molt forms multiplied, techniques went from 8 to 12 body verbs, and the world got dive temperaments and named places with actual ground under them. The early game got re-sequenced too: gains answer problems you have felt, one new thing at a time, instead of everything arriving in a dump. Earned, not handed. That part matters to me.</p><p><a class="cta cta--ghost" href="/savage-crown">Read the Savage Crown record</a></p></section>
<section><h2>Death still costs, it just does not erase</h2><p>Save v33 landed in the same stretch: a paid offer waits instead of evaporating, unspent residue banks, and the technique ledger has room. You are a soul in this game. What you absorb and graft becomes the body. Die and you wake in a new parallel reality with one graft from the life right before \u2014 not the whole body, and nobody's kid. The rest gets earned again.</p></section>
<section><h2>Today was tightening, not confetti</h2><p>Dec 22 was counter-evolution learning to read your actual build, independent save tests catching seams the first pass missed, card and world-page honesty fixes, and performance work with exactness pinned so faster does not quietly mean different. Bone League got seeded circle maps with a replay suite on Dec 21 too. Supporting proof, still real.</p></section>
<section><p class="limit">Honest limits: combat feels excellent and the jank is real. Onboarding is still the weakness. Exact-current device footage is still owed, so nothing here is dressed up as a trailer. Test batteries and build checks are evidence, not your phone and not my final visual call.</p></section>
</article>`,
  });
}

function marketFlowDispatch() {
  const response = `mailto:${CONTACT}?subject=${encodeURIComponent("[GHENGIS MON] Recruit or devour")}&body=${encodeURIComponent("The battle just ended. My first War Market instinct is: [recruit / devour]\n\nThe consequence I would want to see carried forward:\n\n")}`;
  return page({
    slug: "dispatches/victory-should-open-the-market",
    title: "Victory Should Open the Market — Ghengis Mon",
    description: "A Ghengis Mon design note about carrying battle rewards, creature deeds and world reaction directly into the next War Market decision.",
    accent: "#f2b74c",
    crumbHref: "/ghengis-mon",
    crumbLabel: "Ghengis Mon",
    pageClass: "war-flow",
    stylesheet: "/assets/studio-war-flow-v1.css",
    ogImage: `${ORIGIN}/assets/ghengis-mon/battle.webp`,
    ogImageAlt: "Real Ghengis Mon Godot runtime capture of autonomous creature armies fighting across a terraced battlefield.",
    ogImageWidth: 1280,
    ogImageHeight: 720,
    body: `<article>
<header class="war-hero"><p class="tier">GHENGIS MON DESIGN DISPATCH / OCTOBER 30, 2026</p><h1>Victory should open<br><em>the market.</em></h1><p class="lede">A battle is not finished when the last creature falls. It is finished when the damage, deeds and world reaction change what you do next.</p><a class="cta" href="#the-flow">Follow the consequence ↓</a></header>
<figure class="war-wide"><img src="/assets/ghengis-mon/battle.webp" width="1280" height="720" alt="Ghengis Mon runtime battle: autonomous creature armies clash on terraced lanes while damage numbers and combat events resolve"><figcaption>REAL GODOT RUNTIME CAPTURE / EARLIER DEVELOPMENT BUILD / NOT THE NEW MARKET DEBRIEF</figcaption></figure>
<section id="the-flow"><h2>The old rhythm wastes its own impact</h2><p>Win. Stop. Read a summary. Press Proceed. Open the place where the reward can finally matter.</p><p>That sequence is familiar, but familiarity is not the same as usefulness. In a creature-warfare roguelite, the battle has already produced the next question. Which fighter earned experience? Who became a Living Legend? What grudge or world reaction survived the clash? What can the brood afford now?</p><blockquote>If the consequence is real, it should arrive where the next decision lives.</blockquote></section>
<section class="war-chain" aria-label="Battle consequence flow"><span>BATTLE</span><b>→</b><span>DEEDS + REWARDS</span><b>→</b><span>WAR MARKET</span><b>→</b><span>RECRUIT OR DEVOUR</span></section>
<section><h2>No pause does not mean no information</h2><p>The answer is not to throw the receipt away. Ghengis Mon now carries ordinary battle results into a compact, dismissible War Market debrief. The purse is already committed. Individual creatures keep their witnessed deeds and earned experience. Living Legends, the causal battle story and world reaction remain visible beside the offers those consequences can change.</p><p>The distinction matters: the market reads completed facts. It does not mint rewards a second time. Trading remains live, and the debrief can leave without taking the market with it.</p><p>Exceptional crossings remain exceptional. A terminal failed run and Divine Judgment can still demand a deliberate choice. Ordinary victory and loss do not need to impersonate them.</p></section>
<figure class="war-wide"><img src="/assets/ghengis-mon/market.webp" width="1280" height="720" loading="lazy" alt="Earlier Ghengis Mon War Market runtime capture showing creature offers with recruit and devour choices"><figcaption>REAL GODOT RUNTIME CAPTURE / EARLIER WAR MARKET SURFACE / THE CURRENT DEBRIEF IS PROVEN SEPARATELY</figcaption></figure>
<section><h2>The next choice should remember the fight</h2><p>The War Market is not a neutral shop. Every creature card asks whether the brood needs another living body or the permanent value released by devouring it. Carrying the battle directly into that fork gives the decision context. A creature that saved the line, broke under pressure or changed the battle story should affect how the next offer feels.</p><p>This is the larger design rule: remove pauses that only repeat information, then make the surviving information more causal. Faster does not have to mean shallower.</p></section>
<section class="war-proof"><p class="tier">WHAT IS ACTUALLY PROVEN</p><h2>A rendered desktop route, not a release claim.</h2><p>The opening oath, War Camp, War Room, Market, battle, reward debrief and council have been exercised through a rendered Godot 4.7.2 desktop campaign route. Focused runtime checks also cover automatic Market arrival, visible purse and creature contribution, optional dismissal, world reaction, and uninterrupted trading.</p><p class="limit">The battle and Market images on this page are authentic earlier in-engine captures, not screenshots of the newly repaired debrief. This dispatch does not establish a public demo, final art, target-device performance, touch usability, player comprehension, accessibility outcomes, audience demand, release date or commercial readiness.</p></section>
<section class="war-choice"><p class="tier">THE NEXT INSTINCT</p><h2>Recruit the body.<br><em>Or devour the possibility.</em></h2><p>Inspect the current Ghengis Mon evidence, then answer one useful question: after a costly victory, which consequence would make you recruit—or make you devour?</p><p><a class="cta" href="/ghengis-mon?utm_source=war_market_dispatch&utm_medium=owned_web&utm_campaign=victory_opens_market">Enter the war record ↗</a><a class="cta cta--ghost" href="${esc(response)}">Answer: recruit or devour</a></p><p class="limit">The response opens your email app. No account, preorder, beta place or mailing-list enrollment. Do not send confidential material.</p></section>
</article>`,
  });
}

function bodyPlanDispatch() {
  const article = fs.readFileSync(path.join(ROOT, "docs/campaigns/monster-not-human-skeleton/article.md"), "utf8");
  const blocks = article.trim().split(/\n\s*\n/);
  const html = blocks.map((block) => {
    if (block.startsWith("# ")) return `<h1>${esc(block.slice(2))}</h1>`;
    if (block.startsWith("## ")) return `<h2>${esc(block.slice(3))}</h2>`;
    if (/^\d+\. \*\*/.test(block)) {
      const items = block.split("\n").map((line) => line.replace(/^\d+\. /, ""));
      return `<ol>${items.map((item) => `<li>${item.replace(/^\*\*(.+?)\*\*/, "<strong>$1</strong>")}</li>`).join("")}</ol>`;
    }
    return `<p>${esc(block.replace(/\n/g, " ")).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")}</p>`;
  }).join("\n");
  return page({
    slug: "dispatches/a-monster-should-not-borrow-a-human-skeleton",
    title: "A Monster Should Not Borrow a Human Skeleton | Ultramonkeydog Studios",
    description: "A practical creature-animation method: begin with anatomy, test contact and consequence, then let surface detail earn its place.",
    accent: "#d67cff",
    crumbHref: "/dispatches",
    crumbLabel: "Dispatches",
    pageClass: "creature-guide",
    stylesheet: "/assets/studio-creature-guide-v1.css",
    body: `<article><header><p class="tier">CREATURE MOTION FIELD GUIDE / OCTOBER 28, 2026</p><p class="lede">A studio method for making non-human movement begin with anatomy instead of a convenient human performance.</p></header>${html}<aside class="guide-next"><h2>Break the borrowed skeleton.</h2><p>Run one creature through the body-plan test before polishing it. The checklist is plain text so it can live beside a sketch, animation timeline, or design document.</p><p><a class="cta" href="/media/creature-body-plan-motion-test.txt" download>Download the motion test ↗</a><a class="cta cta--ghost" href="/savage-crown?utm_source=motion_field_guide&utm_medium=owned_web&utm_campaign=monster_not_human_skeleton">Enter Savage Crown’s creature world</a></p><p class="limit">The article describes a verified production method, not a finished creature pack or released-game feature. Opens no account and collects no signup.</p></aside></article>`,
  });
}

function bodyPlanTestText() {
  return `ULTRAMONKEYDOG STUDIOS — CREATURE BODY-PLAN MOTION TEST\n\n1. BODY PLAN\nName the anatomy before the animation: quadruped, shell-heavy, upright, serpentine, winged, many-legged, tentacled, floating, or a clearly described alternative.\n\n2. MASS + CONTACT\nWhere is the center of mass? What touches the world? What part leads travel, attack, recoil, and recovery?\n\n3. NINE CONDITIONS\nCheck idle, travel, attack, special action, hit front, hit back, stagger, death, and victory. If they all reduce to human crouch/lunge/recoil/roar, stop and redesign.\n\n4. ANCHORS\nMark feet or support points, center, head, strike point, contact frame, and moving hurt regions. Verify the strike arrives and support points do not drift.\n\n5. SPECIES VERB\nName one action this body can perform that a human rig cannot supply honestly. If there is none, the anatomy is not yet affecting play or presentation.\n\n6. TRANSFORMATION CONSEQUENCE\nWhen the body changes, identify the new verb, commitment, contact rule, or vulnerability. A larger number or added surface detail is not enough.\n\n7. UGLY-STAGE REVIEW\nBefore final texture and lighting, inspect framing, clipping, depth, surface direction, part ownership, bone-length consistency, and silhouette.\n\n8. HUMAN JUDGMENT\nRecord the measurable failure separately from the creative decision. A test may expose sliding feet; it cannot decide whether the creature deserves fear, tenderness, disgust, humor, or wonder.\n\nPUBLIC PROOF BOUNDARY\nThis checklist accompanies a verified studio production method. It does not certify a finished animation set, game integration, device performance, player readability, accessibility outcome, or final creature design.\n\nCanonical article: https://ultramonkeydog-studios.vercel.app/dispatches/a-monster-should-not-borrow-a-human-skeleton\n`;
}

function voidwalkingDispatch() {
  const screening = `mailto:${CONTACT}?subject=${encodeURIComponent("[VOIDWALKING] Screening notice")}&body=${encodeURIComponent("Hi Cody,\n\nPlease let me know when a public VOIDWALKING screening or trailer is ready.\n\nWhat drew me in:\n\n")}`;
  return page({
    slug: "dispatches/before-the-first-frame-there-was-a-song",
    title: "Before the First Frame, There Was a Song — VOIDWALKING",
    description: "How The Monkeydog’s original VOIDWALKING master and lyrics became a non-human cosmic-metal animated-film direction—without pretending the unfinished film is released.",
    accent: "#f54b72",
    crumbHref: "/voidwalking",
    crumbLabel: "VOIDWALKING",
    body: `<article>
<header><p class="tier">MUSIC-ART PRODUCTION NOTE / OCTOBER 26, 2026</p><h1>Before the first frame,<br>there was a song.</h1><p class="lede"><strong>VOIDWALKING</strong> did not begin as a trailer brief looking for dramatic music. It began with Cody Haring’s original master and lyrics as The Monkeydog. The film has to answer to that sound.</p></header>
<section><h2>The music is not wallpaper</h2><p>A heavy track already contains architecture: pressure, rupture, silence, return. Treating it as background would flatten the thing that made the film necessary.</p><p>The visual direction listens for those forces. A cracked porcelain death mask floats inside a black gravitational accretion disk. The entity is a dimensional singularity—not a person in armor, not a masked courier, not a human silhouette with cosmic decoration.</p><blockquote>The song supplies the gravity. The image has to survive inside it.</blockquote></section>
<section><h2>A body that cannot walk like us</h2><p>The earliest visual attempts exposed the central problem: ordinary walking and fighting made the cosmic horror feel like familiar AI animation wearing a stranger costume.</p><p>The replacement rule is structural. VOIDWALKING moves through zero-gravity glides, folding geometry, orbiting shards, spatial fractures and metamorphosis. Its motion must reveal what the creature <em>is</em>. If it can be swapped with a human walk cycle, the shot has failed.</p><ol><li><strong>Identity before spectacle.</strong> One non-human form remains recognizable across the film.</li><li><strong>Motion from anatomy.</strong> Accretion rings, obsidian armatures and spatial fractures determine the verbs.</li><li><strong>Cuts answer the song.</strong> Vocal entrances, beat pressure and instrumental openings shape the edit.</li><li><strong>Text stays rare.</strong> Lyric fragments strike on selected sung hits instead of becoming karaoke.</li></ol></section>
<section><h2>What exists—and what does not</h2><p>The private production owner contains the mastered audio reference, lyric timing, shot structure, character identity and a sequential film pipeline. The public studio record carries only the approved summary and proof boundary.</p><p class="limit">VOIDWALKING is an artist-owned animated film in visual production. No trailer, final frame or finished music-video master is public here. This dispatch does not claim final animation quality, release readiness, audience demand, distribution, awards or commercial availability.</p></section>
<section><h2>Hear about the first public screening</h2><p>If the song-world interests you, ask for one notice when a public trailer or screening actually exists. This is not a preorder, mailing-list signup or promise of a release date.</p><p><a class="cta" href="${esc(screening)}">Request a screening notice ↗</a><a class="cta cta--ghost" href="/voidwalking">Read the current film record</a></p><p>Opens your email app. Cody replies manually; do not send confidential material.</p></section>
</article>`,
  });
}

function firstSecondDispatch() {
  return page({
    slug: "dispatches/the-first-second-has-teeth",
    title: "The First Second Has Teeth — Ultramonkeydog Studios",
    description: "A field note from Ultramonkeydog Studios’ first public reel: real reach, a costly opening second, and the next hook test.",
    accent: "#ff784f",
    crumbHref: "/dispatches",
    crumbLabel: "Dispatches",
    body: `<article>
<header><p class="tier">FIELD NOTE / OCTOBER 24, 2026</p><h1>The first second<br>has teeth.</h1><p class="lede">The studio’s first reel crossed 600 combined views, mostly on Facebook Reels. It also lost too many people in the opening second. Both facts matter.</p></header>
<section><h2>Reach is not the same as attention</h2><p>For a new studio with no posting machine behind it, the reel found a real audience. That is useful public evidence: the work reached beyond the room where it was made.</p><p>But a view count is not a victory lap. The one-second skip rate stayed high. On a fast feed, the opening frame is not an introduction. It is the whole audition.</p><blockquote>Do not make a stranger wait for the creature to show its teeth.</blockquote></section>
<section><h2>What changes next</h2><p>The next cut will not begin with a patient logo, a soft fade or an explanation. It will begin with one readable consequence: a creature already in motion, an impact already landing, or a transformation already impossible to ignore.</p><ol><li><strong>Frame one: consequence.</strong> Show the collision before naming the studio.</li><li><strong>By half a second: identity.</strong> One silhouette, one action, one readable subject.</li><li><strong>By one second: a question.</strong> Make the viewer need the next beat: what changed, what hit, what is about to break?</li><li><strong>After the hook: context.</strong> Name the world and the human creator only after the image earns the time.</li></ol></section>
<section><h2>The next honest test</h2><p>Two openings, one body:</p><ul><li><strong>Impact cut:</strong> begin on the strongest collision or transformation frame.</li><li><strong>Face cut:</strong> begin on one creature looking directly back at the viewer.</li></ul><p>The body, caption and destination stay the same. The useful signal is which opening holds more people past the first second—not which version collects the most empty impressions.</p><p class="limit">Evidence boundary: the combined view count, channel mix and high one-second skip pattern are reported from Cody Haring’s connected Instagram/Facebook analytics. This is an early single-campaign observation, not an audited benchmark, a demand claim or proof that either proposed opening will perform better.</p></section>
<section><h2>Choose the opening wound</h2><p>If you make, edit or simply watch strange work: which earns your next second—an impact already happening, or a creature looking back?</p><p><a class="cta" href="mailto:${CONTACT}?subject=%5BUMD%20FIRST%20SECOND%5D%20Impact%20or%20face&body=My%20pick%3A%20%5Bimpact%20%2F%20face%5D%0AThe%20detail%20that%20stopped%20me%3A%20">Answer: impact or face ↗</a></p><p>No mailing list. Opens your email app. Do not send confidential work.</p></section>
</article>`,
  });
}

function silhouetteEditorCopy() {
  const article = fs.readFileSync(path.join(ROOT, "docs/campaigns/silhouette-before-surface/article.md"), "utf8");
  const blocks = article.trim().split(/\n\s*\n/);
  const html = blocks.map((block) => {
    if (block.startsWith("# ")) return `<h2>${esc(block.slice(2))}</h2>`;
    if (block.startsWith("## ")) return `<h3>${esc(block.slice(3))}</h3>`;
    return `<p>${esc(block.replace(/\n/g, " "))}</p>`;
  }).join("\n");
  return page({slug:"dispatches/silhouette-before-surface-editor-copy",title:"Silhouette Before Surface — Editor Copy | Ultramonkeydog Studios",description:"A complete text-first reviewer package for editors considering Cody Haring’s 1,152-word creature-design article, with summary, rights boundary and downloadable copy.",accent:"#e5b981",crumbHref:"/dispatches/silhouette-before-surface",crumbLabel:"Original article",pageClass:"editor-copy",stylesheet:"/assets/studio-editor-copy-v1.css",body:`<article><header><p class="tier">EDITOR COPY / OCTOBER 22, 2026</p><h1>One article.<br>A clean handoff.</h1><p class="lede">Everything needed to assess <cite>Silhouette Before Surface</cite> without opening a private folder or asking Cody to rewrite it.</p><div class="editor-actions"><a class="cta" href="/media/silhouette-before-surface-editor-copy.txt" download>Download plain-text copy ↗</a><a href="/dispatches/silhouette-before-surface">Read the canonical web edition</a></div></header><section class="editor-facts" aria-labelledby="facts-title"><h2 id="facts-title">Editorial facts</h2><dl><div><dt>Headline</dt><dd>Silhouette Before Surface: Four Tests for Creatures That Behave</dd></div><div><dt>Byline</dt><dd>Cody Haring, Ultramonkeydog Studios</dd></div><div><dt>Length</dt><dd>1,152 words including headings and byline</dd></div><div><dt>Topic</dt><dd>Game design / art direction</dd></div><div><dt>Summary</dt><dd>Four creature-design tests: shadow, action, consequence, surface. Practical exercises for readable bodies, meaningful growth and human-led visual judgment.</dd></div><div><dt>Assets</dt><dd>Text-first by design. No images are required.</dd></div></dl></section><section class="editor-boundary"><h2>Reuse boundary</h2><p>This page is an assessment package, not blanket syndication permission. Please contact Cody before reposting or materially editing the article. Attribution and a canonical link are required if reuse is agreed. The illustrative shield creature is not a shipped feature; the article makes no unreleased-game completion, accessibility, player-study or audio-quality claim.</p><p><a href="mailto:${CONTACT}?subject=%5BUMD%20ARTICLE%5D%20Silhouette%20Before%20Surface">Ask about publication or edits ↗</a></p></section><section class="editor-article" aria-labelledby="copy-title"><p class="tier">FULL REVIEW COPY</p><h2 id="copy-title" class="sr-only">Full article copy</h2>${html}</section><footer class="editor-note"><p>Prepared for editorial review. No fee, placement, acceptance or publication rights are implied.</p></footer></article>`});
}

function silhouetteEditorText() {
  const article = fs.readFileSync(path.join(ROOT, "docs/campaigns/silhouette-before-surface/article.md"), "utf8").trim();
  return `EDITOR COPY\n\n${article}\n\nEDITORIAL AND REUSE NOTE\n\nThis is a text-first article and needs no images. It may be assessed without contacting the author. Contact Cody Haring before reposting or materially editing it. Attribution and a canonical link are required if reuse is agreed. The imaginary shield creature is an illustrative exercise, not a shipped feature. No unreleased-game completion, accessibility, player-study or audio-quality claim is made.\n\nCanonical source: ${ORIGIN}/dispatches/silhouette-before-surface\nContact: ${CONTACT}\n\nPrepared for editorial review. No fee, placement, acceptance or publication rights are implied.\n`;
}

function silhouetteGuide() {
  const article = fs.readFileSync(path.join(ROOT, "docs/campaigns/silhouette-before-surface/article.md"), "utf8");
  const blocks = article.trim().split(/\n\s*\n/);
  const html = blocks.map((block) => {
    if (block.startsWith("# ")) return `<h1>${esc(block.slice(2))}</h1>`;
    if (block.startsWith("## ")) return `<h2>${esc(block.slice(3))}</h2>`;
    return `<p>${esc(block.replace(/\n/g, " "))}</p>`;
  }).join("\n");
  return page({slug:"dispatches/silhouette-before-surface",title:"Silhouette Before Surface — Creature Design Tests | Ultramonkeydog Studios",description:"Four practical creature-design tests: review the shadow, name the action, evolve the decision, then restore detail. Measurement informs review; it does not replace taste.",accent:"#e5b981",crumbHref:"/dispatches",crumbLabel:"Dispatches",pageClass:"creature-guide",stylesheet:"/assets/studio-creature-guide-v1.css",body:`<article><header><p class="tier">PRACTICAL DESIGN GUIDE / OCTOBER 18, 2026</p><p class="lede">A reusable design exercise from Ultramonkeydog Studios. Not a feature-completion or release announcement.</p></header>${html}<aside class="guide-next"><h2>Take one creature through the four tests.</h2><p>Which test changed your decision? Tell Cody the specific read that failed—or the strange detail you chose to keep.</p><a class="cta" href="mailto:${CONTACT}?subject=%5BUMD%20CREATURE%20TEST%5D%20One%20design%20decision">Share a design observation ↗</a><p>Opens your email app. No mailing-list enrollment; do not send confidential work.</p><p><a href="/dispatches/a-monster-should-survive-as-a-shadow">Read the original studio dispatch</a> · <a href="/dispatches">Browse all dispatches</a></p></aside></article>`});
}

function dispatchIndex() {
  return page({slug:"dispatches",title:"Studio Dispatches — Ultramonkeydog Studios",description:"Read Cody Haring’s studio dispatches: creature design, meaningful growth, human direction, and unusual independent work.",accent:"#d8b475",crumbHref:"/",crumbLabel:"Studio",body:`<p class="tier">THE STUDIO JOURNAL</p><h1>Dispatches from the strange.</h1><p class="lede">Not a promise of finished worlds. A record of what matters while making them.</p><p><a class="cta" href="/follow">Follow the dispatches by RSS ↗</a></p><nav aria-label="Studio dispatches">${DISPATCHES.map(([slug,title,date,summary])=>`<article class="card"><time datetime="${date}">${date}</time><h2><a href="/dispatches/${slug}">${esc(title)}</a></h2><p>${esc(summary)}</p></article>`).join("")}</nav>`});
}

function feedAddress() {
  return `<div class="feed-address"><label for="feed-url">Copy this address into your RSS reader</label><input id="feed-url" type="url" readonly value="${ORIGIN}/feed.xml" spellcheck="false"><a class="cta" href="/feed.xml">Open the RSS feed ↗</a></div>`;
}

function followPage() {
  return page({
    slug:"follow",
    title:"Follow Ultramonkeydog Studios — Savage Crown, Music & New Work",
    description:"Follow Savage Crown first, then the monkeydog's songs and the other strange worlds, on YouTube, TikTok or the direct studio RSS feed. No signup.",
    accent:"#f2b74c",
    crumbHref:"/",
    crumbLabel:"Studio",
    pageClass:"feed-page",
    stylesheet:"/assets/studio-feed-v1.css",
    body:`<article>
      <p class="tier">KEEP UP WITH THE STUDIO</p>
      <h1>Savage Crown.<br>Then whatever comes next.</h1>
      <p class="lede">Still at home making cool shit — right now that's Savage Crown, my weird soul-and-grafts monster game. Guitar and songs below it. Follow along here; no account needed on this website.</p>
      ${testerBlock()}
      <h2>Follow where you already are</h2>
      <div class="follow-channels">
        <a href="https://www.youtube.com/channel/UC83dR856mxiUy1JUDPqsU3w" target="_blank" rel="noopener noreferrer"><strong>YouTube</strong><span>Music videos and studio video releases ↗</span></a>
        <a href="https://www.tiktok.com/@supermonkeydog" target="_blank" rel="noopener noreferrer"><strong>TikTok</strong><span>Short clips and new experiments ↗</span></a>
        <a href="https://monkeydog23.itch.io/" target="_blank" rel="noopener noreferrer"><strong>itch.io</strong><span>Projects and playable releases when available ↗</span></a>
      </div>
      <h2>Follow without social media</h2>
      <p>Studio dispatches have a public RSS feed. Add it to a feed reader to see new posts without signing up or waiting for an algorithm to show them.</p>
      ${feedAddress()}
      <h2>Explore the actual projects</h2>
      <p><a href="/savage-crown">Savage Crown</a> · <a href="/what-we-fed">WHAT WE FED</a> · <a href="/ghengis-mon">Ghengis Mon</a> · <a href="/fretfang">FRETFANG</a> · <a href="/voidwalking">The monkeydog / VOIDWALKING</a></p>
      <p>Those games are in development. A finished music-video file does not automatically mean a public video upload. The project pages say what is and is not available.</p>
      <h2>No fake signup</h2>
      <p>This page doesn't collect an email address. Following on YouTube, TikTok, itch.io or through an RSS reader is handled by that platform. Nothing here enrolls you in a studio mailing list.</p>
    </article>`
  });
}

function followDispatch() {
  const article = fs.readFileSync(path.join(ROOT, "docs/campaigns/keep-the-strange-in-your-feed/article.md"), "utf8");
  const html = article.trim().split(/\n\s*\n/).map((block) => {
    if (block.startsWith("# ")) return `<h1>${esc(block.slice(2))}</h1>`;
    if (block.startsWith("## ")) return `<h2>${esc(block.slice(3))}</h2>`;
    return `<p>${esc(block.replace(/\n/g, " "))}</p>`;
  }).join("\n");
  return page({slug:"dispatches/keep-the-strange-in-your-feed",title:"Keep the Strange in Your Feed — Ultramonkeydog Studios",description:"Follow Ultramonkeydog Studios directly by RSS: creature-design dispatches, short summaries and links to the full work, without a studio signup.",accent:"#f2b74c",crumbHref:"/dispatches",crumbLabel:"Dispatches",pageClass:"feed-page",stylesheet:"/assets/studio-feed-v1.css",body:`<article><p class="tier">STUDIO DISPATCH / OCTOBER 20, 2026</p>${html}<aside><h2>One address. Your pace.</h2>${feedAddress()}<p><a href="/follow">RSS setup and privacy details</a> · <a href="/dispatches">Read the journal on the web</a></p></aside></article>`});
}

function dispatchFeed() {
  // The archive is the item owner. Never refresh GUIDs or dates just because a build ran.
  const items = DISPATCHES.map(([slug,title,date,summary]) => {
    const url = `${ORIGIN}/dispatches/${slug}`;
    // The archive owns publication days, not exact times. RSS dates are optional:
    // retain the known day in the summary instead of inventing a midnight/noon timestamp.
    const taggedUrl = `${url}?utm_source=rss&utm_medium=feed&utm_campaign=studio_dispatches`;
    return `<item><title>${esc(title)}</title><link>${esc(taggedUrl)}</link><guid isPermaLink="true">${url}</guid><description>${date} — ${esc(summary)}</description></item>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Ultramonkeydog Studios Dispatches</title><link>${ORIGIN}/dispatches</link><description>Creature design, transformation and unusual independent work. Public dispatches by Cody Haring.</description><language>en-us</language><atom:link href="${ORIGIN}/feed.xml" rel="self" type="application/rss+xml"/>${items.join("\n")}</channel></rss>\n`;
}

function visitorDispatch() {
  return page({
    slug:"dispatches/pick-your-strange",title:"Pick Your Strange — A First Visit to Ultramonkeydog Studios",
    description:"A first-visit guide to Cody Haring’s creature worlds, audio experiments and unusual software. Choose your doorway without mistaking development for release.",
    accent:"#e5b981",pageClass:"visitor-page",stylesheet:"/assets/studio-visitor-guide-v1.css",crumbHref:"/dispatches",crumbLabel:"Dispatches",
    body:`<article><header class="visitor-cover"><p class="tier">STUDIO DISPATCH / OCTOBER 16, 2026</p><h1>Pick your<br><em>strange.</em></h1><p class="lede">You do not need to understand the machinery. Find the thing that gets under your skin.</p><a class="cta" href="#doorways">Choose a doorway ↓</a><p>Ultramonkeydog Studios / Created and directed by Cody Haring</p></header>
<section class="visitor-intro"><h2>Different worlds. Not different skins.</h2><p>A creature should become something. A system should leave consequences. Horror should have room for beauty, humor and something worth protecting. Those ideas connect this studio’s work, but they do not make every project the same game.</p><p>If this is your first visit, start with a question—not a wall of project names.</p></section>
<section id="doorways" aria-labelledby="doorway-title"><h2 id="doorway-title">What pulls you in?</h2><div class="visitor-grid">
<article class="visitor-door"><span>01 / MUTATION</span><h3>I want power<br>to change me.</h3><p>Savage Crown’s direction is biological horror, hostile supernatural systems and earned monstrous escalation. Creature identity, grafts and passive synergy belong to the fantasy—not just a bigger damage number.</p><p class="limit">In development. This is a project record, not a download or release announcement.</p><a class="cta" href="/savage-crown?utm_source=studio_dispatch&utm_medium=owned_web&utm_campaign=pick_your_strange">Enter Savage Crown ↗</a></article>
<article class="visitor-door"><span>02 / ATTACHMENT</span><h3>I want the monster<br>to matter.</h3><p>What We Fed asks what you keep, what you consume and what you become. Bond vs Eat puts usefulness beside attachment inside a wondrous, mythic creature-RPG direction.</p><p class="limit">In development. Read the current evidence and unfinished work before expecting a public build.</p><a class="cta" href="/what-we-fed?utm_source=studio_dispatch&utm_medium=owned_web&utm_campaign=pick_your_strange">Enter What We Fed ↗</a></article>
<article class="visitor-door"><span>03 / WONDER</span><h3>I want tenderness<br>without shallow systems.</h3><p>Saga of an Anxious Fluff is the family-facing, creature-growth branch: wonder, deep progression and a sensory-aware design intent can belong together.</p><p class="limit">Early work. Sensory-aware intent is not a proven accessibility outcome.</p><a class="cta" href="/saga-anxious-fluff?utm_source=studio_dispatch&utm_medium=owned_web&utm_campaign=pick_your_strange">Meet Anxious Fluff ↗</a></article>
<article class="visitor-door"><span>04 / MAKING</span><h3>I want to meet<br>the person making this.</h3><p>Cody is a self-taught creator using AI as a bridge across disciplines. The concepts, criticism, direction and final decisions stay human. The press record is the place for the founder story, official links and asset requests.</p><p class="limit">No consulting offer, paid role or partnership terms are implied.</p><a class="cta" href="/press?utm_source=studio_dispatch&utm_medium=owned_web&utm_campaign=pick_your_strange">Meet Cody ↗</a></article>
</div></section>
<section class="visitor-intro"><h2>And the other frequencies?</h2><p>Monkey’s Ear explores audio tools. Prehensile belongs to the software-making side. They are not interchangeable with the games, and a development tool is not a promise of effortless autonomous production.</p><p><a href="/#creation-tools">Explore the making tools</a> · <a href="/press#monkeys-ear">Read the audio boundary</a></p><p>The <a href="/dispatches">dispatch archive</a> goes deeper into the design choices. Read what interests you; you do not need to follow every branch.</p></section>
<section class="visitor-close"><h2>Follow a thread.<br>Not a hype cycle.</h2><p>Open one project record above. If a specific idea stays with you, tell Cody what caught—and what you could not understand.</p><a class="cta" href="mailto:${CONTACT}?subject=%5BUMD%20DOORWAY%5D%20The%20thread%20that%20caught%20me">Send one specific thought ↗</a><p class="limit">Opens your email app. Optional feedback, not a mailing-list subscription. Do not send confidential material. No beta place, release date or response time is promised.</p></section></article>`,
  });
}

function growthDispatch() {
  return page({
    slug: "dispatches/a-level-up-should-change-the-question",
    title: "A Level-Up Should Change the Question — Ultramonkeydog Studios",
    description: "More damage is not the whole fantasy. A studio design dispatch about creature growth, attachment, and power that changes what you choose next.",
    accent: "#b5c279",
    pageClass: "shadow-page growth-page",
    stylesheet: "/assets/studio-shadow-dispatch-v1.css",
    crumbHref: "/what-we-fed",
    crumbLabel: "What We Fed",
    body: `<article class="shadow-dispatch">
<header class="shadow-hero"><div><p class="shadow-kicker">STUDIO DISPATCH 05 / OCTOBER 14, 2026</p><h1>A level-up should change <em>the question.</em></h1><p class="shadow-deck">Yesterday: can I survive this creature? Tomorrow: do I keep it beside me—or make its power part of me?</p><a class="shadow-cta" href="/what-we-fed">Explore What We Fed ↗</a></div><figure class="growth-plate" aria-label="Design principle: survival becomes attachment, then a consequential choice"><span>01 / SURVIVE</span><strong>FEAR</strong><span>02 / UNDERSTAND</span><strong>ATTACH</strong><span>03 / CHOOSE</span><strong>BOND<br>OR EAT</strong><figcaption>DESIGN PRINCIPLE / NOT A GAME SCREEN</figcaption></figure></header>
<section class="shadow-body"><p class="shadow-lead">If getting stronger only makes the same decision easier, the number grew. The character did not.</p><p>There is pleasure in a bigger damage number. We are not trying to take that away. But the creature-RPG fantasy we care about asks for another kind of growth: a change in what you can do, what you notice, and what you are willing to lose.</p><p>Start weak, become feared is not simply a promise to inflate statistics. It is a promise that the relationship between you and the world should change. Something that once cornered you might become a companion. Something you learned to love might also offer the exact power your build is missing.</p><blockquote>Power is more interesting when it gives you a harder choice.</blockquote></section>
<section class="shadow-sequence" aria-labelledby="growth-title"><div><p class="shadow-kicker">THE GROWTH TEST</p><h2 id="growth-title">More power.<br><em>Different decisions.</em></h2></div><ol><li><span>01</span><strong>New verb</strong><p>Does growth add a way to act, combine, defend, or relate—not just a larger result?</p></li><li><span>02</span><strong>New pressure</strong><p>Does that power create a weakness, commitment, or rhythm you must learn?</p></li><li><span>03</span><strong>New attachment</strong><p>Is the creature a particular presence you care about, rather than a disposable stat container?</p></li><li><span>04</span><strong>New question</strong><p>Would your stronger self make a different choice in the same situation?</p></li></ol></section>
<section class="shadow-body"><h2>Hunger is useful. That is the problem.</h2><p>What We Fed puts Bond vs Eat at the center of its design direction. The interesting tension is not a morality button labeled good or evil. It is the collision between attachment and usefulness: keep a creature beside you, or consume what it could let you become.</p><p>That distinction matters. A creature should not need a speech to become memorable. Its behavior, support, danger, and place in your build can make the relationship specific. Then the reward is no longer just an item. It is a decision about that relationship.</p><p>We want wonder to survive inside the horror. A strange world is more unsettling when there is something in it worth protecting. A power fantasy is more personal when your final shape remembers how you got there.</p><p class="shadow-boundary">Read this as creative direction, not a feature-completion announcement. What We Fed is in development. This editorial contains no gameplay capture and does not establish a public demo, finished progression, release date, accessibility outcome, or commercial readiness. The project record separates current evidence from unfinished work.</p></section>
<section class="shadow-end"><p class="shadow-kicker">WHAT WOULD YOU KEEP?</p><h2>Grow teeth.<br><em>Keep a heart.</em></h2><p><a class="shadow-cta" href="/what-we-fed">Open the What We Fed record ↗</a></p><p><a class="shadow-link" href="mailto:${CONTACT}?subject=What%20We%20Fed%20%E2%80%94%20what%20I%20would%20keep">Tell Cody which choice stayed with you</a></p><p class="growth-support">No beta signup or download is promised. The email opens your mail app; sharing a thought is optional and is not a mailing-list subscription.</p></section>
</article>`,
  });
}

function silhouetteDispatch() {
  const body = [
    `<article class="shadow-dispatch">`,
    `<header class="shadow-hero"><div><p class="shadow-kicker">STUDIO DISPATCH 04 / OCTOBER 12, 2026</p><h1>A monster should survive <em>as a shadow.</em></h1><p class="shadow-deck">Before lore. Before texture. Before the expensive detail. Its body should already tell you what it can do—and what it might do to you.</p><p><a class="shadow-cta" href="/#worlds">Enter the flagship worlds ↗</a></p></div><figure><img src="/assets/studio-creature.svg" width="640" height="720" alt="Inked three-eyed studio creature drawn over circular anatomy guides"><figcaption>STUDIO CREATURE STUDY / NOT GAMEPLAY</figcaption></figure></header>`,
    `<section class="shadow-body"><p class="shadow-lead">If two creatures become the same black shape at play size, color and lore are carrying a design the anatomy did not finish.</p><p>Ultramonkeydog Studios is obsessed with creatures as mechanics. A hooked back should imply a different attack than a heavy jaw. A defensive body should occupy space differently from a fast striker. Mutation should change the creature’s verbs—not just decorate the same skeleton.</p><p>That means the earliest useful question is brutally simple: if every surface detail disappears, does the body still communicate identity, direction and threat?</p><blockquote>Detail can make a monster beautiful. Silhouette makes it readable.</blockquote></section>`,
    `<section class="shadow-sequence" aria-labelledby="sequence-title"><div><p class="shadow-kicker">THE CREATURE TEST</p><h2 id="sequence-title">Shape first.<br><em>Then consequence.</em></h2></div><ol><li><span>01</span><strong>Shadow</strong><p>Can the creature be distinguished at a glance and at actual play size?</p></li><li><span>02</span><strong>Action</strong><p>Does the anatomy imply movement, reach, weight or defense before an explanation arrives?</p></li><li><span>03</span><strong>Consequence</strong><p>When the body mutates, do its options and the world’s response change with it?</p></li><li><span>04</span><strong>Surface</strong><p>Only then do color, material, scars and ornament earn their place.</p></li></ol></section>`,
    `<section class="shadow-body"><h2>Measurement can catch a lie. It cannot supply taste.</h2><p>The studio’s private creation system can measure transparent bounds and compare broad shape evidence. That is useful for catching accidental sameness, wasted canvas and silhouettes that collapse into each other.</p><p>It cannot decide whether a creature is frightening, tender, funny or worth remembering. A shape fingerprint is evidence for review—not a style score, an aesthetic verdict or permission to ship. Cody still makes the creative judgment.</p><p class="shadow-boundary">Proof boundary: this dispatch describes the studio’s current design method and a verified internal review mechanism. The illustration is a studio creature study, not gameplay. It does not prove final creature art, device readability, animation quality, playfeel or accessibility outcomes in any unreleased game.</p></section>`,
    `<section class="shadow-end"><p class="shadow-kicker">CREATURES ARE NOT DECORATION</p><h2>Read the body.<br><em>Then fear the change.</em></h2><p><a class="shadow-cta" href="/savage-crown">Enter Savage Crown’s record ↗</a><a class="shadow-link" href="/what-we-fed">Follow hunger into What We Fed</a></p></section>`,
    `</article>`,
  ];
  return page({
    slug: "dispatches/a-monster-should-survive-as-a-shadow",
    title: "A Monster Should Survive as a Shadow — Ultramonkeydog Studios",
    description: "Why Ultramonkeydog Studios designs creatures from silhouette, action and consequence before surface detail—and why measurement informs review without replacing taste.",
    accent: "#f08a5d",
    body: body.join("\n"),
    crumbHref: "/#worlds",
    crumbLabel: "The worlds",
    pageClass: "shadow-page",
    stylesheet: "/assets/studio-shadow-dispatch-v1.css",
  });
}

const FLAGSHIP_DOORWAYS = {
  "savage-crown": {number: "01", lane: "SOUL / GRAFTS / CONSEQUENCE", hook: "Die. Keep one graft. Wake up somewhere else.", direction: "You are a soul building a body out of grafts and what you absorb. Death starts a new run in a new parallel reality, and one graft from the life right before crosses over with you — not the whole body. The body you fight in is the build you chose, and it remembers.", accent: "#ee8765"},
  "what-we-fed": {number: "02", lane: "HUNGER / BOND", hook: "Hunger is a choice. So is attachment.", direction: "Bond vs Eat puts attachment and consumption at the center of creature growth. Hunger, mutation pressure and music-driven escalation belong to the same wondrous, mythic creature world.", accent: "#b5c279"},
  "saga-anxious-fluff": {number: "03", lane: "TENDERNESS / DEPTH", hook: "Wonder deserves depth.", direction: "Tenderness, strange creatures and deep progression belong in the same family-facing world. Sensory-aware design is an intent; tested accessibility outcomes are not established.", accent: "#e0bf89"},
  "ghengis-mon": {number: "04", lane: "WARFARE / DEVOUR", hook: "Every empire begins as an egg.", direction: "Autonomous creature warfare across five fractured continents. Hatch an ancestral Hero Scion, master the War Market's recruit-or-devour economy, and command massive army riots on living battlefields that remember every scar and grudge.", accent: "#f2b74c"},
};

function projectPage(project, siblings) {
  const doorway = FLAGSHIP_DOORWAYS[project.id];
  const tier = actionTier(project);
  const accent = doorway?.accent ?? ACCENTS[project.accentColor] ?? "#f2b74c";
  const visual = project.publicVisual;
  const shots = (visual.evidence ?? []).filter((item) => item.src);
  // State-bearing source copy belongs before images when the captures are from an early build.
  const earlyCaptureNotice = shots.length > 0 && visual.mediaState === "EARLY_BUILD";
  const heroShot =
    shots.find((item) => item.state === "PROMOTED_RUNTIME_GAMEPLAY") ?? shots[0];

  const parts = [];
  if (doorway) parts.push(`<header class="project-cover"><p class="project-lane">${doorway.number} / ${esc(doorway.lane)}</p>`);
  parts.push(`<p class="tier">${esc(tier.label)}</p>`);
  parts.push(`<h1>${esc(project.title)}</h1>`);
  if (doorway) parts.push(`<p class="project-hook">${esc(doorway.hook)}</p></header>`);
  else if (project.tone) parts.push(`<p class="tone">${esc(project.tone)}</p>`);

  parts.push(`<h2>What is this?</h2>`);
  parts.push(`<p class="lede">${esc(project.description)}</p>`);
  parts.push(
    `<ul class="tags">${project.tags.map((tag) => `<li>${esc(tag)}</li>`).join("")}</ul>`,
  );

  parts.push(`<h2>What can I do right now?</h2>`);
  if (project.demoUrl) {
    parts.push(
      `<p><a class="cta" href="${esc(project.demoUrl)}">${esc(project.demoLabel ?? "Play it")}</a>` +
        `<a class="cta cta--ghost" href="/play">See everything playable</a></p>`,
    );
    parts.push(
      `<p>Runs in the browser. No install, no account, no launcher.</p>`,
    );
  } else if (doorway) {
    const inquiry = `mailto:${CONTACT}?subject=${encodeURIComponent(`[UMD PROJECT] ${project.title}`)}&body=${encodeURIComponent(`Hi Cody,\n\nI'm interested in ${project.title}.\nMy question or idea:\nRelevant link (optional):\nTiming (if relevant):\n`)}`;
    if (project.id === "savage-crown") {
      parts.push(`<p>Savage Crown is still being made at home. There is no public demo yet, and this page will not pretend otherwise — what exists and what does not is listed below. Real footage comes before any pretty claims.</p>`);
      parts.push(testerBlock());
    } else {
      parts.push(`<p>This project is in development. There is no public playable release offered on this page. The current work and its limitations are listed below. Follow the studio for later footage and release news.</p>`);
      parts.push(`<p><a class="cta" href="/follow">Follow studio updates</a><a class="cta cta--ghost" href="${esc(inquiry)}">Ask about ${esc(project.title)}</a></p><p class="contact-boundary">Following uses the existing YouTube, TikTok and RSS links; there is no project-specific notification signup. Inquiries open your email app.</p>`);
    }
  } else if (project.id === "fretfang") {
    parts.push(`<p>FRETFANG is a playable pre-alpha in development, built around seven original songs by the monkeydog. None of its existing visuals are approved as showcase art, and there is no public demo or promised release date.</p>`);
    parts.push(`<p><a class="cta" href="/voidwalking">Explore the original music</a><a class="cta cta--ghost" href="/follow">Follow the studio</a></p><p class="contact-boundary">The music and playable timing systems are real; the visual rebuild still has to earn its place.</p>`);
  } else if (project.publicVisual.mediaState === "PRECOMPUTED_MATRIX") {
    parts.push(`<p>The arena is interactive on the front door: pick two of the ${BOX_FRONT_DOOR.pin.fighters} registered, version-locked matrix fighters, choose an arena, and inspect the case. ${esc(BOX_FRONT_DOOR.method)} ${esc(BOX_FRONT_DOOR.corpus.note)}</p>`);
    parts.push(`<p><a class="cta" href="/#box-o-battles">Enter the argument pit</a><a class="cta cta--ghost" href="/play">See everything playable</a></p>`);
    parts.push(`<p class="limit">${esc(BOX_FRONT_DOOR.archive.borrowed)}</p>`);
  } else if (project.id === "voidwalking") {
    parts.push(`<p>The full VOIDWALKING music video is finished. It is an original song by the monkeydog, with a 3:52 animated cosmic-horror film from Ultramonkeydog Studios. A public YouTube watch link is not verified yet, so this page does not pretend you can stream it here.</p>`);
    parts.push(`<p><a class="cta" href="/dispatches/before-the-first-frame-there-was-a-song">How the film started</a><a class="cta cta--ghost" href="/follow">Follow studio updates</a></p><p class="contact-boundary">No preorder, invented premiere date or automatic screening notices. /follow offers the existing public RSS feed.</p>`);
  } else {
    parts.push(
      `<p>Not playable in a browser yet — this one is <strong>${esc(project.status)}</strong>. ` +
        `The honest answer is that you can read what it is and what has been proven, and then go play ` +
        `something that is finished enough to hand to a stranger.</p>`,
    );
    parts.push(`<p><a class="cta" href="/play">Play what is live</a></p>`);
  }

  if (shots.length) {
    if (earlyCaptureNotice) parts.push(`<p class="limit">${esc(visual.note)}</p>`);
    parts.push(
      `<h2>${project.demoUrl ? "From the shipped build" : "Captured evidence"}</h2>`,
    );
    parts.push(
      `<div class="captures">${shots
        .map(
          (item) =>
            `<figure><a href="${esc(item.src)}" target="_blank" rel="noopener noreferrer" aria-label="Open full-size capture: ${esc(item.title)}"><img src="${esc(item.src)}" width="${esc(item.width ?? 1280)}" height="${esc(item.height ?? 757)}" loading="lazy" decoding="async" alt="${esc(item.alt ?? item.title)}"></a>` +
            `<figcaption>${esc(item.title)} — ${
              item.state === "PROMOTED_RUNTIME_GAMEPLAY"
                ? (project.demoUrl ? "real runtime capture / shipped browser build" : "in-engine runtime capture / Godot 4")
                : esc(item.state).toLowerCase()
            } <span class="capture-hint" aria-hidden="true">/ OPEN FULL-SIZE ↗</span></figcaption></figure>`,
        )
        .join("")}</div>`,
    );
    parts.push(
      `<p class="limit">${project.demoUrl ? "Every image on this page is a capture of the actual shipped build driven in a real browser, not staged art." : "Every image on this page is an authentic capture from the game's running engine or verified development environments, not staged marketing art."}</p>`,
    );
  }

  if (project.id === "ghengis-mon") {
    parts.push(`<h2>Official 16:9 Trailer &amp; Cinematic Master</h2>`);
    parts.push(
      `<div class="card" style="border-left-color:${accent}">` +
        `<span class="state" style="color:${accent}">TRAILER MASTER COMPLETED · DEVOUR BED</span>` +
        `<h3>Ghengis Mon: Brood Riot — War of Five Continents</h3>` +
        `<p>The official 36-second 16:9 widescreen gameplay trailer is finalized in the studio vault, cut to Cody Haring's primary battle score <em>"Devour"</em> with in-engine Godot 4.6.1 Movie Maker combat captures, tactical Riot callouts, and the gold title reveal.</p>` +
        (project.trailerUrl
          ? `<p><a class="cta" href="${esc(project.trailerUrl)}" target="_blank" rel="noopener noreferrer">${esc(project.trailerLabel ?? "Watch the Trailer on YouTube")} ↗</a></p>`
          : `<p class="limit">The public YouTube premiere link will be embedded and linked here as the trailer goes live. Follow the studio for the live drop.</p>`) +
      `</div>`,
    );
  }

  if (doorway) parts.push(`<h2>The design obsession</h2><p class="lede">${esc(doorway.direction)}</p>`);
  if (project.systemsUnderTheHood?.length) {
    if (doorway) parts.push(`<details class="proof-record"><summary>Explore the development systems</summary>`);
    else parts.push(`<h2>Why it is interesting</h2>`);
    parts.push(
      `<ul>${project.systemsUnderTheHood.map((line) => `<li>${esc(line)}</li>`).join("")}</ul>`,
    );
  }

  if (doorway && project.systemsUnderTheHood?.length) parts.push(`</details>`);
  parts.push(`<h2>What has actually been proven</h2>`);
  parts.push(`<p><strong>Current state:</strong> ${esc(project.status)}</p>`);
  if (!earlyCaptureNotice) parts.push(`<p>${esc(visual.note)}</p>`);
  if (project.expandedDetails)
    parts.push(`<p>${esc(project.expandedDetails)}</p>`);
  if (doorway && visual.evidence?.length) parts.push(`<details class="proof-record"><summary>Read the evidence and its limits</summary>`);
  for (const item of visual.evidence ?? []) {
    parts.push(
      `<div class="card"><span class="state">${esc(item.state)}</span>` +
        `<h3>${esc(item.title)}</h3><p>${esc(item.note)}</p>` +
        (item.limitation
          ? `<p class="limit">Limit: ${esc(item.limitation)}</p>`
          : "") +
        `</div>`,
    );
  }

  if (doorway && visual.evidence?.length) parts.push(`</details>`);
  parts.push(`<h2>More from the studio</h2>`);
  const links = siblings
    .filter((other) => other.id !== project.id && other.id !== "bone-league")
    .sort((a, b) => (FLAGSHIP_DOORWAYS[a.id] ? 0 : 1) - (FLAGSHIP_DOORWAYS[b.id] ? 0 : 1))
    .map((other) => `<li><a href="/${other.id}">${esc(other.title)}</a></li>`)
    .join("");
  parts.push(`<ul class="next">${links}</ul>`);

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": project.demoUrl ? "VideoGame" : "CreativeWork",
    name: project.title,
    description: project.description,
    url: `${ORIGIN}/${project.id}`,
    ...(heroShot ? { image: `${ORIGIN}${heroShot.src}` } : {}),
    genre: project.tags,
    author: {
      "@type": "Organization",
      name: "Ultramonkeydog Studios",
      url: ORIGIN,
    },
    ...(project.demoUrl
      ? {
          applicationCategory: "Game",
          operatingSystem: "Web Browser",
        }
      : {}),
  });

  return page({
    slug: project.id,
    title: `${project.title} — Ultramonkeydog Studios`,
    description: project.description,
    accent,
    body: parts.join("\n"),
    crumbHref: "/#worlds",
    crumbLabel: "The work",
    pageClass: doorway ? `project-page project-page--${project.id}` : "",
    stylesheet: doorway ? "/assets/studio-project-v3.css" : "",
    ...(heroShot
      ? {
          ogImage: `${ORIGIN}${heroShot.src}`,
          ogImageAlt: heroShot.alt ?? heroShot.title,
          ogImageWidth: heroShot.width ?? 1280,
          ogImageHeight: heroShot.height ?? 757,
        }
      : {}),
    jsonLd,
  });
}

function playPage(projects) {
  const playable = projects.filter((project) => project.demoUrl && !["bone-league", "muttpit"].includes(project.id));
  const rest = projects
    .filter((project) => !project.demoUrl)
    .sort((a, b) => actionTier(a).rank - actionTier(b).rank);

  const parts = [];
  parts.push(`<p class="tier">PLAY NOW</p>`);
  parts.push(`<h1>Play something weird.</h1>`);
  const COUNT_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
  const playableCount = COUNT_WORDS[playable.length] ?? String(playable.length);
  parts.push(
    `<p class="lede">${playableCount} Ultramonkeydog ${playable.length === 1 ? "game runs" : "games run"} in a browser tab right now. ` +
      `These are playable portfolio proof, not a studio release announcement. ` +
      `The flagship worlds remain in development.</p>`,
  );

  for (const project of playable) {
    const accent = ACCENTS[project.accentColor] ?? "#f2b74c";
    parts.push(
      `<div class="card" style="border-left-color:${accent}">` +
        `<span class="state" style="color:${accent}">PLAYABLE NOW</span>` +
        `<h3>${esc(project.title)}</h3>` +
        `<p>${esc(project.description)}</p>` +
        `<p><a class="cta" style="background:${accent}" href="${esc(project.demoUrl)}">` +
        `${esc(project.demoLabel ?? "Play it")}</a>` +
        `<a class="cta cta--ghost" href="/${project.id}">What is this?</a></p>` +
        `</div>`,
    );
  }

  parts.push(`<details><summary>Earlier Lab experiments and archived games</summary><p>MUTTPIT was a two-day proof of the Lab, not an active studio campaign. Bone League is another smaller earlier project. Both remain documented without being promoted as the main work.</p><p><a href="/muttpit">MUTTPIT project record</a> · <a href="/bone-league">Bone League project record</a></p></details>`);
  parts.push(`<h2>Flagship and other work in development</h2>`);
  parts.push(
    `<p>These are real and in progress. They are listed here so the answer to ` +
      `"what else is there?" is a link instead of a rumour.</p>`,
  );
  parts.push(
    `<ul class="next">${rest
      .map(
        (project) =>
          `<li><a href="/${project.id}">${esc(project.title)}</a></li>`,
      )
      .join("")}</ul>`,
  );

  const leadShot = playable
    .flatMap((project) => (project.publicVisual.evidence ?? []).filter((item) => item.src))
    .find((item) => item.state === "PROMOTED_RUNTIME_GAMEPLAY");

  return page({
    slug: "play",
    title: "Play — Ultramonkeydog Studios",
    description:
      "Ultramonkeydog games you can play in a browser right now, plus everything else the studio is building.",
    accent: "#f2b74c",
    body: parts.join("\n"),
    ...(leadShot
      ? {
          ogImage: `${ORIGIN}${leadShot.src}`,
          ogImageAlt: leadShot.alt ?? leadShot.title,
          ogImageWidth: leadShot.width ?? 1280,
          ogImageHeight: leadShot.height ?? 757,
        }
      : {}),
    jsonLd: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Play — Ultramonkeydog Studios",
      url: `${ORIGIN}/play`,
      hasPart: playable.map((project) => ({
        "@type": "VideoGame",
        name: project.title,
        url: `${ORIGIN}/${project.id}`,
        applicationCategory: "Game",
        operatingSystem: "Web Browser",
      })),
    }),
  });
}

function pressPage(projects) {
  const inquiry = `mailto:${CONTACT}?subject=${encodeURIComponent("[UMD PRESS] Interview or assets")}&body=${encodeURIComponent("Hi Cody,\n\nMy outlet or project:\nStory or collaboration idea:\nAssets requested:\nTiming:\n")}`;
  const ids = ["savage-crown", "what-we-fed", "ghengis-mon", "fretfang", "saga-anxious-fluff"];
  const featured = ids
    .map((id) => projects.find((project) => project.id === id))
    .filter(Boolean);
  const parts = [
    `<header class="press-cover"><div><p class="press-eyebrow">CREATOR-OWNED / HUMAN-DIRECTED / PRESS KIT</p><h1>Cody Haring.<br><em>Ultramonkeydog<br>Studios.</em></h1><p class="press-deck">Same house, same mess.<br>Savage Crown has its teeth in me right now.</p><p class="lede">Still at home making cool shit — right now that's Savage Crown, a weird soul-and-grafts monster game. Guitar, songs and the other worlds below it. One person originates, builds, rejects and decides what earns release.</p><a class="cta" href="${esc(inquiry)}">Request an interview or assets ↗</a></div><figure><img src="/assets/studio-transformation-cover-v2.webp" width="1024" height="1536" alt="Studio cover illustration of a small creature transforming into a large bone-armored predator"><figcaption>AI-assisted studio illustration. Not gameplay.</figcaption></figure></header>`,
    `<section class="press-editorial"><div><p class="press-eyebrow">THE HUMAN / REUSABLE BIO</p><h2>Self-taught.<br>Independent.<br><em>Unusual by design.</em></h2></div><div><p>Cody Haring is a self-taught autistic creator and the founder of Ultramonkeydog Studios. He uses AI as a bridge across disciplines while retaining authorship, design, criticism and final authority.</p><p>His work draws from death-metal tension, underground-hip-hop recombination, creature obsession, RPGs, horror and family life. Weak beginnings can become feared; growth changes identity, actions and world response. Darkness leaves room for humor, tenderness, mystery and wonder.</p></div></section>`,
    `<section class="press-description"><p class="press-eyebrow">COPY YOU CAN USE / STUDIO DESCRIPTION</p><p>Ultramonkeydog Studios is Cody Haring’s privately owned studio for systems-heavy games, creature worlds, audio experiments and unusual software. Its signature is transformation with consequences, dark humor and human-directed production. Creative authority and original IP stay with the studio.</p></section>`,
    `<section class="press-stories"><p class="press-eyebrow">STORIES WORTH EXPLORING</p><h2>The work has its own story.</h2><ol><li><strong>Savage Crown.</strong> The main game right now: a soul builds a body from grafts and absorption, dies, and wakes in a new parallel reality carrying one graft from the life right before. Still in development at home; real device footage gates any gameplay claims, and tester interest is counted by the existing mailto subject, with no access promised.</li><li><strong>Music that becomes other things.</strong> The monkeydog writes original songs; VOIDWALKING is a finished animated film, and FRETFANG turns seven original songs into playable boss encounters.</li><li><strong>The other worlds.</strong> WHAT WE FED (bond or eat) and Ghengis Mon (creature-army warfare, recruit or devour) are supporting proof and context right now. Ghengis Mon's old captures are not examples of its approved new look.</li><li><strong>Independent tools.</strong> The studio builds its own software to cross coding, audio and visual disciplines. The creator directs the work; the private production systems are not available as public products.</li></ol></section>`,
    `<section class="press-projects"><p class="press-eyebrow">CURRENT WORK / NOT RELEASE ANNOUNCEMENTS</p><h2>Different worlds.<br>Distinct ambitions.</h2>`,
  ];
  for (const [index, project] of featured.entries()) {
    parts.push(
      `<article class="press-project" data-project="${esc(project.id)}"><span class="press-number">0${index + 1}</span><div><p class="press-eyebrow">${esc(project.id === "savage-crown" ? "FLAGSHIP / IN DEVELOPMENT" : project.id === "ghengis-mon" ? "CREATURE WARFARE / IN DEVELOPMENT" : "IN DEVELOPMENT")}</p><h3>${esc(project.title)}</h3></div><div><p>${esc(project.description)}</p><p class="limit">${esc(project.status)}</p><a href="/${esc(project.id)}">Project and current evidence ↗</a></div></article>`,
    );
  }
  parts.push(
    `</section><section id="original-music" class="press-audio"><p class="press-eyebrow">ORIGINAL MUSIC / ANIMATION</p><h2>the monkeydog.</h2><p>VOIDWALKING is an original cosmic-metal song and a completed animated film. The platform masters exist, but an official public video URL is not yet verified. <a href="/voidwalking">Film project and current status ↗</a></p><p>FRETFANG is a separate, internally playable rhythm-boss game using seven original songs. All its current visual art remains placeholder. <a href="/fretfang">FRETFANG project ↗</a></p></section><section id="monkeys-ear" class="press-audio"><p class="press-eyebrow">AUDIO / VALIDATION IN PROGRESS</p><h2>Monkey’s Ear.</h2><p>Audio modules and plugins in development. Voice/Vocal is the current validation candidate; the future integrated instrument is not a current release claim. A sample/capture deck — eight slots, 32-slice chop maps, live capture — joined the engine in December 2026, with deck behavior and chop maps recalling through preset and VST3 state in owner probes.</p><p class="limit">Automated build, state-reconstruction and sample-deck recall proof exists on development hosts. Windows VST3 host probes, REAPER save/reopen listening and stable-distribution evidence remain incomplete. No commercial release, audio-quality or latency claim is made here.</p></section>`,
  );
  parts.push(
    `<section class="press-editorial"><div><p class="press-eyebrow">INDEPENDENT BY DESIGN</p><h2>Original products.<br><em>Creative control.</em></h2></div><div><p>The studio’s path is original products, direct audience support, grants, credits and selective partnerships that preserve creative control. It is not offering consulting or custom client services. The private creation engine is not for sale or public access.</p><p>Paid roles, budgets and partnership terms require a separate explicit agreement. No compensation or revenue share is promised here.</p></div></section>`,
    `<section class="press-assets"><p class="press-eyebrow">OFFICIAL LINKS / CURRENT EVIDENCE</p><h2>Use the current work.</h2><p><strong>Studio identity art:</strong> <a href="/assets/studio-transformation-cover-v2.webp">Cover illustration</a> · <a href="/assets/studio-share-v3.png">1200 × 630 studio share card</a>. These are studio identity illustrations, not screenshots of a game.</p><p><strong>Game material:</strong> <a href="/savage-crown">Savage Crown</a> leads, and its visual-proof boundary is strict: no fake gameplay imagery, real captures only when they exist. <a href="/what-we-fed">WHAT WE FED</a> has its own boundary. <a href="/ghengis-mon">Ghengis Mon</a> has older Godot captures in its project record, but placeholder creature and cast visuals are being replaced with real textured 3D — do not present older images as the current approved look.</p><p><strong>Original music:</strong> <a href="/voidwalking">VOIDWALKING / the monkeydog</a> is a finished original music video with an official public upload still unverified. <a href="/fretfang">FRETFANG</a> is a rhythm-game pre-alpha; no current visual showcase is approved.</p><p>For current gameplay screenshots, approved high-resolution artwork, music assets or an interview, <a href="#press-inquiry">request the specific material</a>. Nothing on this page grants blanket reuse rights.</p><ul class="next"><li><a href="/">Studio homepage</a></li><li><a href="/follow">YouTube, TikTok and RSS</a></li><li><a href="https://monkeydog23.itch.io/">itch.io profile</a></li></ul></section>`,
    `<section id="press-inquiry" class="press-inquiry"><p class="press-eyebrow">ONE SPECIFIC CONVERSATION</p><h2>Interview, assets,<br><em>or an aligned opportunity?</em></h2><p>Tell Cody your outlet or project, the idea, the assets you need and the timing. A clear request is more useful than a vague collaboration offer.</p><p><a class="cta" href="${esc(inquiry)}">Request an interview or assets ↗</a></p><p class="limit">You choose what to share through your email app. No mailing-list enrollment. Do not send confidential material.</p></section>`,
  );
  return page({
    slug: "press",
    title: "Ultramonkeydog Studios Press Kit | Cody Haring",
    description:
      "Official press contacts and current projects for Ultramonkeydog Studios: Savage Crown first, original music by the monkeydog, and the other creature worlds.",
    accent: "#d8b475",
    crumbHref: "/press",
    crumbLabel: "Press kit",
    pageClass: "press-page",
    stylesheet: "/assets/studio-press-v2.css",
    body: parts.join("\n"),
  });
}

function sitemap(projects) {
  const today = new Date().toISOString().slice(0, 10);
  // Dispatch pages are dated records: their lastmod is the dispatch date the
  // archive owns, not the day a build happened to run.
  const dispatchDate = Object.fromEntries(
    DISPATCHES.map(([slug, , date]) => [slug, date]),
  );
  // Every archived dispatch is in the sitemap by construction.
  const entries = [
    { loc: `${ORIGIN}/`, priority: "1.0", changefreq: "weekly", lastmod: today },
    { loc: `${ORIGIN}/play`, priority: "0.9", changefreq: "weekly", lastmod: today },
    { loc: `${ORIGIN}/press`, priority: "0.7", changefreq: "monthly", lastmod: today },
    { loc: `${ORIGIN}/follow`, priority: "0.8", changefreq: "monthly", lastmod: today },
    { loc: `${ORIGIN}/dispatches`, priority: "0.8", changefreq: "weekly", lastmod: today },
    ...DISPATCHES.map(([slug]) => ({
      loc: `${ORIGIN}/dispatches/${slug}`,
      priority: "0.9",
      changefreq: "monthly",
      lastmod: dispatchDate[slug] ?? today,
    })),
    ...projects
      .slice()
      .sort((a, b) => actionTier(a).rank - actionTier(b).rank)
      .map((project) => ({
        loc: `${ORIGIN}/${project.id}`,
        priority: actionTier(project).priority,
        changefreq: "weekly",
        lastmod: today,
      })),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (entry) =>
      `  <url>\n    <loc>${entry.loc}</loc>\n    <lastmod>${entry.lastmod}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`,
  )
  .join("\n")}
</urlset>
`;
}

/**
 * Static front-door payload.
 *
 * The React front door at "/" renders its copy client-side, so a non-JS
 * crawler sees an empty document. This payload is the same public claim set
 * (src/data.ts + the front door's own presentation copy) emitted as plain
 * HTML inside #root. On hydration createRoot().render() replaces the
 * container wholesale, so the interactive front door is untouched.
 */
function homeStaticBody(projects) {
  const byId = Object.fromEntries(projects.map((project) => [project.id, project]));
  const flagship = ["savage-crown", "what-we-fed", "saga-anxious-fluff", "ghengis-mon"]
    .map((id) => byId[id])
    .filter(Boolean);
  const rest = projects.filter(
    (project) => !FLAGSHIP_DOORWAYS[project.id] && project.id !== "muttpit" && project.id !== "bone-league",
  );
  const playable = projects.filter((project) => project.demoUrl && !["bone-league", "muttpit"].includes(project.id));

  const flagshipCards = flagship
    .map((project) => {
      const doorway = FLAGSHIP_DOORWAYS[project.id];
      return `<article class="sfd-world">
        <p class="sfd-lane">${doorway.number} / ${esc(doorway.lane)}</p>
        <h3>${esc(project.title)}</h3>
        <p class="sfd-hook">${esc(doorway.hook)}</p>
        <p>${esc(doorway.direction)}</p>
        <p><a href="/${project.id}">Enter ${esc(project.title)}</a></p>
      </article>`;
    })
    .join("\n");

  const restCards = rest
    .map(
      (project) => `<article class="sfd-project">
        <h3><a href="/${project.id}">${esc(project.title)}</a></h3>
        <p>${esc(project.description)}</p>
        <p class="sfd-state">${esc(project.status)}</p>
      </article>`,
    )
    .join("\n");

  const playableCards = playable
    .map(
      (project) => `<li><a href="${esc(project.demoUrl)}">${esc(project.demoLabel ?? "Play it")} — ${esc(project.title)}</a></li>`,
    )
    .join("\n");

  return `<div class="sfd">
<style>
.sfd{max-width:920px;margin:0 auto;padding:24px 20px 64px;color:#e9e3d6;background:#060608;
  font:16px/1.6 ui-sans-serif,system-ui,"Segoe UI",Helvetica,Arial,sans-serif}
.sfd a{color:#f2b74c}.sfd-nav{display:flex;flex-wrap:wrap;gap:14px;align-items:baseline;
  padding-bottom:14px;border-bottom:1px solid #241f2e}
.sfd-nav strong{letter-spacing:.04em}.sfd-nav a{text-decoration:none}
.sfd section{margin:38px 0}.sfd h1{font-size:clamp(2rem,6vw,3rem);line-height:1.05;margin:.2em 0}
.sfd h2{font-size:.85rem;letter-spacing:.22em;text-transform:uppercase;color:#9b93a6;margin:0 0 14px}
.sfd h3{margin:0 0 6px}.sfd-hook{color:#f2b74c;font-weight:700}
.sfd-lane{font:700 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.18em;color:#9b93a6}
.sfd-state{font:600 11px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.12em;
  text-transform:uppercase;color:#9b93a6}
.sfd-worlds{display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}
.sfd-world,.sfd-project{border:1px solid #241f2e;border-radius:3px;padding:16px;background:#0b0a10}
.sfd ul{padding-left:1.1em}.sfd footer{margin-top:48px;padding-top:18px;border-top:1px solid #241f2e;
  color:#9b93a6;font-size:.86rem}
</style>
<header class="sfd-nav">
  <strong>Ultramonkeydog Studios</strong>
  <nav aria-label="Primary navigation">
    <a href="/savage-crown">SAVAGE CROWN</a>
    <a href="/play">Play</a>
    <a href="/dispatches">Dispatches</a>
    <a href="/press">Press</a>
    <a href="/follow">Follow</a>
  </nav>
</header>
<main id="main">
  <section aria-label="Studio introduction">
    <p class="sfd-lane">Independent art. Strange software. Human direction.</p>
    <h1>We make weird things that bite back.</h1>
    <p>Still at home making cool shit. Right now that&rsquo;s Savage Crown, my weird soul-and-grafts monster game. Guitar and songs below it, other worlds after that.</p>
    <p>Same house, same mess — Savage Crown&rsquo;s just the one with its teeth in me right now. It&rsquo;s still being made, so no fake screenshots and no release promises here.</p>
    <p><a href="/savage-crown">See Savage Crown</a> &middot; <a href="#worlds">Explore the worlds</a> &middot; <a href="/play">Play something weird</a></p>
  </section>
  <section aria-label="Current studio focus">
    <h2>The main game right now &middot; In development</h2>
    <h3>SAVAGE CROWN. Die. Keep one graft.</h3>
    <p>You&rsquo;re a soul building a body out of grafts and whatever you absorb. When you die, the soul wakes in a new parallel reality carrying one graft from the life right before — not the whole body. Just enough to remember.</p>
    <p>${esc(TESTER_FUNNEL.ask)}</p><p><a href="/savage-crown">See Savage Crown</a> &middot; <a href="${esc(testerMailto())}">Raise a hand for the January closed test</a> (interest, not a guaranteed spot; 14 days opted in) &middot; <a href="/dispatches/everything-has-its-place">Latest dispatch, Dec 26</a> &middot; <a href="/follow">Follow by RSS</a></p><p>${esc(TESTER_FUNNEL.aggregateNote)}</p><p>${esc(TESTER_FUNNEL.freshnessNote)}</p>
    <ul>
      <li><a href="/what-we-fed">WHAT WE FED</a> — Bond with a creature. Or eat it. Live with the choice.</li>
      <li><a href="/ghengis-mon">GHENGIS MON</a> — Still here, still strange: warbands, devouring, armies that riot. Just not the front door right now.</li>
      <li><a href="/voidwalking">THE MONKEYDOG / VOIDWALKING</a> — The film is finished. The public music-video upload is separate.</li>
    </ul>
  </section>
  <section id="worlds" aria-label="Flagship worlds">
    <h2>The work.</h2>
    <p>Savage Crown leads; the rest is proof and context. Every one of them is still being made — the records below say exactly what exists and what does not.</p>
    <div class="sfd-worlds">
${flagshipCards}
    </div>
  </section>
  <section aria-label="More studio projects">
    <h2>Other frequencies.</h2>
    <div class="sfd-worlds">
${restCards}
    </div>
  </section>
  <section aria-label="Playable browser prototypes">
    <h2>Play something weird.</h2>
    <p>Playable portfolio proof that runs in a browser tab right now — no install, no account. Savage Crown and the bigger worlds remain in development; earlier experiments (Bone League, MUTTPIT) stay in the archive, not the front door.</p>
    <ul>
${playableCards}
    </ul>
    <p><a href="/play">Everything playable</a> &middot; <a href="/dispatches">Read the studio dispatches</a> &middot; <a href="/follow">Follow by RSS</a></p>
  </section>
  <section aria-label="Press and contact">
    <h2>Same house. Work you can inspect.</h2>
    <p>If you found me through the guitar and the songs: still me, still at home. The games just got bigger, and the records here say what is real and what is not finished yet.</p>
    <p><a href="/press">Press kit and reusable bio</a> &middot; <a href="mailto:${CONTACT}">${CONTACT}</a></p>
  </section>
</main>
<footer>
  <p>Ultramonkeydog Studios — creator-owned, directed by Cody Haring.</p>
  <p><a href="/press">Press kit</a> &middot; <a href="/follow">Follow the studio</a> &middot; <a href="${esc(ITCH)}">itch.io</a> &middot; <a href="${esc(GITHUB_PROFILE)}">GitHub</a> &middot; <a href="/feed.xml">RSS</a></p>
</footer>
</div>`;
}

/** Home-page structured data: Organization + every showcased project. */
function homeJsonLd(projects) {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${ORIGIN}/#organization`,
        name: "Ultramonkeydog Studios",
        url: `${ORIGIN}/`,
        description:
          "Creator-owned independent studio for systems-heavy games, creature worlds, audio experiments and unusual software. Created and directed by Cody Haring.",
        founder: { "@type": "Person", name: "Cody Haring" },
        sameAs: [
          "https://www.youtube.com/channel/UC83dR856mxiUy1JUDPqsU3w",
          "https://www.tiktok.com/@supermonkeydog",
          ITCH,
          GITHUB_PROFILE,
        ],
      },
      {
        "@type": "ItemList",
        name: "Ultramonkeydog Studios projects",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": project.demoUrl ? "VideoGame" : "CreativeWork",
            name: project.title,
            description: project.description,
            url: `${ORIGIN}/${project.id}`,
            genre: project.tags,
            author: { "@id": `${ORIGIN}/#organization` },
            ...(project.demoUrl
              ? { applicationCategory: "Game", operatingSystem: "Web Browser" }
              : {}),
          },
        })),
      },
    ],
  };
  return JSON.stringify(graph);
}

/** llms.txt — the dense machine-readable front door (llmstxt.org). */
function llmsTxt(projects) {
  const byId = Object.fromEntries(projects.map((project) => [project.id, project]));
  const playable = projects.filter((project) => project.demoUrl && !["bone-league", "muttpit"].includes(project.id));
  const line = (project) =>
    `- [${project.title}](${ORIGIN}/${project.id}): ${project.description}`;
  return `# Ultramonkeydog Studios

> Still at home making cool shit. Right now that's Savage Crown, a weird soul-and-grafts monster game: a soul builds a body from grafts and absorption, dies, and wakes in a new parallel reality carrying one graft from the life right before. Guitar, songs and the other worlds below it. Honest project records say what is proven and what is not.

Savage Crown is the main game right now (2026-12-22); other projects are supporting proof, context, or archive unless Cody reopens them. Playable browser proof runs free at ${ORIGIN}/play. Each project page separates current evidence from unfinished work. January closed test: aiming for a Google Play closed test needing at least 12 testers opted in for 14 straight days, recruiting 16-20 Android players. Tester interest: mailto ${CONTACT} with subject "[UMD STUDIO] Savage Crown tester interest" — interest, not guaranteed access, demo, or date. Latest dispatch: ${ORIGIN}/dispatches/everything-has-its-place (2026-12-26). ${TESTER_FUNNEL.aggregateNote} ${TESTER_FUNNEL.freshnessNote}

Key facts:

- Creator-owned and human-directed; AI assists production under Cody Haring's direction and final authority.
- Playable browser prototypes need no install or account.
- Project records carry proof states and explicit limitations, not release hype.

## Playable in the browser right now

${playable.map(line).join("\n")}

## Flagship and in-development games

${["savage-crown", "what-we-fed", "ghengis-mon", "saga-anxious-fluff", "fretfang"].map((id) => (byId[id] ? line(byId[id]) : "")).filter(Boolean).join("\n")}

## Music and film

${byId["voidwalking"] ? line(byId["voidwalking"]) : ""}

## Studio

- [Press kit](${ORIGIN}/press): Founder bio, reusable studio description, official links and asset requests.
- [Follow the studio](${ORIGIN}/follow): YouTube, TikTok, itch.io and a direct RSS feed with no signup.
- [Studio dispatches](${ORIGIN}/dispatches): Design essays on creature systems, growth, and human direction.
- [Play hub](${ORIGIN}/play): Everything playable in a browser tab right now.

## External

- [itch.io](${ITCH}): Projects and playable releases when available.
- [GitHub](${GITHUB_PROFILE}): Public source and studio repositories.

## Optional

- [RSS feed](${ORIGIN}/feed.xml): Machine-readable studio dispatches.
- [sitemap.xml](${ORIGIN}/sitemap.xml): Every public route on this site.
`;
}

/** llms-full.txt — the same claims in full, for models that want everything. */
function llmsFullTxt(projects) {
  const projectSections = projects
    .slice()
    .sort((a, b) => actionTier(a).rank - actionTier(b).rank)
    .map((project) => {
      const lines = [`### ${project.title}`, "", project.description, "", `Status: ${project.status}.`];
      if (project.demoUrl) lines.push("", `Play it: ${project.demoUrl}`);
      if (project.systemsUnderTheHood?.length) {
        lines.push("", "Systems:");
        for (const system of project.systemsUnderTheHood) lines.push(`- ${system}`);
      }
      lines.push("", `Project record: ${ORIGIN}/${project.id}`);
      return lines.join("\n");
    })
    .join("\n\n");
  return `# Ultramonkeydog Studios — full site summary

Ultramonkeydog Studios is Cody Haring's home studio. Savage Crown leads right now (2026-12-22): a soul-and-grafts monster game where death wakes the soul in a new parallel reality with one graft carried over. Guitar, songs and the other worlds are supporting proof and context. Every public claim stops where the evidence stops. Playable browser proof runs free at ${ORIGIN}/play with no install or account.

Contact: ${CONTACT}
Press kit: ${ORIGIN}/press
Follow: ${ORIGIN}/follow (YouTube, TikTok, itch.io, RSS)
Dispatches: ${ORIGIN}/dispatches

## Projects

${projectSections}

## Boundaries

In-development projects are records, not release announcements. Playable builds are portfolio proof, not studio release claims. State labels on this site are copied from the studio's project record, including the parts that are not finished.
`;
}

/**
 * Close the CSR blind spot on "/": inject the static front-door claim set and
 * the Organization/ItemList structured data into the built index.html.
 */
function injectHomeSeo(projects) {
  const indexPath = path.join(DIST, "index.html");
  let html = fs.readFileSync(indexPath, "utf8");
  if (!html.includes('<div id="root"></div>')) {
    throw new Error("discovery-spine: dist/index.html lost its #root mount; refusing to inject");
  }
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${homeStaticBody(projects)}</div>`,
  );
  if (SITE_VERIFICATION && !html.includes("google-site-verification")) {
    html = html.replace(
      "<title>",
      `<meta name="google-site-verification" content="${esc(SITE_VERIFICATION)}">\n    <title>`,
    );
  }
  html = html.replace(
    "</head>",
    `  <script type="application/ld+json">${homeJsonLd(projects)}</script>\n  </head>`,
  );
  fs.writeFileSync(indexPath, html, "utf8");
}

function notFoundPage() {
  return page({
    slug: "404",
    title: "Page not found — Ultramonkeydog Studios",
    description: "This URL is not part of the public studio record. The front door, playable work and project records are one click away.",
    accent: "#f2b74c",
    crumbHref: "/",
    crumbLabel: "Studio",
    body: `<p class="tier">404 / NOT A PUBLIC RECORD</p>
<h1>Nothing lives at this address.</h1>
<p class="lede">The page you asked for is not part of the public studio record. It may have moved, or it never existed.</p>
<p><a class="cta" href="/">Back to the front door</a><a class="cta cta--ghost" href="/play">Play something weird</a></p>
<h2>Public doorways</h2>
<ul class="next"><li><a href="/savage-crown">SAVAGE CROWN</a></li><li><a href="/dispatches">Studio dispatches</a></li><li><a href="/press">Press kit</a></li><li><a href="/follow">Follow the studio</a></li></ul>`,
  })
    .replace(
      'content="index, follow, max-image-preview:large, max-snippet:-1"',
      'content="noindex"',
    );
}

function writePage(slug, html) {
  const dir = path.join(DIST, slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html, "utf8");
}

async function main() {
  if (!fs.existsSync(DIST)) {
    console.error(
      "discovery-spine: dist/ not found — run the Vite build first.",
    );
    process.exit(1);
  }

  const { PROJECTS_DATA, SAVAGE_TESTER_FUNNEL, BOX_FRONT_DOOR: BOX } = await loadProjectData();
  TESTER_FUNNEL = SAVAGE_TESTER_FUNNEL;
  BOX_FRONT_DOOR = BOX;
  const written = [];
  writePage("dispatches/everything-has-its-place", dec26Dispatch());
  written.push("/dispatches/everything-has-its-place");
  writePage("dispatches/still-at-home-still-moving", dec22Dispatch());
  written.push("/dispatches/still-at-home-still-moving");
  writePage("dispatches/the-reflection-catches-up", reflectionDispatch());
  written.push("/dispatches/the-reflection-catches-up");
  writePage("dispatches/victory-should-open-the-market", marketFlowDispatch());
  written.push("/dispatches/victory-should-open-the-market");
  writePage("dispatches/a-monster-should-not-borrow-a-human-skeleton", bodyPlanDispatch());
  fs.mkdirSync(path.join(DIST, "media"), { recursive: true });
  fs.writeFileSync(path.join(DIST, "media/creature-body-plan-motion-test.txt"), bodyPlanTestText(), "utf8");
  written.push("/dispatches/a-monster-should-not-borrow-a-human-skeleton", "/media/creature-body-plan-motion-test.txt");
  writePage("dispatches/before-the-first-frame-there-was-a-song", voidwalkingDispatch());
  written.push("/dispatches/before-the-first-frame-there-was-a-song");
  writePage("dispatches/the-first-second-has-teeth", firstSecondDispatch());
  written.push("/dispatches/the-first-second-has-teeth");
  writePage("follow", followPage());
  writePage("dispatches/silhouette-before-surface-editor-copy", silhouetteEditorCopy());
  fs.writeFileSync(path.join(DIST, "media/silhouette-before-surface-editor-copy.txt"), silhouetteEditorText(), "utf8");
  writePage("dispatches/keep-the-strange-in-your-feed", followDispatch());
  fs.writeFileSync(path.join(DIST, "feed.xml"), dispatchFeed(), "utf8");
  written.push("/follow", "/dispatches/silhouette-before-surface-editor-copy", "/media/silhouette-before-surface-editor-copy.txt", "/dispatches/keep-the-strange-in-your-feed", "/feed.xml");
  writePage("dispatches/silhouette-before-surface", silhouetteGuide());
  written.push("/dispatches/silhouette-before-surface");
  writePage("dispatches", dispatchIndex());
  written.push("/dispatches");
  writePage("dispatches/pick-your-strange", visitorDispatch());
  written.push("/dispatches/pick-your-strange");

  writePage("play", playPage(PROJECTS_DATA));
  written.push("/play");

  writePage("press", pressPage(PROJECTS_DATA));
  written.push("/press");


  writePage(
    "dispatches/the-pit-keeps-receipts",
    receiptsDispatch(PROJECTS_DATA),
  );
  written.push("/dispatches/the-pit-keeps-receipts");

  writePage(
    "dispatches/the-machine-stays-private",
    privateEngineDispatch(),
  );
  written.push("/dispatches/the-machine-stays-private");

  writePage(
    "dispatches/a-monster-should-survive-as-a-shadow",
    silhouetteDispatch(),
  );
  written.push("/dispatches/a-monster-should-survive-as-a-shadow");

  writePage("dispatches/a-level-up-should-change-the-question", growthDispatch());
  written.push("/dispatches/a-level-up-should-change-the-question");

  for (const project of PROJECTS_DATA) {
    writePage(project.id, projectPage(project, PROJECTS_DATA));
    written.push(`/${project.id}`);
  }

  injectHomeSeo(PROJECTS_DATA);
  written.push("/");
  fs.writeFileSync(path.join(DIST, "llms.txt"), llmsTxt(PROJECTS_DATA), "utf8");
  fs.writeFileSync(
    path.join(DIST, "llms-full.txt"),
    llmsFullTxt(PROJECTS_DATA),
    "utf8",
  );
  written.push("/llms.txt", "/llms-full.txt");

  fs.writeFileSync(path.join(DIST, "404.html"), notFoundPage(), "utf8");
  written.push("/404.html");

  fs.writeFileSync(
    path.join(DIST, "sitemap.xml"),
    sitemap(PROJECTS_DATA),
    "utf8",
  );
  written.push("/sitemap.xml");

  console.log(
    `discovery-spine: ${written.length} public URLs\n  ${written.join("\n  ")}`,
  );
}

main().catch((error) => {
  console.error("discovery-spine failed:", error);
  process.exit(1);
});
