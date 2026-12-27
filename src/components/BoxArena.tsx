/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertTriangle, Loader2, Swords } from "lucide-react";

/**
 * Box o' Battles, operable, with no service behind it.
 *
 * The site held one hand-copied packet, then an archive, then a picker that
 * needed a live endpoint. All three were wrong in the same direction: the thing
 * a visitor wants is to choose a fight and get a real answer, and none of them
 * did that on their own.
 *
 * So the owner engine resolves every pairing in every arena ahead of time and
 * ships the results. This component picks and looks up. Nothing is computed in
 * the browser, nothing is fetched from a server at runtime, and nothing is
 * approximated or generated — every number below came out of the same Math
 * Spine that produces the reviewed battle packets, at a pinned commit, from a
 * fixed seed. Rebuild the matrix and you get the same bytes back.
 *
 * That matters beyond honesty: there is no second evaluator to drift, no
 * service to keep alive, no request to fail, and it works offline.
 */

const MANIFEST_URL = "/box/matrix-v0.3/manifest.json";
const SHARD_BASE = "/box/matrix-v0.3/";
const BUNDLE_URL = "/box/public-bundle.v0.1.json";

type Step = { step: string; support_state: string; effective_strength: number };
type Route = {
  route_id: string;
  combatant_id: string;
  dependency_group: string;
  defeat_condition: string;
  gate_state: string;
  gate_reasons: string[];
  conversion_score: number;
  evidence_confidence: number;
  steps: Step[];
};
/**
 * The headline the Math Spine owns: who wins and how likely. Shipped verbatim
 * in every matrix entry; the site renders it and never recomputes, relabels,
 * or rescales it.
 */
type WinOutlook = {
  label: string;
  method: string;
  winner: string;
  win_probability: Record<string, number>;
  log_odds_a_over_b: number;
  note: string;
};
type Resolved = {
  win_outlook: WinOutlook;
  winner: string;
  margin: string;
  confidence: number;
  route_share: Record<string, number>;
  routes: Route[];
};
type Arena = { arena_id: string; label: string; distance_m: number; blurb: string };
type Fighter = {
  dossier_key: string;
  character_id: string;
  display_name: string;
  version_id: string;
  evidence_count: number;
  mechanism_count: number;
  defense_count: number;
  vulnerability_count: number;
  mechanisms: string[];
  research_state?: string;
  /** Fraction of facet/mechanism ratings actually extracted vs null-prior. */
  rating_coverage?: number;
};
type Calibration = {
  arena_id: string;
  measured_pairs: number;
  agreements: number;
  reversals: number;
  margin_matches: number;
  unresolved: number;
  caveat: string;
  confidence_role: string;
};
type PayloadRef = { file: string; sha256: string; bytes: number; opponents?: number };
/**
 * Shard v0.3 manifest: roster/arenas/calibration/reviewed plus content-hash
 * references to one shard per fighter and a columnar summary. First paint
 * parses this (~46KB) instead of the old 46.9MB monolith; picking a fighter
 * lazy-loads that fighter's shard, hash-verified against this manifest
 * before anything is presented. Splitting recomputed no verdict: the
 * manifest carries the same matrix_sha256 the monolith shipped.
 */
type Matrix = {
  schema_version: string;
  owner_commit: string;
  owner_dirty?: boolean;
  input_fingerprint: string;
  seed: number;
  trials: number;
  matrix_sha256: string;
  arenas: Arena[];
  roster: Fighter[];
  counts: { fighters: number; pairings: number; arenas: number; resolved: number };
  how_this_was_made: string;
  proof_ceiling: string;
  /** Outlook label/method/note, hoisted because uniform; reattached verbatim. */
  outlook_legend: { label: string; method: string; note: string } | null;
  summary: PayloadRef;
  shards: Record<string, PayloadRef>;
  reviewed: Record<string, { battle_id: string; winner: string; margin: string }>;
  calibration?: Calibration;
};
type Shard = {
  schema_version: string;
  matrix_sha256: string;
  opponents: Record<string, Record<string, Resolved>>;
};
type Summary = {
  fighters: string[];
  arenas: string[];
  columns: { a: number[]; b: number[];
             winner: Record<string, number[]> };
};

/** Fetch a manifest-referenced payload and verify its hash before parsing. */
async function fetchVerified<T>(ref: PayloadRef): Promise<T> {
  const response = await fetch(SHARD_BASE + ref.file);
  if (!response.ok) throw new Error(String(response.status));
  const bytes = await response.arrayBuffer();
  if (bytes.byteLength !== ref.bytes) {
    throw new Error(`shard size mismatch for ${ref.file}`);
  }
  if (globalThis.crypto?.subtle) {
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    const hex = [...new Uint8Array(digest)]
      .map((b) => b.toString(16).padStart(2, "0")).join("");
    if (hex !== ref.sha256) throw new Error(`shard hash mismatch for ${ref.file}`);
  }
  return JSON.parse(new TextDecoder().decode(bytes)) as T;
}


type ComicCardLineage = {
  card: { status: string; math_spine_version: string | null; input_fingerprint: string | null };
  current_request: {
    available: boolean;
    status: string;
    request_id?: string;
    math_spine_version?: string;
    input_fingerprint?: string;
    winner?: string;
    margin?: string;
    calibration?: string;
  };
  relationship: string;
};
type CorpusAwaiting = {
  character_id: string; display_name: string; version_id: string;
  evidence_count: number; mechanism_count: number; gaps: string[]; queue_state: string;
};
type CorpusFamily = { matchup_family: string; variants: number; queue_state: string };
type CorpusPacket = {
  family: string; queue_state: string; variants: number;
  baseline_variants: number; sensitivity_variants: number;
  evidence_rows_total: number; routes_total: number;
  cody_questions: string[]; extraction_tasks: string[];
};
type CorpusCasefile = {
  request_id: string; title: string; queue_state: string;
  sensitivity_or_counterfactual: boolean; evidence_count: number; route_count: number;
};
type PublicBundle = {
  comic_card_lineage?: ComicCardLineage;
  corpus?: {
    authority: string; law: string;
    counts: { dossier_fighters: number; registered_matrix_fighters: number;
      awaiting_registration: number; recovered_candidate_requests: number;
      recovered_families: number; historical_needs_fresh_redo: number;
      candidate_casefiles: number; candidate_casefiles_baseline: number;
      candidate_casefiles_sensitivity: number; team_faction_packets: number };
    awaiting_registration: CorpusAwaiting[];
    primary_evidence_census?: {
      calibration_state: string; law: string;
      registered: { fighters: number; with_primary: number; without_primary: number;
        evidence_rows: number; primary_rows: number };
      awaiting_registration: { fighters: number; with_primary: number };
    };
    adjudication?: {
      state: string; law: string; size: number; target_size: number;
      split_counts: Record<string, number>; fighters_covered: number;
    };
    recovered_families: CorpusFamily[];
    candidate_casefiles?: CorpusCasefile[];
    team_faction_packets?: CorpusPacket[];
  };
};

const MARGIN_TONE: Record<string, string> = {
  decisive: "text-red-300",
  clear: "text-amber-300",
  narrow: "text-blue-300",
  coin_flip: "text-zinc-300",
};

/** Pairs are stored once, unordered. Normalise before looking one up. */
function pairKey(a: string, b: string) {
  return a < b ? `${a}|${b}` : `${b}|${a}`;
}

/**
 * The outlook's probabilities are keyed by the owner's stable character ids.
 * Project them onto display names for reading; if an id ever stops resolving,
 * the raw id is shown rather than a guessed name.
 */
function outlookSides(result: Resolved, roster: Fighter[]) {
  return Object.entries(result.win_outlook.win_probability).map(([characterId, probability]) => ({
    displayName:
      roster.find((entry) => entry.character_id === characterId)?.display_name ?? characterId,
    probability,
  }));
}

function Picker({
  label,
  roster,
  value,
  exclude,
  onChange,
}: {
  label: string;
  roster: Fighter[];
  value: string;
  exclude: string;
  onChange: (key: string) => void;
}) {
  const chosen = roster.find((entry) => entry.dossier_key === value);
  const [query, setQuery] = useState("");
  const visible = roster.filter((entry) =>
    entry.display_name.toLowerCase().includes(query.trim().toLowerCase()) ||
    entry.dossier_key === value);
  return (
    <div className="flex-1 rounded-xl border border-white/10 bg-black/35 p-4">
      <p className="font-mono text-[10px] font-black uppercase tracking-[0.16em] text-zinc-400">{label}</p>
      <input value={query} onChange={(e) => setQuery(e.target.value)}
        placeholder={`Search ${roster.length} fighters…`} aria-label={`Search ${label}`}
        className="mt-2 w-full rounded border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-white outline-none focus:border-amber-400/60" />
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label={label}
        className="mt-3 w-full rounded border border-white/15 bg-zinc-950 px-3 py-2 font-display text-lg font-black uppercase text-white outline-none focus:border-amber-400/60"
      >
        {visible.map((entry) => (
          <option key={entry.dossier_key} value={entry.dossier_key} disabled={entry.dossier_key === exclude}>
            {entry.display_name}
          </option>
        ))}
      </select>
      {chosen && (
        <>
          <p className="mt-2 break-all font-mono text-[9px] uppercase tracking-[0.05em] text-zinc-600">
            {chosen.version_id}
          </p>
          {chosen.rating_coverage !== undefined && chosen.rating_coverage < 0.5 && (
            <p className="mt-1 font-mono text-[9px] font-black uppercase tracking-[0.12em] text-red-300/90">
              Ratings {Math.round(chosen.rating_coverage * 100)}% extracted — unrated
              scores draft at a neutral prior, so this fighter&rsquo;s results are
              prior-driven, not evidence-settled
            </p>
          )}
          {chosen.research_state && (
            <p className="mt-1 font-mono text-[9px] font-black uppercase tracking-[0.12em] text-amber-300/80">
              Research: {chosen.research_state.replaceAll("_", " ").toLowerCase()} — candidate-grade, not canon
            </p>
          )}
          <div className="mt-3 flex flex-wrap gap-3 font-mono text-[10px] text-zinc-400">
            <span>
              <b className="text-teal-300">{chosen.evidence_count}</b> evidence
            </span>
            <span>
              <b className="text-amber-300">{chosen.mechanism_count}</b> mechanisms
            </span>
            <span>
              <b className="text-red-300">{chosen.vulnerability_count}</b> weaknesses
            </span>
          </div>
          <div className="mt-3" title="Evidence depth, not power">
            <div className="h-1.5 overflow-hidden rounded-full bg-zinc-900">
              <div className="h-full bg-teal-400/70" style={{ width: `${Math.min(100, chosen.evidence_count * 10)}%` }} />
            </div>
            <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-600">evidence depth — not power</p>
          </div>
          {chosen.mechanisms.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {chosen.mechanisms.map((mechanism) => (
                <span
                  key={mechanism}
                  className="rounded border border-white/10 bg-zinc-950 px-2 py-1 font-mono text-[9px] text-zinc-400"
                >
                  {mechanism}
                </span>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

const STEP_LABEL: Record<string, string> = {
  access: "ACCESS",
  interaction: "INTERACT",
  effect: "EFFECT",
  permanence: "PERM",
  repeatability: "REPEAT",
  behavior: "BEHAVIOR",
};

const SUPPORT_TONE: Record<string, string> = {
  Confirmed: "bg-amber-300/80",
  "Plausibly Supported": "bg-amber-500/55",
  Unsupported: "bg-red-500/45",
};

/**
 * The battle flow: each side's strongest route drawn as a six-step conversion
 * spine, mirrored around the collision seam where the two paths meet. Every bar
 * and label is a matrix field drawn at its shipped value; this figure is a
 * route diagram — not a fight simulation or canon choreography.
 */
function BattleFlow({ routes, roster }: { routes: Route[]; roster: Fighter[] }) {
  const best = new Map<string, Route>();
  for (const route of routes) {
    const incumbent = best.get(route.combatant_id);
    if (!incumbent || route.conversion_score > incumbent.conversion_score) {
      best.set(route.combatant_id, route);
    }
  }
  const lanes = [...best.values()];
  if (lanes.length < 2) return null;

  return (
    <figure className="mt-5 rounded-xl border border-white/10 bg-black/25 p-4 sm:p-5">
      <figcaption className="font-mono text-[9px] font-black uppercase leading-4 tracking-[0.14em] text-zinc-500">
        How each fighter tries to win · mirrored conversion spines that explain the call, not a fight simulation or an official story scene
      </figcaption>
      <div className="mt-4 space-y-2">
        {lanes.map((route) => {
          const name =
            roster.find((entry) => entry.character_id === route.combatant_id)?.display_name ??
            route.combatant_id;
          const weakest = route.steps.reduce(
            (lo, step) => (step.effective_strength < lo.effective_strength ? step : lo),
            route.steps[0],
          );
          return (
            <div key={route.route_id} className="rounded-lg border border-white/5 bg-zinc-950/60 p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-display text-sm font-black uppercase text-white">{name}</p>
                <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500">
                  {route.dependency_group} · {route.gate_state}
                </p>
              </div>
              <div className="mt-3 grid grid-cols-6 gap-1">
                {route.steps.map((step) => {
                  const broke = step.step === weakest.step;
                  return (
                    <div key={step.step} className="min-w-0">
                      <div
                        className={`h-10 rounded-sm border ${
                          broke && route.gate_state !== "OPEN"
                            ? "border-red-400/60"
                            : "border-white/10"
                        } bg-zinc-900/80`}
                        title={`${step.step} — ${step.support_state} — effective strength ${(step.effective_strength * 100).toFixed(1)}%`}
                      >
                        <div
                          className={`w-full rounded-sm ${SUPPORT_TONE[step.support_state] ?? "bg-zinc-500/50"}`}
                          style={{ height: `${Math.max(6, step.effective_strength * 100)}%`, marginTop: `${Math.max(0, 100 - Math.max(6, step.effective_strength * 100))}%` }}
                        />
                      </div>
                      <p className="mt-1 truncate text-center font-mono text-[8px] uppercase tracking-[0.05em] text-zinc-500">
                        {STEP_LABEL[step.step] ?? step.step}
                      </p>
                      <p className="text-center font-mono text-[8px] text-zinc-600">
                        {(step.effective_strength * 100).toFixed(0)}%
                      </p>
                    </div>
                  );
                })}
              </div>
              <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500">
                {route.gate_state === "OPEN" ? (
                  <>
                    Weakest link: <span className="text-amber-300">{STEP_LABEL[weakest.step] ?? weakest.step}</span>
                  </>
                ) : (
                  <>
                    Route breaks at{" "}
                    <span className="text-red-300">{STEP_LABEL[weakest.step] ?? weakest.step}</span>
                    {route.gate_reasons.length > 0 && <> · {route.gate_reasons.join(" · ")}</>}
                  </>
                )}
              </p>
              <p className="mt-1 text-xs leading-5 text-zinc-400">{route.defeat_condition}</p>
            </div>
          );
        })}
      </div>
    </figure>
  );
}

function RouteCard({ route }: { route: Route }) {
  const open = route.gate_state === "OPEN";
  return (
    <article className={`rounded-lg border bg-black/30 p-4 ${open ? "border-white/10" : "border-red-400/20"}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[9px] font-black uppercase tracking-[0.1em] text-zinc-500">
          {route.combatant_id} · {route.dependency_group}
        </p>
        <span
          className={`rounded border px-2 py-1 font-mono text-[9px] font-bold uppercase ${
            open
              ? "border-teal-400/35 bg-teal-400/10 text-teal-200"
              : "border-red-400/35 bg-red-400/10 text-red-200"
          }`}
        >
          {route.gate_state}
        </span>
      </div>
      <p className="mt-2 text-sm leading-6 text-zinc-300">{route.defeat_condition}</p>
      {!open && route.gate_reasons.length > 0 && (
        <p className="mt-2 border-l-2 border-red-400/40 pl-3 text-xs leading-5 text-red-200/80">
          {route.gate_reasons.join(" · ")}
        </p>
      )}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {route.steps.map((step) => {
          const strength = step.effective_strength;
          const tone =
            strength >= 0.6 ? "text-teal-300" : strength >= 0.35 ? "text-amber-300" : "text-red-300";
          return (
            <span
              key={step.step}
              title={`${step.support_state} · effective strength ${(strength * 100).toFixed(0)}%`}
              className="rounded border border-white/10 bg-zinc-950 px-2 py-1 font-mono text-[9px] uppercase text-zinc-500"
            >
              {step.step} <b className={tone}>{(strength * 100).toFixed(0)}</b>
            </span>
          );
        })}
      </div>
    </article>
  );
}

/**
 * Roster explorer: 69 fighters is a census, not a dropdown. Search, sort by
 * evidence depth, and tap a card into either corner. Every number is a
 * matrix field; evidence depth is explicitly not a power ranking.
 */
function RosterExplorer({ roster, a, b, onPick, record }: {
  roster: Fighter[]; a: string; b: string;
  onPick: (key: string, corner: "a" | "b") => void;
  /** Neutral-arena model record from the columnar summary, if loaded. */
  record?: Record<string, { wins: number; losses: number }>;
}) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"name" | "evidence" | "mechanisms">("name");
  const [corner, setCorner] = useState<"a" | "b">("a");
  const rows = roster
    .filter((e) => e.display_name.toLowerCase().includes(query.trim().toLowerCase()))
    .slice()
    .sort((x, y) => sort === "name" ? x.display_name.localeCompare(y.display_name)
      : sort === "evidence" ? y.evidence_count - x.evidence_count
      : y.mechanism_count - x.mechanism_count);
  return (
    <section className="mt-6 rounded-xl border border-white/10 bg-black/30 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h4 className="font-display text-lg font-black uppercase text-white">
          The roster · {roster.length} candidate fighters
        </h4>
        <div className="flex flex-wrap gap-2">
          {(["a", "b"] as const).map((c) => (
            <button key={c} type="button" onClick={() => setCorner(c)}
              className={`rounded border px-3 py-1.5 font-mono text-[10px] font-black uppercase ${corner === c ? "border-amber-400/60 bg-amber-400/10 text-amber-200" : "border-white/10 text-zinc-400"}`}>
              Tap into {c === "a" ? "first" : "second"} corner
            </button>
          ))}
          <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}
            aria-label="Sort roster" className="rounded border border-white/10 bg-zinc-950 px-2 py-1.5 text-xs text-zinc-300">
            <option value="name">Name</option><option value="evidence">Evidence depth</option>
            <option value="mechanisms">Mechanisms</option>
          </select>
        </div>
      </div>
      <input value={query} onChange={(e) => setQuery(e.target.value)}
        placeholder="Search the roster…" aria-label="Search roster"
        className="mt-3 w-full rounded border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-white outline-none focus:border-amber-400/60" />
      <p className="mt-2 text-xs text-zinc-500">Candidate-grade, not canon. Bars show evidence depth, never power.</p>
      <div className="mt-3 grid max-h-96 gap-2 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((e) => {
          const active = e.dossier_key === a || e.dossier_key === b;
          return (
            <button key={e.dossier_key} type="button" onClick={() => onPick(e.dossier_key, corner)}
              className={`rounded-lg border p-3 text-left transition-colors ${active ? "border-amber-400/60 bg-amber-400/10" : "border-white/10 bg-zinc-950/60 hover:border-white/25"}`}>
              <span className="flex items-center justify-between gap-2">
                <b className="text-sm text-white">{e.display_name}</b>
                {active && <span className="font-mono text-[9px] font-black uppercase text-amber-300">{e.dossier_key === a ? "First" : "Second"}</span>}
              </span>
              <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-zinc-900">
                <span className="block h-full bg-teal-400/70" style={{ width: `${Math.min(100, e.evidence_count * 10)}%` }} />
              </span>
              <span className="mt-2 block font-mono text-[10px] text-zinc-500">
                {e.evidence_count} evidence · {e.mechanism_count} mechanisms · {e.vulnerability_count} weaknesses
                {record?.[e.dossier_key] && (
                  <> · model record {record[e.dossier_key].wins}–{record[e.dossier_key].losses} (candidate, not power)</>
                )}
                {e.rating_coverage !== undefined && e.rating_coverage < 0.5 && (
                  <span className="text-red-300/90"> · ratings {Math.round(e.rating_coverage * 100)}% extracted</span>
                )}
              </span>
            </button>
          );
        })}
      </div>
      {rows.length === 0 && <p className="mt-3 text-sm text-zinc-500">No fighter matches that search.</p>}
    </section>
  );
}

export default function BoxArena() {
  const [matrix, setMatrix] = useState<Matrix | null>(null);
  const [shards, setShards] = useState<Record<string, Shard>>({});
  const [summary, setSummary] = useState<Summary | null>(null);
  const [publicBundle, setPublicBundle] = useState<PublicBundle | null>(null);
  const [loadError, setLoadError] = useState("");
  const [a, setA] = useState("frieren");
  const [b, setB] = useState("sauron");
  const [arena, setArena] = useState("NEUTRAL_FIELD");

  useEffect(() => {
    let cancelled = false;
    fetch(MANIFEST_URL)
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
      .then((data: Matrix) => {
        if (data.schema_version !== "arbiter.matchup-matrix.v0.3" ||
            !data.outlook_legend?.label.includes("NOT CANON")) {
          throw new Error("manifest schema or outlook legend missing");
        }
        if (!cancelled) setMatrix(data);
      })
      .catch((cause) => {
        if (!cancelled) setLoadError(cause instanceof Error ? cause.message : "could not load the manifest");
      });

    fetch(BUNDLE_URL)
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
      .then((data: PublicBundle) => {
        if (!cancelled) setPublicBundle(data);
      })
      .catch(() => {
        if (!cancelled) setPublicBundle(null);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!matrix || shards[a]) return;
    const ref = matrix.shards[a];
    if (!ref) { setLoadError(`no shard for ${a}`); return; }
    let cancelled = false;
    fetchVerified<Shard>(ref)
      .then((shard) => {
        if (shard.matrix_sha256 !== matrix.matrix_sha256) {
          throw new Error("shard matrix identity mismatch");
        }
        if (!cancelled) setShards((prev) => ({ ...prev, [a]: shard }));
      })
      .catch((cause) => {
        if (!cancelled) setLoadError(cause instanceof Error ? cause.message : "could not load shard");
      });
    return () => { cancelled = true; };
  }, [matrix, a, shards]);

  useEffect(() => {
    if (!matrix || summary) return;
    let cancelled = false;
    fetchVerified<Summary>(matrix.summary)
      .then((data) => { if (!cancelled) setSummary(data); })
      .catch(() => { if (!cancelled) setSummary(null); });
    return () => { cancelled = true; };
  }, [matrix, summary]);

  const record = useMemo(() => {
    if (!summary) return undefined;
    const out: Record<string, { wins: number; losses: number }> = {};
    const winners = summary.columns.winner["NEUTRAL_FIELD"] ?? [];
    winners.forEach((winnerIdx, row) => {
      if (winnerIdx < 0) return; // INCONCLUSIVE: neither side credited
      const aKey = summary.fighters[summary.columns.a[row]];
      const bKey = summary.fighters[summary.columns.b[row]];
      const winnerKey = summary.fighters[winnerIdx];
      const loserKey = winnerKey === aKey ? bKey : aKey;
      (out[winnerKey] ??= { wins: 0, losses: 0 }).wins += 1;
      (out[loserKey] ??= { wins: 0, losses: 0 }).losses += 1;
    });
    return out;
  }, [summary]);

  const pairEntry = shards[a]?.opponents[b] ?? null;
  const resolved = useMemo(() => {
    if (!matrix || !pairEntry) return null;
    const entry = pairEntry[arena];
    if (!entry) return null;
    // Reattach the hoisted outlook legend verbatim; never relabel it.
    return matrix.outlook_legend
      ? { ...entry, win_outlook: { ...matrix.outlook_legend, ...entry.win_outlook } }
      : entry;
  }, [matrix, pairEntry, arena]);

  /** Which arenas change this pairing's winner — the interesting part. */
  const arenaWinners = useMemo(() => {
    if (!matrix || !pairEntry) return {};
    const entry = pairEntry;
    return Object.fromEntries(
      Object.entries(entry).map(([id, value]) => {
        const winnerSide = outlookSides(value, matrix.roster).find(
          (side) => side.displayName === value.win_outlook.winner,
        );
        return [
          id,
          {
            winner: value.winner,
            percent: winnerSide ? winnerSide.probability * 100 : null,
          },
        ];
      }),
    );
  }, [matrix, pairEntry]);

  const reviewed = matrix?.reviewed?.[pairKey(a, b)] ?? null;
  const calibration = matrix?.calibration ?? null;
  const comicCardLineage = publicBundle?.comic_card_lineage ?? null;
  const corpus = publicBundle?.corpus ?? null;

  /**
   * The matrix already calibrated fresh winners against reviewed winners using the
   * roster's stable identity (dossier_key -> display_name), so the site should not
   * re-invent a cheaper first-word heuristic. We resolve the same way Box does:
   * the fresh winner agrees when it names the same side of the pairing that the
   * reviewed verdict named. Public Truth Order says show the disagreement, not
   * smooth over it.
   */
  const reviewedAgrees = useMemo(() => {
    if (!reviewed || !resolved || !matrix) return null;
    if (!pairEntry) return null;

    // Build the same sides map export_matrix uses: dossier_key -> display_name.
    const sides = Object.fromEntries(
      matrix.roster
        .filter((entry) => entry.dossier_key === a || entry.dossier_key === b)
        .map((entry) => [entry.dossier_key, entry.display_name])
    );

    // Identity resolution mirrors box_o_battles/export_matrix.py _calibrate().
    // The reviewed card may use a short name ("Battle Beast") for a loadout
    // roster entry ("Battle Beast with Hawkman's Mace"), so a prefix match on
    // the roster display name is allowed in that direction only.
    const reviewedSide =
      Object.entries(sides).find(([, displayName]) => displayName === reviewed.winner)?.[0] ??
      Object.entries(sides).find(([, displayName]) => displayName.startsWith(reviewed.winner))?.[0] ??
      null;
    // A fresh winner is always a roster display name, so the owner matches it exactly.
    const freshSide =
      Object.entries(sides).find(([, displayName]) => displayName === resolved.winner)?.[0] ?? null;

    if (reviewedSide === null || freshSide === null) return null;
    return reviewedSide === freshSide;
  }, [resolved, reviewed, matrix, a, b, pairEntry]);

  const reviewedMarginAgrees = reviewed && resolved ? reviewed.margin === resolved.margin : null;

  const swap = useCallback(() => {
    setA(b);
    setB(a);
  }, [a, b]);

  if (loadError) {
    return (
      <div className="mx-auto max-w-7xl rounded-2xl border border-amber-500/25 bg-[#070708] p-6">
        <div className="flex items-start gap-3">
          <AlertTriangle size={17} className="mt-0.5 shrink-0 text-amber-300" />
          <p className="text-sm text-zinc-400">
            The matchup record could not be loaded or verified ({loadError}). Nothing will be shown rather than guessed.
          </p>
        </div>
      </div>
    );
  }

  if (!matrix) {
    return (
      <div className="mx-auto flex max-w-7xl items-center gap-3 rounded-2xl border border-amber-500/25 bg-[#070708] p-6 text-sm text-zinc-500">
        <Loader2 size={16} className="animate-spin text-amber-300" /> Loading the Arbiter&rsquo;s record…
      </div>
    );
  }

  const shares = Object.entries(resolved?.route_share ?? {});
  /** Owner numbers projected for reading: the outlook leads every result. */
  const outlook = resolved ? outlookSides(resolved, matrix.roster) : null;
  const outlookWinner = outlook?.find((side) => side.displayName === resolved?.win_outlook.winner) ?? null;
  const outlookOther = outlook?.find((side) => side !== outlookWinner) ?? null;

  return (
    <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-amber-500/25 bg-[#070708] p-4 shadow-[0_0_80px_rgba(245,158,11,0.07)] sm:p-6">
      <header className="border-b border-white/10 pb-5">
        <p className="font-mono text-[9px] font-black uppercase tracking-[0.16em] text-amber-300">
          Box o&rsquo; Battles &middot; the Arbiter
        </p>
        <h3 className="mt-1 font-display text-2xl font-black uppercase text-white sm:text-3xl">
          Pick two. Settle it properly.
        </h3>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-zinc-400">
          {matrix.counts.fighters} version-locked fighters, {matrix.counts.pairings} pairings, {matrix.counts.arenas}{" "}
          arenas — {matrix.counts.resolved} resolved matchups. Every fighter&rsquo;s abilities were recorded without
          knowing who they&rsquo;d face, so the engine has to work out whether one can actually reach the other rather
          than compare two power levels.
        </p>
      </header>

      <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-stretch">
        <Picker label="First fighter" roster={matrix.roster} value={a} exclude={b} onChange={setA} />
        <div className="flex items-center justify-center lg:px-2">
          <button
            type="button"
            onClick={swap}
            aria-label="Swap combatants"
            className="rounded-full border border-white/10 p-3 text-amber-400 transition-colors hover:border-amber-400/50"
          >
            <Swords size={22} />
          </button>
        </div>
        <Picker label="Second fighter" roster={matrix.roster} value={b} exclude={a} onChange={setB} />
      </div>

      {new Set(Object.values(arenaWinners).map((w) => w.winner)).size > 1 && (
        <p className="mt-4 inline-block rounded border border-red-400/40 bg-red-400/10 px-3 py-1.5 font-mono text-[10px] font-black uppercase tracking-[0.12em] text-red-200">
          Arena flips this fight — distance changes the winner
        </p>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        {matrix.arenas.map((entry) => {
          const active = entry.arena_id === arena;
          const outcome = arenaWinners[entry.arena_id];
          return (
            <button
              key={entry.arena_id}
              type="button"
              onClick={() => setArena(entry.arena_id)}
              title={entry.blurb}
              className={`flex-1 rounded border px-3 py-3 text-left transition-colors ${
                active
                  ? "border-amber-400/60 bg-amber-400/10"
                  : "border-white/10 bg-black/30 hover:border-white/25"
              }`}
            >
              <span
                className={`block font-display text-sm font-black uppercase ${active ? "text-amber-200" : "text-zinc-300"}`}
              >
                {entry.label}
              </span>
              <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.08em] text-zinc-500">
                {entry.distance_m}m · {outcome?.winner ?? "—"}
                {outcome?.percent == null ? "" : ` · win ${outcome.percent.toFixed(0)}%`}
              </span>
            </button>
          );
        })}
      </div>

      {resolved ? (
        <div className="mt-5 space-y-4">
          <section className="box-arena__hero relative overflow-hidden rounded-xl border border-amber-400/25 bg-[linear-gradient(135deg,rgba(120,53,15,0.18),rgba(0,0,0,0.62))] p-5 sm:p-6">
            <div className="box-arena__hero-scar" aria-hidden="true" />
            <p className="font-mono text-[9px] font-black uppercase tracking-[0.14em] text-amber-300">
              {resolved.win_outlook.label}
            </p>
            <p className="mt-1 font-mono text-[9px] font-black uppercase tracking-[0.14em] text-zinc-500">
              A reasoned matchup, not an official story answer
            </p>
            <p className="mt-1 font-mono text-[9px] font-black uppercase tracking-[0.12em] text-zinc-600">
              Battle art is still in the works. The result below is the part ready to test today. capture_required · not a runtime capture.
            </p>
            <h4 className="mt-3 font-display text-3xl font-black uppercase text-white sm:text-5xl">{resolved.winner}</h4>
            {outlookWinner && (
              <p className="mt-1 font-display text-2xl font-black uppercase text-amber-200 sm:text-3xl">
                Chance to win {(outlookWinner.probability * 100).toFixed(1)}%
              </p>
            )}
            {outlook && outlookWinner && outlookOther && (
              <div className="mt-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                  <span className="text-amber-200">
                    {outlookWinner.displayName} · {(outlookWinner.probability * 100).toFixed(1)}%
                  </span>
                  <span className="text-red-200">
                    {(outlookOther.probability * 100).toFixed(1)}% · {outlookOther.displayName}
                  </span>
                </div>
                <div className="mt-2 flex h-3 overflow-hidden rounded-full bg-zinc-900">
                  <div className="bg-amber-400/80" style={{ width: `${outlookWinner.probability * 100}%` }} />
                  <div className="bg-red-500/70" style={{ width: `${outlookOther.probability * 100}%` }} />
                </div>
                <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-500">
                  {resolved.win_outlook.method}
                </p>
              </div>
            )}
            <p className="mt-3 max-w-3xl text-xs leading-5 text-zinc-300">{resolved.win_outlook.note}</p>
            <p
              className={`mt-3 font-display text-xl font-black uppercase ${MARGIN_TONE[resolved.margin] ?? "text-amber-300"}`}
            >
              {resolved.margin.replaceAll("_", " ")} · {(resolved.confidence * 100).toFixed(1)}% reliability
            </p>
          </section>

          <BattleFlow routes={resolved.routes} roster={matrix.roster} />

          {reviewed && (
            /*
              This pairing was also ruled on by an analyst who chose the scenario
              and wrote the hinge. Showing the fresh number alone would be the
              stronger story rather than the truer one: PUBLIC_TRUTH_ORDER says
              narrow the claim when the owner's own outputs disagree.
            */
            <section
              className={`rounded-xl border p-4 ${
                reviewedAgrees === null
                  ? "border-zinc-500/30 bg-zinc-500/5"
                  : reviewedAgrees
                    ? "border-teal-400/25 bg-teal-400/5"
                    : "border-red-400/30 bg-red-400/5"
              }`}
            >
              <p
                className={`font-mono text-[9px] font-black uppercase tracking-[0.14em] ${
                  reviewedAgrees === null ? "text-zinc-400" : reviewedAgrees ? "text-teal-300" : "text-red-300"
                }`}
              >
                {reviewedAgrees === null
                  ? "Could not match the reviewed verdict to a side"
                  : reviewedAgrees
                    ? "Matches the reviewed verdict"
                    : "Contradicts the reviewed verdict"}
              </p>
              <p className="mt-2 text-sm leading-6 text-zinc-300">
                {reviewed.battle_id} was ruled{" "}
                <strong className="text-white">
                  {reviewed.winner}, {reviewed.margin.replaceAll("_", " ")}
                </strong>{" "}
                by an analyst who chose the scenario and wrote the hinge.{" "}
                {reviewedAgrees === null
                  ? "The reviewed winner could not be resolved to either combatant, so no agreement is claimed."
                  : reviewedAgrees && reviewedMarginAgrees === false
                    ? "The compiled candidate names the same winner but not the reviewed margin. The margin remains unsettled; this is evidence reliability, never win probability."
                  : reviewedAgrees
                    ? "The compiled candidate above lands the same way."
                  : "The compiled candidate above lands differently. Neither is calibrated, and a generic arena is not the scenario that ruling was made in — read the winner as unsettled."}
              </p>
            </section>
          )}

          {shares.length >= 2 && (
            <section className="rounded-xl border border-white/10 bg-black/30 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                <span className="text-red-200">
                  {shares[0][0]} · {shares[0][1].toFixed(1)}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500">
                  Route share — not win probability
                </span>
                <span className="text-amber-200">
                  {shares[1][1].toFixed(1)} · {shares[1][0]}
                </span>
              </div>
              <div className="mt-3 flex h-4 overflow-hidden rounded-full bg-zinc-900">
                <div className="bg-red-500/75" style={{ width: `${shares[0][1]}%` }} />
                <div className="bg-amber-500/75" style={{ width: `${shares[1][1]}%` }} />
              </div>
            </section>
          )}

          <section>
            <h4 className="mb-3 font-mono text-[9px] font-black uppercase tracking-[0.14em] text-zinc-500">
              Paths to victory · {resolved.routes.length} evaluated ·{" "}
              {resolved.routes.filter((route) => route.gate_state === "OPEN").length} open
            </h4>
            <div className="grid gap-3 lg:grid-cols-2">
              {resolved.routes
                .slice()
                .sort((left, right) => right.conversion_score - left.conversion_score)
                .map((route) => (
                  <RouteCard key={route.route_id} route={route} />
                ))}
            </div>
          </section>
        </div>
      ) : (
        <p className="mt-5 flex items-center gap-2 text-sm text-zinc-500">
          <Loader2 size={14} className="animate-spin text-amber-300" />
          Loading this fighter&rsquo;s verified shard…
        </p>
      )}

      {calibration && (
        <section className="mt-5 rounded-xl border border-blue-400/25 bg-blue-400/5 p-4">
          <p className="font-mono text-[9px] font-black uppercase tracking-[0.14em] text-blue-200">
            How often this approach agrees with earlier calls · {calibration.arena_id.replaceAll("_", " ")}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-zinc-300">
            <span>
              <b className="text-teal-300">
                {calibration.agreements}/{calibration.measured_pairs}
              </b>{" "}
              same winner
            </span>
            <span>
              <b className="text-red-300">{calibration.reversals}</b> reversal{calibration.reversals === 1 ? "" : "s"}
            </span>
            <span>
              <b className="text-amber-300">
                {calibration.margin_matches}/{calibration.measured_pairs}
              </b>{" "}
              same kind of win
            </span>
          </div>
          <p className="mt-3 text-xs leading-5 text-zinc-400">
            <strong className="text-blue-100">This checks whether the reasoning holds up against past calls. It does not make a winner certain.</strong>{" "}
            {calibration.caveat}
          </p>
        </section>
      )}


      {comicCardLineage && (
        <section className="mt-5 rounded-xl border border-violet-400/25 bg-violet-400/5 p-4">
          <p className="font-mono text-[9px] font-black uppercase tracking-[0.14em] text-violet-200">
            A past fight, revisited
          </p>
          <p className="mt-2 text-xs leading-5 text-zinc-300">{comicCardLineage.relationship}</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded border border-white/10 bg-black/25 p-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500">Original call</p>
              <p className="mt-1 font-mono text-xs text-zinc-300">
                {comicCardLineage.card.status} · {comicCardLineage.card.math_spine_version ?? "unknown math"}
              </p>
            </div>
            <div className="rounded border border-white/10 bg-black/25 p-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500">Latest revisit</p>
              <p className="mt-1 font-mono text-xs text-zinc-300">
                {comicCardLineage.current_request.status} · {comicCardLineage.current_request.winner ?? "no winner"}
                {comicCardLineage.current_request.margin ? ` · ${comicCardLineage.current_request.margin}` : ""}
              </p>
              <p className="mt-1 text-[11px] leading-4 text-zinc-500">
                {comicCardLineage.current_request.math_spine_version ?? "No replay metadata"} · {comicCardLineage.current_request.calibration ?? "uncalibrated"}
              </p>
            </div>
          </div>
        </section>
      )}

      <RosterExplorer roster={matrix.roster} a={a} b={b} record={record}
        onPick={(key, corner) => {
          if (corner === "a") { if (key === b) setB(a); setA(key); }
          else { if (key === a) setA(b); setB(key); }
        }} />

      {corpus && (
        <section className="mt-6 rounded-xl border border-amber-400/20 bg-black/30 p-4">
          <h4 className="font-mono text-[9px] font-black uppercase tracking-[0.14em] text-amber-300">
            The wider Box — {corpus.counts.dossier_fighters} dossier fighters, {corpus.counts.awaiting_registration} awaiting registration
          </h4>
          <p className="mt-2 text-sm leading-6 text-zinc-400">{corpus.law}</p>
          {corpus.primary_evidence_census && (
            <p className="mt-2 text-xs leading-5 text-zinc-500">
              Primary-evidence census: {corpus.primary_evidence_census.registered.with_primary} of{" "}
              {corpus.primary_evidence_census.registered.fighters} registered fighters have a primary
              panel/scene row ({corpus.primary_evidence_census.registered.primary_rows} of{" "}
              {corpus.primary_evidence_census.registered.evidence_rows} evidence rows);{" "}
              {corpus.primary_evidence_census.registered.without_primary} owe extraction.{" "}
              {corpus.primary_evidence_census.law}
            </p>
          )}
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {corpus.awaiting_registration.map((f) => (
              <article key={f.character_id} className="rounded-lg border border-white/10 p-3">
                <p className="font-bold text-white">{f.display_name}</p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.1em] text-amber-300">{f.queue_state.replaceAll("_", " ")}</p>
                <p className="mt-1 text-xs leading-5 text-zinc-400">
                  {f.evidence_count} evidence rows · {f.mechanism_count} mechanisms. Gaps: {f.gaps.join("; ") || "none recorded"}.
                </p>
              </article>
            ))}
          </div>
          <p className="mt-3 text-xs leading-5 text-zinc-500">
            Recovered candidate corpus: {corpus.counts.recovered_candidate_requests} requests across{" "}
            {corpus.counts.recovered_families} families —{" "}
            {corpus.recovered_families.map((f) => `${f.matchup_family} (${f.variants})`).join(" · ")}.
            Variants are sensitivity cases, not fighters. {corpus.counts.historical_needs_fresh_redo} historical
            reports still need a fresh redo.
          </p>
          {corpus.adjudication && (
            <p className="mt-3 text-xs leading-5 text-zinc-400">
              Calibration instrument: blind adjudication set{" "}
              <span className="font-mono text-amber-300">{corpus.adjudication.state.replaceAll("_", " ")}</span>{" "}
              — {corpus.adjudication.size}-pair stratified pilot (target{" "}
              {corpus.adjudication.target_size}), {corpus.adjudication.fighters_covered}{" "}
              fighters covered. {corpus.adjudication.law}
            </p>
          )}
          {corpus.team_faction_packets && (
            <>
              <p className="mt-4 text-xs leading-5 text-zinc-400">
                Candidate casefiles: {corpus.counts.candidate_casefiles} input variants
                ({corpus.counts.candidate_casefiles_baseline} baseline,{" "}
                {corpus.counts.candidate_casefiles_sensitivity} sensitivity/counterfactual) — cases, not fighters,
                not unique battles. Team/faction verdict packets: {corpus.counts.team_faction_packets} awaiting
                Cody verdict; packets promote nothing and score no winner.
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {corpus.team_faction_packets.map((packet) => (
                  <article key={packet.family} className="rounded-lg border border-white/10 p-3">
                    <p className="font-bold text-white">{packet.family}</p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.1em] text-amber-300">
                      {packet.queue_state.replaceAll("_", " ")} · {packet.variants} variant(s)
                      ({packet.baseline_variants} baseline / {packet.sensitivity_variants} sensitivity)
                    </p>
                    <p className="mt-1 text-xs leading-5 text-zinc-400">
                      {packet.evidence_rows_total} evidence rows · {packet.routes_total} routes.{" "}
                      {packet.cody_questions[0]}
                    </p>
                  </article>
                ))}
              </div>
            </>
          )}
        </section>
      )}

      <footer className="mt-6 border-t border-white/10 pt-4 font-mono text-[9px] leading-5 uppercase tracking-[0.08em] text-zinc-600">
        {matrix.how_this_was_made}
        <br />
        Matrix {matrix.matrix_sha256.slice(0, 12)} · shard v0.3 manifest + verified fighter shard · owner {matrix.owner_commit.slice(0, 7)} · {matrix.trials} trials ·
        seed {matrix.seed}
        <br />
        {matrix.proof_ceiling}
      </footer>
    </div>
  );
}
