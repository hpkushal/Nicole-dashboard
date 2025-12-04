import { useMemo, useState } from "react";
import { Layout } from "./components/Layout";
import { StatsOverview } from "./components/StatsOverview";
import { FiltersBar } from "./components/FiltersBar";
import { WorkflowBoard } from "./components/WorkflowBoard";
import { GoalsPanel } from "./components/GoalsPanel";
import { ProjectDetail } from "./components/ProjectDetail";
import { CreateProjectModal } from "./components/CreateProjectModal";
import { goals, projects as initialProjects, teamMembers } from "./data/mockData";
import { Project, ProjectFilter } from "./types";

const App = () => {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [filter, setFilter] = useState<ProjectFilter>({
    ownerId: "all",
    stage: "all",
    goalId: "all",
    sortBy: "progressDesc"
  });
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(projects[0]?.id ?? null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const filteredProjects = useMemo(() => {
    let list = [...projects];

    if (filter.ownerId && filter.ownerId !== "all") {
      list = list.filter((p) => p.ownerId === filter.ownerId);
    }
    if (filter.stage && filter.stage !== "all") {
      list = list.filter((p) => p.stage === filter.stage);
    }
    if (filter.goalId && filter.goalId !== "all") {
      list = list.filter((p) => p.goalId === filter.goalId);
    }

    switch (filter.sortBy) {
      case "name":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "progressAsc":
        list.sort((a, b) => a.progress - b.progress);
        break;
      case "progressDesc":
      default:
        list.sort((a, b) => b.progress - a.progress);
        break;
    }

    return list;
  }, [filter, projects]);

  const selectedProject = filteredProjects.find((p) => p.id === selectedProjectId) ?? null;

  const handleFilterChange = (next: ProjectFilter) => {
    setFilter(next);
    if (selectedProjectId && !projects.find((p) => p.id === selectedProjectId)) {
      setSelectedProjectId(null);
    }
  };

  const handleFilterByGoal = (goalId: number | "all") => {
    setFilter((prev) => ({ ...prev, goalId }));
  };

  const handleCreateProject = (projectData: Omit<Project, "id">) => {
    const newId = Math.max(...projects.map((p) => p.id), 0) + 1;
    const newProject: Project = {
      id: newId,
      ...projectData,
    };
    setProjects((prev) => [...prev, newProject]);
    setSelectedProjectId(newId);
  };

  return (
    <Layout onCreateProject={() => setIsCreateModalOpen(true)}>
      <div className="flex flex-col gap-4">
        {/* Stats Overview */}
        <StatsOverview projects={projects} goals={goals} />
        
        {/* Filters */}
        <FiltersBar filter={filter} onChange={handleFilterChange} team={teamMembers} goals={goals} />
        
        {/* Workflow Board - Full Width */}
        <WorkflowBoard
          projects={filteredProjects}
          team={teamMembers}
          goals={goals}
          selectedProjectId={selectedProjectId}
          onSelectProject={setSelectedProjectId}
        />
        
        {/* Project Detail & Goals Panel - Side by Side */}
        <div className="grid gap-4 lg:grid-cols-2">
          <ProjectDetail
            project={selectedProject}
            owner={
              selectedProject ? teamMembers.find((t) => t.id === selectedProject.ownerId) : undefined
            }
            goal={selectedProject ? goals.find((g) => g.id === selectedProject.goalId) : undefined}
          />
          <GoalsPanel goals={goals} projects={projects} onFilterByGoal={handleFilterByGoal} />
        </div>
      </div>

      <CreateProjectModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateProject}
        team={teamMembers}
        goals={goals}
      />
    </Layout>
  );
};

export default App;
