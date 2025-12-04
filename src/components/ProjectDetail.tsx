import { Goal, Project, TeamMember, WorkflowStage } from "../types";
import { workflowStages } from "../data/mockData";

type Props = {
  project: Project | null;
  owner: TeamMember | undefined;
  goal: Goal | undefined;
};

const stageIndex = (stage: WorkflowStage) => workflowStages.indexOf(stage);

export const ProjectDetail = ({ project, owner, goal }: Props) => {
  if (!project) {
    return (
      <div 
        className="flex h-full min-h-[200px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-700/80 bg-slate-900/60 px-4 text-center"
        role="status"
        aria-live="polite"
      >
        <svg 
          className="h-10 w-10 text-slate-600 mb-3" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={1.5} 
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
          />
        </svg>
        <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
          Select a project card to see details, timeline, and blockers.
        </p>
      </div>
    );
  }

  const currentIndex = stageIndex(project.stage);

  return (
    <section 
      aria-labelledby="project-detail-heading"
      className="flex flex-col gap-4 rounded-xl bg-slate-900/80 p-4 shadow-lg shadow-slate-950/40 ring-1 ring-slate-700/80"
    >
      {/* Header */}
      <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
            Project Details
          </p>
          <h2 
            id="project-detail-heading"
            className="mt-1 text-lg font-bold text-white leading-tight"
          >
            {project.name}
          </h2>
          <p className="mt-1 text-xs text-slate-300 leading-relaxed line-clamp-2">
            {project.description}
          </p>
        </div>
        <div className="flex items-start gap-3 flex-shrink-0 text-right">
          <div className="flex flex-col">
            <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Owner</span>
            <span className="text-xs font-bold text-white">{owner?.name ?? "Unassigned"}</span>
            <span className="text-[10px] text-slate-400">{owner?.role}</span>
          </div>
          <div 
            className="h-8 w-px bg-slate-700" 
            aria-hidden="true"
          />
          <div className="flex flex-col">
            <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Goal</span>
            <span className="text-xs font-bold text-white">{goal?.title ?? "Unaligned"}</span>
          </div>
        </div>
      </header>

      {/* Progress & Timeline */}
      <div className="grid gap-3 sm:grid-cols-2">
        {/* Progress */}
        <div className="space-y-2 rounded-lg bg-slate-950/60 p-3 ring-1 ring-slate-700/80">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-300">Progress</span>
            <span className="text-sm font-bold tabular-nums text-white">{project.progress}%</span>
          </div>
          <div 
            className="h-2 overflow-hidden rounded-full bg-slate-800"
            role="progressbar"
            aria-valuenow={project.progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Project progress: ${project.progress}%`}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400 transition-all duration-500"
              style={{ width: `${project.progress}%` }}
            />
          </div>
        </div>

        {/* Timeline */}
        <div className="space-y-2 rounded-lg bg-slate-950/60 p-3 ring-1 ring-slate-700/80">
          <h3 className="text-xs font-semibold text-slate-300">
            Workflow
          </h3>
          <ol 
            className="flex flex-wrap gap-1"
            aria-label="Workflow stages progress"
          >
            {workflowStages.map((stage, index) => {
              const isComplete = index < currentIndex;
              const isCurrent = index === currentIndex;
              return (
                <li
                  key={stage}
                  className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ${
                    isCurrent
                      ? "bg-cyan-500/20 text-cyan-200 ring-cyan-400/60"
                      : isComplete
                      ? "bg-emerald-500/20 text-emerald-200 ring-emerald-400/60"
                      : "bg-slate-800 text-slate-400 ring-slate-700/80"
                  }`}
                  aria-current={isCurrent ? "step" : undefined}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isCurrent ? "bg-cyan-400" : isComplete ? "bg-emerald-400" : "bg-slate-500"
                    }`}
                    aria-hidden="true"
                  />
                  {stage}
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Blockers & Next Steps */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1.5 rounded-lg bg-slate-950/60 p-3 ring-1 ring-slate-700/80">
          <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-amber-300">
            <svg 
              className="h-3.5 w-3.5" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" 
              />
            </svg>
            Blockers
          </h3>
          <p className="text-xs text-slate-200 leading-relaxed">
            {project.blockers ?? "No major blockers flagged."}
          </p>
        </div>

        <div className="space-y-1.5 rounded-lg bg-slate-950/60 p-3 ring-1 ring-slate-700/80">
          <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-emerald-300">
            <svg 
              className="h-3.5 w-3.5" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M9 5l7 7-7 7" 
              />
            </svg>
            Next Steps
          </h3>
          <p className="text-xs text-slate-200 leading-relaxed">
            {project.nextSteps ?? "Next steps not yet defined."}
          </p>
        </div>
      </div>
    </section>
  );
};
