import { Goal, Project } from "../types";

type Props = {
  goals: Goal[];
  projects: Project[];
  onFilterByGoal: (goalId: number | "all") => void;
};

export const GoalsPanel = ({ goals, projects, onFilterByGoal }: Props) => {
  return (
    <section 
      aria-labelledby="goals-heading"
      className="rounded-xl bg-slate-900/80 p-4 shadow-lg shadow-slate-950/40 ring-1 ring-slate-700/80"
    >
      <header className="flex items-center justify-between gap-2 mb-3">
        <div>
          <h2 id="goals-heading" className="text-xs font-semibold uppercase tracking-wide text-slate-300">
            Goals &amp; Projects
          </h2>
          <p className="mt-0.5 text-[10px] text-slate-400">
            Click a goal to filter the board
          </p>
        </div>
        <button
          type="button"
          onClick={() => onFilterByGoal("all")}
          aria-label="Clear goal filter and show all projects"
          className="rounded-full bg-slate-800 px-3 py-1 text-[10px] font-semibold text-slate-200 ring-1 ring-slate-600 transition-all hover:bg-slate-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
        >
          Show All
        </button>
      </header>

      <div 
        className="grid gap-2 sm:grid-cols-3"
        role="list"
        aria-label="Strategic goals"
      >
        {goals.map((goal) => {
          const related = projects.filter((p) => p.goalId === goal.id);
          const avgProgress =
            related.length === 0
              ? 0
              : Math.round(related.reduce((sum, p) => sum + p.progress, 0) / related.length);

          return (
            <article key={goal.id} role="listitem">
              <button
                type="button"
                onClick={() => onFilterByGoal(goal.id)}
                aria-label={`Filter by ${goal.title}. ${related.length} projects, ${avgProgress}% average progress`}
                className="flex h-full w-full flex-col rounded-lg bg-slate-950/70 p-3 text-left ring-1 ring-slate-700/80 transition-all hover:ring-cyan-500/50 hover:bg-slate-900/50 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                <p className="text-[10px] font-bold uppercase tracking-wide text-cyan-400">
                  Goal {goal.id.toString().padStart(2, "0")}
                </p>
                <h3 className="mt-1 text-sm font-bold text-white leading-tight line-clamp-1">
                  {goal.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-[10px] text-slate-300 leading-relaxed flex-1">
                  {goal.description}
                </p>

                <div className="mt-2 flex items-center justify-between text-[10px]">
                  <span className="font-medium text-slate-400">
                    {related.length} project{related.length === 1 ? "" : "s"}
                  </span>
                  <span className="font-bold text-white">{avgProgress}%</span>
                </div>
                <div 
                  className="mt-1.5 h-1 overflow-hidden rounded-full bg-slate-800"
                  role="progressbar"
                  aria-valuenow={avgProgress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`Average progress: ${avgProgress}%`}
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400 transition-all duration-500"
                    style={{ width: `${avgProgress}%` }}
                  />
                </div>
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
};
