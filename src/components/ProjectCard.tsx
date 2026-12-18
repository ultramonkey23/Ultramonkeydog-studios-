/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { CSSProperties } from "react";
import {
  Activity,
  ArrowUpRight,
  Crown,
  ExternalLink,
  FileWarning,
  Flame,
  Gamepad2,
  Layers3,
  Music,
  Play,
  Scale,
  Sparkles,
  Swords,
  Trophy,
} from "lucide-react";

import {
  Project,
  ProjectVisualStyle,
  PublicMediaState,
  PublicVisualEvidence,
  VisualEvidenceState,
} from "../types";
import ProceduralField from "./ProceduralField";
import "../project-material.css";

interface ProjectCardProps {
  project: Project;
}

const styleTheme: Record<
  ProjectVisualStyle,
  {
    accent: string;
    signal: string;
    secondary: string;
    pop: string;
    structure: string;
    icon: typeof Gamepad2;
  }
> = {
  "what-we-fed": { accent: "#72c85d", signal: "#f16b3b", secondary: "#7d6ad8", pop: "#b6d74d", structure: "#f0dfae", icon: Layers3 },
  "bone-league": { accent: "#eb4a3f", signal: "#4dd0d6", secondary: "#8f63d7", pop: "#b7d94a", structure: "#f1deb6", icon: Trophy },
  "savage-crown": { accent: "#e74d2f", signal: "#ffc94c", secondary: "#3bc7c6", pop: "#c66cff", structure: "#f2d79d", icon: Crown },
  "saga-anxious-fluff": { accent: "#ff7167", signal: "#5cc8ff", secondary: "#b995ff", pop: "#ffd84a", structure: "#fff0c9", icon: Sparkles },
  "feral-formation": { accent: "#ff9c45", signal: "#48bda0", secondary: "#776bd8", pop: "#d978aa", structure: "#e8e1c2", icon: Layers3 },
  "box-o-battles": { accent: "#e94b39", signal: "#ffc447", secondary: "#3f7cff", pop: "#b66ee8", structure: "#f6e4b6", icon: Scale },
  "muttpit": { accent: "#c9772f", signal: "#f2b74c", secondary: "#b489ff", pop: "#b7d94a", structure: "#e9d9b0", icon: Gamepad2 },
  "ghengis-mon": { accent: "#f2b74c", signal: "#e65100", secondary: "#9c27b0", pop: "#ffd700", structure: "#f5e6c8", icon: Swords },
  fretfang: { accent: "#ff5d5d", signal: "#ffb45c", secondary: "#c98cff", pop: "#7fd8ff", structure: "#f0dcb2", icon: Music },
  voidwalking: { accent: "#f54b72", signal: "#73efff", secondary: "#542c88", pop: "#ffbd4a", structure: "#ffe08a", icon: Play },
  "borrowed-weight": { accent: "#e63b2e", signal: "#ffb45c", secondary: "#8f2d3a", pop: "#ffd24a", structure: "#f3ddc0", icon: Flame },
};

const mediaTone: Record<PublicMediaState, string> = {
  PLAYABLE_DEMO: "project-card__status--playable",
  NATIVE_BUILD: "project-card__status--native",
  PRECOMPUTED_MATRIX: "project-card__status--packet",
  EARLY_BUILD: "project-card__status--early",
  CAPTURE_REQUIRED: "project-card__status--capture",
  MUSIC_VIDEO: "project-card__status--early",
};

const evidenceTone: Record<VisualEvidenceState, string> = {
  PROMOTED_RUNTIME_ENVIRONMENT: "project-card__evidence-state--promoted",
  PROMOTED_RUNTIME_GAMEPLAY: "project-card__evidence-state--promoted",
  WIRED_RUNTIME_CANDIDATE_DEVICE_PARTIAL: "project-card__evidence-state--partial",
  ACCEPTED_REFERENCE: "project-card__evidence-state--reference",
  CAPTURE_REQUIRED: "project-card__evidence-state--capture",
  PROMOTED_ARTIST_VIDEO: "project-card__evidence-state--promoted",
};

function EvidenceCard({ item }: { item: PublicVisualEvidence }) {
  const hasImage = Boolean(item.src && item.alt && item.sourceUrl);

  return (
    <article className="project-card__evidence">
      {hasImage ? (
        <a
          href={item.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="project-card__evidence-media group/evidence block overflow-hidden"
          aria-label={`Open source for ${item.title}`}
        >
          <img
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            loading="lazy"
            decoding="async"
            className={`w-full transition-transform duration-150 group-hover/evidence:translate-x-1 ${
              item.height && item.width && item.height > item.width
                ? "aspect-[4/5] bg-black object-contain"
                : "aspect-[2/1] object-cover"
            }`}
          />
        </a>
      ) : (
        <div className="project-card__evidence-empty">
          <FileWarning size={28} aria-hidden="true" />
        </div>
      )}

      <div className="p-4">
        <span className={`project-card__evidence-state ${evidenceTone[item.state]}`}>
          {item.state.replaceAll("_", " ")}
        </span>
        <h5 className="mt-3 font-display text-base uppercase tracking-[0.02em] text-[var(--project-structure)]">
          {item.title}
        </h5>
        <p className="mt-2 text-xs leading-5 text-[var(--umd-ash)]">{item.note}</p>
        {item.limitation && (
          <p className="mt-3 border-l-2 border-[var(--project-accent)] pl-3 text-[11px] leading-5 text-[var(--umd-bone)]/78">
            {item.limitation}
          </p>
        )}
        {item.sourceUrl ? (
          <a
            href={item.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-[var(--umd-ash)] transition-colors hover:text-[var(--project-pop)]"
          >
            <ExternalLink size={12} />
            {item.sourceLabel}
          </a>
        ) : (
          /* Owner is a private repository: cite it, do not publish a link the public cannot open. */
          <span className="mt-4 inline-flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-[var(--umd-ash)]">
            <FileWarning size={12} />
            {item.sourceLabel}
          </span>
        )}
      </div>
    </article>
  );
}

function ProjectVisualPlate({ project }: { project: Project }) {
  const visual = project.publicVisual;
  const theme = styleTheme[visual.style];
  const Icon = theme.icon;

  return (
    <div className="project-card__visual">
      <ProceduralField seed={`${project.id}:${visual.heading}`} variant={visual.style} />
      <div className="project-card__visual-shade" />
      <div className="project-card__color-tabs" aria-hidden="true"><span /><span /><span /><span /></div>

      <div className="project-card__visual-content">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <span className="project-card__framing-label">
            <Icon size={13} />
            Studio-generated framing
          </span>
          <span className={`project-card__status ${mediaTone[visual.mediaState]}`}>
            {visual.mediaLabel}
          </span>
        </div>

        <div className="max-w-2xl">
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--project-signal)]">
            {project.title}
          </p>
          <h4 className="mt-2 font-display text-3xl uppercase leading-[0.92] tracking-[0.01em] text-[var(--project-structure)] sm:text-4xl">
            {visual.heading}
          </h4>
          <div className="project-card__title-line" />
          <div className="mt-4 flex flex-wrap gap-2">
            {visual.facets.map((facet, index) => (
              <span key={facet} className="project-card__facet" data-facet-index={index}>{facet}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const theme = styleTheme[project.publicVisual.style];
  const evidence = project.publicVisual.evidence ?? [];
  const customProperties = {
    "--project-accent": theme.accent,
    "--project-signal": theme.signal,
    "--project-secondary": theme.secondary,
    "--project-pop": theme.pop,
    "--project-structure": theme.structure,
  } as CSSProperties;

  return (
    <article id={`project-card-${project.id}`} className="project-card p-4 sm:p-5" style={customProperties}>
      <ProjectVisualPlate project={project} />

      <div className="project-card__body">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="font-display text-3xl uppercase leading-none tracking-[0.02em] text-[var(--project-structure)]">
              {project.title}
            </h3>
            {project.tone && (
              <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.15em] text-[var(--project-signal)]">
                {project.tone}
              </p>
            )}
          </div>
          <span className="project-card__status project-card__status--capture w-fit">{project.status}</span>
        </div>

        <p className="mt-4 text-sm leading-7 text-[var(--umd-bone)]/84">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((tag, index) => (
            <span key={tag} className="project-card__tag" data-tag-index={index}>{tag}</span>
          ))}
        </div>

        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card__action mt-5"
          >
            <Gamepad2 size={15} />
            {project.demoLabel ?? "Open project"}
            <ArrowUpRight size={14} />
          </a>
        )}

        {project.trailerUrl && (
          <a
            href={project.trailerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card__action mt-5"
          >
            <Play size={15} />
            {project.trailerLabel ?? "Watch video"}
            <ArrowUpRight size={14} />
          </a>
        )}

        <details className="project-card__drawer">
          <summary>
            <span><Activity size={13} /> Open the creature file</span>
            <small>Receipts, limitations & guts</small>
          </summary>

          <div className="project-card__drawer-body">
            <div className="project-card__truth">
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-[var(--project-pop)]">
                Current public truth
              </p>
              <p className="mt-2 text-xs leading-6 text-[var(--umd-ash)]">
                {project.expandedDetails ?? project.publicVisual.note}
              </p>
            </div>

            {evidence.length > 0 && (
              <div className={`mt-4 grid gap-3 ${evidence.length > 1 ? "md:grid-cols-2" : ""}`}>
                {evidence.map((item) => <EvidenceCard key={item.id} item={item} />)}
              </div>
            )}

            {project.systemsUnderTheHood && project.systemsUnderTheHood.length > 0 && (
              <div className="mt-5 border-t border-[var(--umd-line-soft)] pt-5">
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-[var(--project-signal)]">
                  Open the guts
                </p>
                <ul className="mt-3 grid gap-2 text-xs leading-5 text-[var(--umd-ash)] sm:grid-cols-2">
                  {project.systemsUnderTheHood.map((system, index) => (
                    <li key={system} className="flex gap-2">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0"
                        style={{ background: index % 3 === 0 ? theme.accent : index % 3 === 1 ? theme.secondary : theme.pop }}
                      />
                      <span>{system}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </details>
      </div>
    </article>
  );
}
