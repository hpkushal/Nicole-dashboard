import { Goal, ProjectFilter, TeamMember, WorkflowStage } from "../types";
import { workflowStages } from "../data/mockData";

type Props = {
  filter: ProjectFilter;
  onChange: (value: ProjectFilter) => void;
  team: TeamMember[];
  goals: Goal[];
};

export const FiltersBar = ({ filter, onChange, team, goals }: Props) => {
  const updateFilter = (partial: Partial<ProjectFilter>) => {
    onChange({ ...filter, ...partial });
  };

  return (
    <section 
      aria-labelledby="filters-heading"
      className="flex flex-col gap-3 rounded-xl bg-slate-900/70 p-4 shadow-lg shadow-slate-950/40 ring-1 ring-slate-700/80 md:flex-row md:items-end md:justify-between"
    >
      <div className="flex-shrink-0">
        <h2 id="filters-heading" className="text-xs font-semibold uppercase tracking-wide text-slate-300">
          Filters &amp; Sorting
        </h2>
        <p className="mt-1 text-xs text-slate-400">
          Filter by owner, stage, goal, or sort.
        </p>
      </div>

      <div className="grid flex-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {/* Owner Filter */}
        <div className="flex flex-col gap-1">
          <label 
            htmlFor="filter-owner"
            className="text-[10px] font-semibold uppercase tracking-wide text-slate-400"
          >
            Owner
          </label>
          <select
            id="filter-owner"
            className="h-9 rounded-lg border border-slate-600 bg-slate-800/80 px-3 text-xs text-slate-100 transition-all focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
            value={filter.ownerId ?? "all"}
            onChange={(e) =>
              updateFilter({
                ownerId: e.target.value === "all" ? "all" : Number(e.target.value)
              })
            }
          >
            <option value="all">All members</option>
            {team.map((member) => (
              <option key={member.id} value={member.id}>
                {member.name}
              </option>
            ))}
          </select>
        </div>

        {/* Workflow Filter */}
        <div className="flex flex-col gap-1">
          <label 
            htmlFor="filter-workflow"
            className="text-[10px] font-semibold uppercase tracking-wide text-slate-400"
          >
            Stage
          </label>
          <select
            id="filter-workflow"
            className="h-9 rounded-lg border border-slate-600 bg-slate-800/80 px-3 text-xs text-slate-100 transition-all focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
            value={filter.stage ?? "all"}
            onChange={(e) =>
              updateFilter({
                stage: e.target.value === "all" ? "all" : (e.target.value as WorkflowStage)
              })
            }
          >
            <option value="all">All stages</option>
            {workflowStages.map((stage) => (
              <option key={stage} value={stage}>
                {stage}
              </option>
            ))}
          </select>
        </div>

        {/* Goal Filter */}
        <div className="flex flex-col gap-1">
          <label 
            htmlFor="filter-goal"
            className="text-[10px] font-semibold uppercase tracking-wide text-slate-400"
          >
            Goal
          </label>
          <select
            id="filter-goal"
            className="h-9 rounded-lg border border-slate-600 bg-slate-800/80 px-3 text-xs text-slate-100 transition-all focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
            value={filter.goalId ?? "all"}
            onChange={(e) =>
              updateFilter({
                goalId: e.target.value === "all" ? "all" : Number(e.target.value)
              })
            }
          >
            <option value="all">All goals</option>
            {goals.map((goal) => (
              <option key={goal.id} value={goal.id}>
                {goal.title}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Filter */}
        <div className="flex flex-col gap-1">
          <label 
            htmlFor="filter-sort"
            className="text-[10px] font-semibold uppercase tracking-wide text-slate-400"
          >
            Sort
          </label>
          <select
            id="filter-sort"
            className="h-9 rounded-lg border border-slate-600 bg-slate-800/80 px-3 text-xs text-slate-100 transition-all focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
            value={filter.sortBy ?? "progressDesc"}
            onChange={(e) =>
              updateFilter({
                sortBy: e.target.value as ProjectFilter["sortBy"]
              })
            }
          >
            <option value="progressDesc">High → Low</option>
            <option value="progressAsc">Low → High</option>
            <option value="name">Name A-Z</option>
          </select>
        </div>
      </div>
    </section>
  );
};
