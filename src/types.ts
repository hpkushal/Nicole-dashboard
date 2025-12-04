export type WorkflowStage = "Ideation" | "Design" | "Development" | "Review" | "Deployment";

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  avatarColor: string;
}

export interface Goal {
  id: number;
  title: string;
  description: string;
}

export interface Project {
  id: number;
  name: string;
  ownerId: number;
  goalId: number;
  stage: WorkflowStage;
  progress: number;
  description: string;
  blockers?: string;
  nextSteps?: string;
}

export type ProjectFilter = {
  ownerId?: number | "all";
  stage?: WorkflowStage | "all";
  goalId?: number | "all";
  sortBy?: "progressAsc" | "progressDesc" | "name";
};


