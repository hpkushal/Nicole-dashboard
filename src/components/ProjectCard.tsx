import { Goal, Project, TeamMember } from "../types";

type Props = {
  project: Project;
  owner: TeamMember | undefined;
  goal: Goal | undefined;
  onSelect: () => void;
  isSelected: boolean;
};

export const ProjectCard = ({ project, owner, goal, onSelect, isSelected }: Props) => {
  const stageColors: Record<Project["stage"], string> = {
    Ideation: "bg-violet-500/25 text-violet-200 ring-violet-400/50",
    Design: "bg-sky-500/25 text-sky-200 ring-sky-400/50",
    Development: "bg-amber-500/25 text-amber-100 ring-amber-400/50",
    Review: "bg-emerald-500/25 text-emerald-100 ring-emerald-400/50",
    Deployment: "bg-rose-500/25 text-rose-100 ring-rose-400/50"
  };

  const progressColor =
    project.progress >= 80
      ? "from-emerald-400 via-lime-300 to-emerald-400"
      : project.progress >= 40
      ? "from-sky-400 via-cyan-300 to-sky-400"
      : "from-amber-400 via-orange-300 to-amber-400";

  const ownerInitials = owner?.name
    .split(" ")
    .map((n) => n[0])
    .join("") ?? "?";

  return (
    <article 
      role="listitem"
      className="group"
    >
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={isSelected}
        aria-label={`${project.name}, ${project.progress}% complete, owned by ${owner?.name ?? "Unassigned"}, stage: ${project.stage}. Click to view details.`}
        className={`flex w-full flex-col rounded-xl bg-slate-900/70 p-3 text-left shadow-lg shadow-slate-950/40 ring-1 transition-all focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-950 ${
          isSelected 
            ? "ring-cyan-400/70 bg-slate-800/70" 
            : "ring-slate-700/80 hover:ring-cyan-500/50 hover:bg-slate-800/50"
        }`}
      >
        {/* Top Row: Owner & Stage Badge - Stacked */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          {/* Owner Badge */}
          <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-800/80 px-2 py-1 ring-1 ring-slate-700/80">
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-white ${
                owner?.avatarColor ?? "bg-slate-600"
              }`}
              aria-hidden="true"
            >
              {ownerInitials}
            </span>
            <span className="text-xs font-medium text-slate-200 truncate max-w-[80px]">
              {owner?.name ?? "Unassigned"}
            </span>
          </div>
          
          {/* Stage Badge */}
          <span
            className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ring-1 ${stageColors[project.stage]}`}
          >
            {project.stage}
          </span>
        </div>

        {/* Project Title */}
        <h4 className="mt-2 text-sm font-bold text-white leading-tight">
          {project.name}
        </h4>
        
        {/* Description - truncated to 2 lines */}
        <p className="mt-1 line-clamp-2 text-xs text-slate-300 leading-relaxed">
          {project.description}
        </p>

        {/* Progress Section */}
        <div className="mt-3 space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-slate-400">Progress</span>
            <span className="font-bold tabular-nums text-white">{project.progress}%</span>
          </div>
          
          {/* Progress Bar */}
          <div 
            className="h-1.5 overflow-hidden rounded-full bg-slate-800"
            role="progressbar"
            aria-valuenow={project.progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${project.progress}% complete`}
          >
            <div
              className={`h-full rounded-full bg-gradient-to-r transition-all duration-300 ${progressColor}`}
              style={{ width: `${project.progress}%` }}
            />
          </div>
        </div>
        
        {/* Footer - Stacked Layout */}
        <div className="mt-3 flex flex-col gap-1.5">
          {/* Goal */}
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
            <span 
              className="h-1.5 w-1.5 rounded-full bg-sky-400 flex-shrink-0" 
              aria-hidden="true"
            />
            <span className="truncate">{goal?.title ?? "Unaligned"}</span>
          </span>
          
          {/* View Details Link */}
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 group-hover:text-cyan-300 transition-colors">
            View details
            <span 
              aria-hidden="true" 
              className="transition-transform group-hover:translate-x-0.5"
            >
              →
            </span>
          </span>
        </div>
      </button>
    </article>
  );
};
