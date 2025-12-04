import { Goal, Project, WorkflowStage } from "../types";
import { workflowStages } from "../data/mockData";

type Props = {
  projects: Project[];
  goals: Goal[];
};

export const StatsOverview = ({ projects, goals }: Props) => {
  const totalProjects = projects.length;
  const avgProgress =
    totalProjects === 0 ? 0 : Math.round(projects.reduce((sum, p) => sum + p.progress, 0) / totalProjects);

  const projectsByStage: Record<WorkflowStage, number> = {
    Ideation: 0,
    Design: 0,
    Development: 0,
    Review: 0,
    Deployment: 0
  };
  projects.forEach((p) => {
    projectsByStage[p.stage] += 1;
  });

  const goalCounts = goals.map((g) => ({
    goal: g,
    count: projects.filter((p) => p.goalId === g.id).length
  }));
  const maxGoalCount = Math.max(1, ...goalCounts.map((g) => g.count));

  return (
    <section aria-labelledby="stats-heading" className="grid gap-3 md:grid-cols-3">
      <h2 id="stats-heading" className="sr-only">Dashboard Statistics Overview</h2>
      
      {/* Overview Card */}
      <article className="rounded-xl bg-slate-900/70 p-4 shadow-lg shadow-slate-950/40 ring-1 ring-slate-700/80">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-300">
          Overview
        </h3>
        <div className="mt-3 flex items-end justify-between">
          <div>
            <p className="text-xs font-medium text-slate-400">Active projects</p>
            <p className="mt-0.5 text-3xl font-bold tabular-nums text-white" aria-label={`${totalProjects} active projects`}>
              {totalProjects}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs font-medium text-slate-400">Avg. completion</p>
            <p className="mt-0.5 text-3xl font-bold tabular-nums text-white" aria-label={`${avgProgress} percent average completion`}>
              {avgProgress}%
            </p>
          </div>
        </div>
        <div className="mt-3">
          <div 
            className="h-1.5 overflow-hidden rounded-full bg-slate-800"
            role="progressbar"
            aria-valuenow={avgProgress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Average project completion: ${avgProgress}%`}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 to-cyan-400 transition-all duration-500"
              style={{ width: `${avgProgress}%` }}
            />
          </div>
        </div>
      </article>

      {/* Workflow Mix Card */}
      <article className="rounded-xl bg-slate-900/70 p-4 shadow-lg shadow-slate-950/40 ring-1 ring-slate-700/80">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-300">
          Workflow Mix
        </h3>
        <dl className="mt-3 grid grid-cols-3 gap-1.5 sm:grid-cols-5">
          {workflowStages.map((stage) => {
            const count = projectsByStage[stage];
            return (
              <div
                key={stage}
                className="flex flex-col items-center rounded-lg bg-slate-950/60 px-2 py-2 ring-1 ring-slate-700/80"
              >
                <dd className="text-xl font-bold tabular-nums text-white">
                  {count}
                </dd>
                <dt className="text-[10px] font-medium uppercase tracking-wide text-slate-400 text-center">
                  {stage}
                </dt>
              </div>
            );
          })}
        </dl>
      </article>

      {/* Goal Alignment Card */}
      <article className="rounded-xl bg-slate-900/70 p-4 shadow-lg shadow-slate-950/40 ring-1 ring-slate-700/80">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-300">
          Goal Alignment
        </h3>
        <div className="mt-3 space-y-2" role="list" aria-label="Goal alignment progress">
          {goalCounts.map(({ goal, count }) => (
            <div 
              key={goal.id} 
              className="flex items-center gap-2"
              role="listitem"
            >
              <span className="text-xs text-slate-300 truncate w-24 flex-shrink-0" title={goal.title}>
                {goal.title}
              </span>
              <div 
                className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800"
                role="progressbar"
                aria-valuenow={count}
                aria-valuemin={0}
                aria-valuemax={maxGoalCount}
                aria-label={`${goal.title}: ${count} projects`}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 to-cyan-400 transition-all duration-500"
                  style={{ width: `${(count / maxGoalCount) * 100 || 0}%` }}
                />
              </div>
              <span 
                className="w-5 text-right text-xs font-semibold tabular-nums text-slate-200"
                aria-hidden="true"
              >
                {count}
              </span>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
};
