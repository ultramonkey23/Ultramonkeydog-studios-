/** @license SPDX-License-Identifier: Apache-2.0 */
import { lazy, Suspense, useState } from "react";
import { ArrowDown, ArrowUpRight, Check, Copy } from "lucide-react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { BOX_FRONT_DOOR, PROJECTS_DATA, SAVAGE_TESTER_FUNNEL, savageTesterMailto } from "./data";
import { STUDIO_SIGNALS } from "./data/studioSignals";
import type { Project } from "./types";
import ProjectCard from "./components/ProjectCard";
import "./studio-cover.css";

const BoxArena = lazy(() => import("./components/BoxArena"));
const MethodGrid = lazy(() => import("./components/MethodGrid"));
const email = "haringcody@gmail.com";
const worlds = [
  {
    id: "savage-crown",
    chapter: "01",
    line: "Die. Keep one graft. Wake up somewhere else.",
    promise:
      "You are a soul building a body out of grafts and what you absorb. Death is not a reset and it is not a fresh start from nothing: one graft from the life right before crosses into the next reality with you.",
    cue: "MUTATION / CONSEQUENCE",
    type: "Flagship · in development",
  },
  {
    id: "what-we-fed",
    chapter: "02",
    line: "Hunger is a choice. So is attachment.",
    promise:
      "A wondrous, mythic creature RPG built around Bond vs Eat: what you keep, what you consume, and what you become.",
    cue: "HUNGER / BOND",
    type: "Creature RPG · in development",
  },
  {
    id: "saga-anxious-fluff",
    chapter: "03",
    line: "Wonder deserves depth.",
    promise:
      "A family-facing creature-growth RPG dedicated to Cody’s son. Tenderness, strange creatures and deep progression belong in the same world.",
    cue: "TENDERNESS / DEPTH",
    type: "Long-horizon project · early build",
  },
  {
    id: "ghengis-mon",
    chapter: "04",
    line: "Every empire begins as an egg.",
    promise:
      "A creature warfare roguelite across five continents: command the War Market with brutal recruit-or-devour choices, spark autonomous army riots, and face a living world that remembers every grudge.",
    cue: "WARFARE / DEVOUR",
    type: "Creature warfare · in development",
  },
];
const testerUrl = savageTesterMailto(email);
const contactUrl = `mailto:${email}?subject=${encodeURIComponent("[UMD STUDIO] A specific idea")}&body=${encodeURIComponent("Hi Cody,\n\nI’m interested in:\nMy idea or question:\nRelevant link (optional):\nTiming (if relevant):\n")}`;

function WorldRecord({
  project,
  chapter,
  line,
  promise,
  cue,
  type,
}: {
  project: Project;
  chapter: string;
  line: string;
  promise: string;
  cue: string;
  type: string;
}) {
  return (
    <article className={`world-record world-record--${project.id}`}>
      <div className="world-record__rail">
        <span>{chapter}</span>
        <span>{cue}</span>
      </div>
      <div className="world-record__name">
        <p className="cover-kicker">{type}</p>
        <h3>{project.title}</h3>
        <a href={`/${project.id}`} className="cover-text-link">
          Enter the project <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="world-record__story">
        <h4>{line}</h4>
        <p>{promise}</p>
        {project.id === "saga-anxious-fluff" && (
          <p className="world-record__boundary">
            Sensory-aware design is an intent. Accessibility outcomes remain
            untested.
          </p>
        )}
        <details className="cover-detail">
          <summary>
            What exists &amp; what remains unproved{" "}
            <span aria-hidden="true">+</span>
          </summary>
          <ProjectCard project={project} />
        </details>
      </div>
    </article>
  );
}

export default function App() {
  const [copied, setCopied] = useState(false);
  const [showBox, setShowBox] = useState(false);
  const [showProof, setShowProof] = useState(false);
  const fretfang = PROJECTS_DATA.find((p) => p.id === "fretfang")!;
  const film = PROJECTS_DATA.find((p) => p.id === "voidwalking")!;
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }
  return (
    <div className="cover-site">
      <a className="cover-skip" href="#main">
        Skip to the work
      </a>
      <header className="cover-nav">
        <a
          href="/"
          className="cover-wordmark"
          aria-label="Ultramonkeydog Studios home"
        >
          <span>ULTRAMONKEYDOG</span>
          <small>STUDIOS / CODY HARING</small>
        </a>
        <nav aria-label="Primary navigation">
          <a href="/savage-crown" className="cover-nav__play">
            Savage Crown
          </a>
          <a href="#worlds">Games</a>
          <a href="#box-o-battles">Box o&rsquo; Battles</a>
          <a href="#studio-sound">Music &amp; audio</a>
          <a href="/follow">Follow</a>
          <a href="#cody">The human</a>
          <a href="#contact">
            Get in touch <ArrowUpRight size={14} />
          </a>
          <a href="/press" className="cover-nav__press">
            Press kit
          </a>
        </nav>
      </header>
      <main id="main">
        <section className="studio-cover" aria-labelledby="studio-title">
          <div className="studio-cover__copy">
            <p className="cover-kicker">
              Independent art. Strange software. Human direction.
            </p>
            <h1 id="studio-title">
              <span className="cover-title__setup">We make</span>
              <span className="cover-title__weird">weird</span>
              <span className="cover-title__things">things</span>
              <span className="cover-title__bite">that bite back.</span>
            </h1>
            <p className="studio-cover__intro">
              Still at home making cool shit. Right now that&rsquo;s{" "}
              <a href="/savage-crown">Savage Crown</a>, my weird soul-and-grafts
              monster game. Guitar and songs below it, other worlds after that.
            </p>
            <div className="studio-cover__actions" aria-label="Ways to enter the studio">
              <a href="/savage-crown" className="cover-action">
                See Savage Crown <ArrowUpRight size={18} />
              </a>
              <a href="#worlds" className="cover-text-link">
                Explore the worlds <ArrowDown size={18} />
              </a>
              <a href={testerUrl} className="cover-text-link">
                Raise a hand to test <ArrowUpRight size={18} />
              </a>
            </div>
            <p className="studio-cover__note">
              Same house, same mess — Savage Crown&rsquo;s just the one with its
              teeth in me right now. It&rsquo;s still being made, so no fake
              screenshots and no release promises here.
            </p>
          </div>
          <figure className="studio-cover__art">
            <picture>
              <source
                type="image/webp"
                srcSet="/assets/studio-transformation-cover-v2.webp"
              />
              <img
                src="/assets/studio-transformation-cover-v2.png"
                width="1024"
                height="1536"
                fetchPriority="high"
                alt="Studio illustration: a small vulnerable creature transforms into a large bone-armored predator, retaining its asymmetric eye and hooked snout."
              />
            </picture>
            <figcaption>
              STUDIO COVER STUDY / AI-ASSISTED ILLUSTRATION / NOT GAMEPLAY
            </figcaption>
          </figure>
          <div className="studio-cover__edge" aria-hidden="true">
            <span>SMALL BEGINNINGS</span>
            <span>STRANGE CONSEQUENCES</span>
          </div>
        </section>
        <section className="cover-live cover-current" aria-labelledby="current-title">
          <div className="cover-live__copy">
            <p className="cover-kicker">The main game right now · In development</p>
            <h2 id="current-title">
              SAVAGE CROWN.
              <br />
              <em>Die. Keep one graft.</em>
            </h2>
            <p>
              You&rsquo;re a soul, not a hero with a sword. You build a body out
              of grafts and whatever you absorb, fight in it, and when you die
              the soul wakes up in a new reality carrying one graft from the
              life right before. Not the whole body. Just enough to remember.
            </p>
            <p className="cover-live__note">
              Latest signal · {STUDIO_SIGNALS[0].date}: {STUDIO_SIGNALS[0].title}.{" "}
              <a href="/dispatches/everything-has-its-place">Read the dispatch</a>
            </p>
            <a className="cover-action" href="/savage-crown">
              See Savage Crown <ArrowUpRight size={18} />
            </a>{" "}
            <a className="cover-text-link" href={testerUrl}>
              Raise a hand to test it <ArrowUpRight size={18} />
            </a>
            <p className="cover-live__note">
              Still being made at home · No public demo yet · Tester interest is
              interest, not a guaranteed spot — or follow by{" "}
              <a href="/follow">RSS</a> and I&rsquo;ll holler when there&rsquo;s
              real footage.
            </p>
          </div>
          <div className="cover-current__routes" aria-label="Other active studio work">
            <a className="cover-current__route" href="/what-we-fed">
              <span>CREATURE RPG</span>
              <strong>WHAT WE FED</strong>
              <small>Bond with a creature. Or eat it. Live with the choice.</small>
            </a>
            <a className="cover-current__route" href="/ghengis-mon">
              <span>CREATURE WARFARE</span>
              <strong>GHENGIS MON</strong>
              <small>Still here, still strange — warbands, devouring, armies that riot. Just not the front door right now.</small>
            </a>
            <a className="cover-current__route" href="/voidwalking">
              <span>ORIGINAL MUSIC & FILM</span>
              <strong>THE MONKEYDOG</strong>
              <small>VOIDWALKING is finished. The public music-video upload is separate.</small>
            </a>
          </div>
        </section>
        <section className="cover-live cover-current" aria-labelledby="tester-title">
          <div className="cover-live__copy">
            <p className="cover-kicker">{SAVAGE_TESTER_FUNNEL.windowLabel}</p>
            <h2 id="tester-title">{SAVAGE_TESTER_FUNNEL.headline}</h2>
            <p>{SAVAGE_TESTER_FUNNEL.ask}</p>
            <ul>
              {SAVAGE_TESTER_FUNNEL.commitments.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a className="cover-action" href={testerUrl}>
              Raise a hand for January <ArrowUpRight size={18} />
            </a>{" "}
            <a className="cover-text-link" href="/follow">
              Or follow by RSS <ArrowUpRight size={18} />
            </a>
            <p className="cover-live__note">{SAVAGE_TESTER_FUNNEL.boundary}</p>
            <p className="cover-live__note">{SAVAGE_TESTER_FUNNEL.footageNote}</p>
            <p className="cover-live__note">{SAVAGE_TESTER_FUNNEL.aggregateNote}</p>
            <p className="cover-live__note">{SAVAGE_TESTER_FUNNEL.freshnessNote}</p>
          </div>
          <div className="cover-current__routes" aria-label="What testing Savage Crown asks of you">
            <a className="cover-current__route" href="/savage-crown">
              <span>01 / THE GAME</span>
              <strong>SAVAGE CROWN</strong>
              <small>A soul, a grafted body, one graft carried through death. Combat and buildcraft first; onboarding is what your confusion reports fix.</small>
            </a>
            <a className="cover-current__route" href="/dispatches/everything-has-its-place">
              <span>02 / THE RECORD</span>
              <strong>LATEST DISPATCH</strong>
              <small>What actually landed by Dec 26, what is still jank, and what footage is still owed.</small>
            </a>
            <a className="cover-current__route" href="/play">
              <span>03 / PROOF YOU CAN TOUCH</span>
              <strong>PLAY WHAT IS LIVE</strong>
              <small>Browser-playable portfolio proof while Savage Crown has no public demo.</small>
            </a>
          </div>
        </section>
        <section id="box-o-battles" className="cover-box-front" aria-labelledby="box-title">
          <div className="cover-box-front__copy">
            <p className="cover-kicker">{BOX_FRONT_DOOR.kicker}</p>
            <h2 id="box-title">
              Who wins when<br />
              <em>the rules matter?</em>
            </h2>
            <p>{BOX_FRONT_DOOR.intro}</p>
            <p className="cover-live__note">{BOX_FRONT_DOOR.method}</p>
            <p className="cover-live__note">{BOX_FRONT_DOOR.corpus.note}</p>
            <div className="cover-box-front__actions">
              <button
                type="button"
                className="cover-action"
                onClick={() => setShowBox((v) => !v)}
                aria-expanded={showBox}
                aria-controls="box-arena"
              >
                {showBox ? "Close the fight room" : "Enter Box o’ Battles"} <ArrowUpRight size={18} />
              </button>
              <a className="cover-text-link" href="#box-promise">
                How a matchup works <ArrowDown size={18} />
              </a>
            </div>
          </div>
          <aside id="box-promise" className="cover-box-casefile" aria-label="Box o Battles archive fight, Darth Vader versus Movie Sauron">
            <img className="cover-box-casefile__art" src="/assets/box/box-keyart-v1_0.png" alt="" aria-hidden="true" />
            <div className="cover-box-casefile__mast">
              <span>{BOX_FRONT_DOOR.archive.mast[0]}</span><strong>{BOX_FRONT_DOOR.archive.mast[1]}</strong><span>{BOX_FRONT_DOOR.archive.mast[2]}</span>
            </div>
            <div className="cover-box-casefile__fighters">
              <div className="cover-box-casefile__fighter cover-box-casefile__fighter--vader">
                <small>60 METRES · RED LINE</small><strong>DARTH<br />VADER</strong><em>THE CUT</em>
              </div>
              <div className="cover-box-casefile__versus" aria-hidden="true">VS</div>
              <div className="cover-box-casefile__fighter cover-box-casefile__fighter--sauron">
                <small>RING-BEARER · BLACK STONE</small><strong>MOVIE<br />SAURON</strong><em>THE RETURN</em>
              </div>
            </div>
            <p className="cover-box-casefile__ruling">{BOX_FRONT_DOOR.archive.ruling}</p>
            <p className="cover-box-casefile__disclosure">{BOX_FRONT_DOOR.archive.disclosure}</p>
            <p className="cover-box-casefile__disclosure cover-box-casefile__disclosure--borrowed">{BOX_FRONT_DOOR.archive.borrowed}</p>
            <div className="cover-box-casefile__footer">
              <span>MAKE YOUR CALL. THEN SEE THE PATH THAT HOLDS.</span>
              <button type="button" className="cover-box-casefile__button" onClick={() => setShowBox(true)}>Open the fight room <ArrowUpRight size={16} /></button>
            </div>
          </aside>
          {showBox && (
            <div id="box-arena" className="cover-box-front__arena">
              <Suspense fallback={<p className="cover-box-front__loading">Opening the fight room…</p>}>
                <BoxArena />
              </Suspense>
            </div>
          )}
        </section>
        <section id="grow-teeth" className="cover-manifesto" aria-labelledby="campaign-title">
          <p className="cover-kicker">What connects the work</p>
          <h2 id="campaign-title">Grow teeth.<br /><em>Keep a heart.</em></h2>
          <div>
            <p>A creature should become something. Not just get bigger.</p>
            <p>Savage Crown, WHAT WE FED and Ghengis Mon all explore that differently: creatures that change anatomy, choices, relationships and what the world does in return.</p>
            <p>The creatures can be ridiculous, beautiful, frightening or worth protecting. Anime, horror, deep RPG systems and a taste for weird combinations all have room here.</p>
            <p>Music has its own place, too: original songs by the monkeydog, animated films like VOIDWALKING, and rhythm-combat experiments like FRETFANG. The bigger games are still in development.</p>
            <a className="cover-action" href="/savage-crown">See Savage Crown <ArrowUpRight size={18} /></a>
            <a className="cover-text-link" href="/dispatches">Browse the studio dispatches <ArrowUpRight size={18} /></a>
            <a className="cover-text-link" href="/follow">Follow by RSS <ArrowUpRight size={18} /></a>
          </div>
        </section>
        <section className="cover-manifesto" aria-labelledby="manifesto-title">
          <p className="cover-kicker">The shared obsession</p>
          <h2 id="manifesto-title">
            Growth should change
            <br />
            <em>more than the numbers.</em>
          </h2>
          <div>
            <p>
              New anatomy. New verbs. A world that reacts differently. The
              studio’s worlds are built around transformation with consequences.
            </p>
            <p>
              Horror can carry wonder. A monster can be tender. Deep systems can
              have a sense of humor.
            </p>
          </div>
        </section>
        <section
          id="worlds"
          className="cover-worlds"
          aria-labelledby="worlds-title"
        >
          <div className="cover-section-head">
            <p className="cover-kicker">Different worlds. One human’s taste.</p>
            <h2 id="worlds-title">The work.</h2>
            <p>No single skin fits all of it.</p>
          </div>
          {worlds.map((w) => (
            <WorldRecord
              key={w.id}
              project={PROJECTS_DATA.find((p) => p.id === w.id)!}
              {...w}
            />
          ))}
          <div className="cover-section-head">
            <p className="cover-kicker">Supporting proof, not the front door</p>
            <p>
              Savage Crown leads. These are real, documented, and deliberately
              not dressed up as the main event:{" "}
              <a href="/borrowed-weight">BORROWED WEIGHT</a> (kaiju gauntlet,
              capture still required) · <a href="/fretfang">FRETFANG</a>{" "}
              (seven songs, seven boss fights, visuals unapproved) ·{" "}
              <a href="/bone-league">Bone League</a> (earlier playable
              project) · <a href="/muttpit">MUTTPIT</a> (archived playable
              proof, factual record only) ·{" "}
              <a href="/feral-formation">Feral Formation</a> (playable
              portfolio proof).
            </p>
          </div>
        </section>
        <section id="studio-sound" className="cover-workbench" aria-labelledby="bench-title">
          <div className="cover-section-head">
            <p className="cover-kicker">Sound / play / argument</p>
            <h2 id="bench-title">Other frequencies.</h2>
          </div>
          <div className="cover-bench-grid">
            <article className="bench-audio">
              <span className="cover-kicker">Audio tools · in development</span>
              <h3>
                Monkey’s
                <br />
                <em>Ear.</em>
              </h3>
              <p>
                Audio modules and plugins for production-first control and
                optional weirdness. Voice/Vocal is the current validation
                candidate, and a sample/capture deck with chop maps and
                full preset/VST3 recall joined the engine in December.
              </p>
              <p className="bench-boundary">
                Automated build, state-reconstruction and sample-deck recall
                proof exists on development hosts. Real host workflow,
                listening and stable distribution remain incomplete. No
                commercial release or audio-quality claim here.
              </p>
              <a href="/press#monkeys-ear" className="cover-text-link">
                Read the current audio boundary <ArrowUpRight size={18} />
              </a>
            </article>
            <div className="cover-bench-secondary">
              <article>
                <span className="cover-kicker">Original music · finished film</span>
                <h3>VOIDWALKING / the monkeydog</h3>
                <p>
                  An original song made into a full animated cosmic-horror
                  music video. The film is finished; the public video upload is
                  a separate release step.
                </p>
                <a href="/voidwalking" className="cover-text-link">
                  See the film project <ArrowUpRight size={18} />
                </a>
                <p className="bench-boundary">
                  {film.status}
                </p>
              </article>
              <article>
                <span className="cover-kicker">Original songs · Rhythm boss game</span>
                <h3>FRETFANG</h3>
                <p>
                  Seven songs by the monkeydog, seven boss fights. Time your
                  attacks to the music, fight with a controller or guitar input,
                  and earn creatures through performance.
                </p>
                <a href="/fretfang" className="cover-text-link">
                  Explore FRETFANG <ArrowUpRight size={18} />
                </a>
                <p className="bench-boundary">
                  {fretfang.status}
                </p>
              </article>
              <article>
                <span className="cover-kicker">Interactive fight room</span>
                <h3>Box o&rsquo; Battles</h3>
                <p>
                  Choose the fighters, choose the setting, then follow the reason a matchup swings one way or the other.
                </p>
                <a className="cover-text-link" href="#box-o-battles">
                  Go to the fight room <ArrowUpRight size={18} />
                </a>
              </article>
            </div>
          </div>
        </section>
        <section
          id="cody"
          className="cover-founder"
          aria-labelledby="founder-title"
        >
          <div className="cover-founder__margin">
            <span>AUTHOR / DIRECTOR</span>
            <span>
              HUMAN TASTE
              <br />
              AT THE WHEEL.
            </span>
          </div>
          <div>
            <p className="cover-kicker">The person behind the work</p>
            <h2 id="founder-title">
              Cody
              <br />
              <em>Haring.</em>
            </h2>
            <p className="cover-founder__lede">
              Same house, same mess.
              <br />
              Still trying to make some cool shit.
            </p>
          </div>
          <div className="cover-founder__story">
            <p>
              If you found me through the guitar and the songs: hi, still me,
              still at home. The games just got bigger. I come up with this
              stuff, build the systems, throw out what doesn&rsquo;t fit, and
              decide what&rsquo;s ready to show anybody.
            </p>
            <p>
              Death-metal tension. Underground-hip-hop recombination. Creature
              obsession, RPGs, horror and family life. Those influences shape
              how the work moves—not just how it looks.
            </p>
            <p>
              Private creation tooling (such as Sage) assists production across
              disciplines, but stays entirely private. Sage is not Cody, not an
              AI persona of Cody, and not a public product. Authorship, creative
              direction, human taste, and final release authority stay with me.
            </p>
            <a className="cover-text-link" href="/press">
              Founder story &amp; press kit <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
        <section id="creation-tools" className="cover-manifesto" aria-labelledby="tools-title">
          <p className="cover-kicker">Software / tools for making</p>
          <h2 id="tools-title">The tools have<br /><em>teeth, too.</em></h2>
          <div>
            <h3>Prehensile</h3>
            <p>An experimental standalone software-engineering tool. Its bounded workflow checks a proposed patch, applies it, runs validation and reverts it by default. Sustained autonomous missions and evidence-driven learning remain objectives, not proven capabilities.</p>
            <a className="cover-text-link" href="#contact">Ask about Prehensile <ArrowDown size={18} /></a>
            <p>Prehensile is a development tool, not a promise of effortless autonomous production.</p>
          </div>
        </section>
        <section
          id="contact"
          className="cover-contact"
          aria-labelledby="contact-title"
        >
          <div>
            <p className="cover-kicker">
              A quiet doorway. A specific conversation.
            </p>
            <h2 id="contact-title">
              Have something
              <br />
              <em>worth making real?</em>
            </h2>
            <p>
              Ask about a project, an interview, original art or audio, a
              suitable program, or a partnership that preserves creative
              control.
            </p>
            <a href={contactUrl} className="cover-action">
              Start a specific conversation <ArrowUpRight size={18} />
            </a>
            <div className="cover-email">
              <a href={`mailto:${email}`}>{email}</a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy Cody’s email"
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </button>
              <span role="status">{copied ? "Copied" : ""}</span>
            </div>
          </div>
          <aside>
            <h3>Independent by design.</h3>
            <p>
              Original products, direct audience support, grants, credits and
              selective partnerships. No consulting or custom client-service
              offer.
            </p>
            <p>
              No paid role, compensation or revenue share is promised here. Any
              collaboration needs its own clear agreement.
            </p>
            <p>
              Contact uses your email app. No mailing-list enrollment. Please
              don’t send confidential material.
            </p>
          </aside>
        </section>
        <section className="cover-records" aria-label="Further studio records">
          <button
            className="cover-text-link"
            aria-expanded={showProof}
            aria-controls="studio-records"
            onClick={() => setShowProof((v) => !v)}
          >
            {showProof ? "Close" : "Open"} the development record{" "}
            <span aria-hidden="true">{showProof ? "−" : "+"}</span>
          </button>
          {showProof && (
            <div id="studio-records">
              <Suspense fallback={<p>Loading the development record…</p>}>
                <MethodGrid />
              </Suspense>
            </div>
          )}
          <details>
            <summary>Project archive</summary>
            <nav aria-label="Project archive">
              {PROJECTS_DATA.map((p) => (
                <a key={p.id} href={`/${p.id}`}>
                  {p.title}
                </a>
              ))}
            </nav>
          </details>
        </section>
      </main>
      <footer className="cover-footer">
        <a href="/press">Press kit</a>
        <a href="/follow">Follow the studio</a>
        <a
          href="https://monkeydog23.itch.io/"
          target="_blank"
          rel="noopener noreferrer"
        >
          itch.io
        </a>
        <span>
          © {new Date().getFullYear()} Cody Haring / Ultramonkeydog Studios
        </span>
        <span>Creator-owned. Human-directed.</span>
      </footer>
      <SpeedInsights />
    </div>
  );
}
