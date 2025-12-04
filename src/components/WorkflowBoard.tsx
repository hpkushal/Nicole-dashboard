import { Project, TeamMember, Goal } from "../types";
import { workflowStages } from "../data/mockData";
import { ProjectCard } from "./ProjectCard";

type Props = {
  projects: Project[];
  team: TeamMember[];
  goals: Goal[];
  selectedProjectId: number | null;
  onSelectProject: (id: number) => void;
};

export const WorkflowBoard = ({
  projects,
  team,
  goals,
  selectedProjectId,
  onSelectProject
}: Props) => {
  return (
    <section 
      aria-labelledby="board-heading"
      className="rounded-2xl bg-slate-900/80 p-4 shadow-lg shadow-slate-950/40 ring-1 ring-slate-700/80"
    >
      <header className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between mb-4">
        <h2 id="board-heading" className="text-xs font-semibold uppercase tracking-wide text-slate-300">
          Project Board
        </h2>
        <p className="text-xs text-slate-400">
          Kanban-style view by workflow stage
        </p>
      </header>

      {/* Horizontally scrollable container for smaller screens */}
      <div className="overflow-x-auto -mx-4 px-4 pb-2">
        <div 
          className="grid gap-3 min-w-[900px]"
          style={{ gridTemplateColumns: 'repeat(5, minmax(160px, 1fr))' }}
          role="region"
          aria-label="Project workflow stages"
        >
          {workflowStages.map((stage) => {
            const columnProjects = projects.filter((p) => p.stage === stage);
            return (
              <div
                key={stage}
                className="flex min-h-[280px] flex-col gap-2 rounded-xl bg-slate-950/60 p-3 ring-1 ring-slate-700/80"
                role="region"
                aria-label={`${stage} stage with ${columnProjects.length} project${columnProjects.length === 1 ? "" : "s"}`}
              >
                {/* Column Header */}
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-800">
                  <div className="flex items-center gap-2 min-w-0">
                    <span 
                      className="h-2 w-2 rounded-full bg-sky-400 flex-shrink-0" 
                      aria-hidden="true"
                    />
                    <h3 className="text-xs font-bold uppercase tracking-wide text-slate-200">
                      {stage}
                    </h3>
                  </div>
                  <span className="text-xs font-semibold text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full">
                    {columnProjects.length}
                  </span>
                </div>
                
                {/* Cards Container */}
                <div 
                  className="flex flex-1 flex-col gap-2 overflow-y-auto"
                  role="list"
                  aria-label={`${stage} projects`}
                >
                  {columnProjects.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      owner={team.find((t) => t.id === project.ownerId)}
                      goal={goals.find((g) => g.id === project.goalId)}
                      isSelected={selectedProjectId === project.id}
                      onSelect={() => onSelectProject(project.id)}
                    />
                  ))}
                  {columnProjects.length === 0 && (
                    <div 
                      className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-slate-700/70 bg-slate-900/40 p-4 text-center text-xs text-slate-500"
                      role="status"
                    >
                      No projects in this stage
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
