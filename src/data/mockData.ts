import { Goal, Project, TeamMember, WorkflowStage } from "../types";

export const workflowStages: WorkflowStage[] = ["Ideation", "Design", "Development", "Review", "Deployment"];

export const teamMembers: TeamMember[] = [
  { id: 1, name: "Alex Lopez", role: "L&D Specialist", avatarColor: "bg-sky-500" },
  { id: 2, name: "Jordan Lee", role: "Instructional Designer", avatarColor: "bg-emerald-500" },
  { id: 3, name: "Priya Patel", role: "Program Manager", avatarColor: "bg-violet-500" },
  { id: 4, name: "Sam Chen", role: "Learning Engineer", avatarColor: "bg-amber-500" }
];

export const goals: Goal[] = [
  {
    id: 1,
    title: "Enhance onboarding experience",
    description: "Improve new hire learning journey."
  },
  {
    id: 2,
    title: "Upskill people managers",
    description: "Deepen leadership and coaching capabilities."
  },
  {
    id: 3,
    title: "Modernize compliance training",
    description: "Make must-do learning shorter, smarter, and more engaging."
  }
];

export const projects: Project[] = [
  {
    id: 1,
    name: "New Manager Training",
    ownerId: 1,
    goalId: 2,
    stage: "Design",
    progress: 42,
    description: "Creating a new blended program for first-time managers.",
    blockers: "Awaiting stakeholder sign-off on learning outcomes.",
    nextSteps: "Finalize outline and pilot agenda with People Ops."
  },
  {
    id: 2,
    name: "Onboarding 2.0",
    ownerId: 3,
    goalId: 1,
    stage: "Development",
    progress: 68,
    description: "Reimagining day 1-30 for new hires across all regions.",
    blockers: "Need updated product content from PMM.",
    nextSteps: "Record welcome videos and migrate to new LMS template."
  },
  {
    id: 3,
    name: "Code of Conduct Refresh",
    ownerId: 2,
    goalId: 3,
    stage: "Review",
    progress: 81,
    description: "Short-form, scenario-based compliance training.",
    blockers: "Legal team bandwidth for final review.",
    nextSteps: "Tighten scenarios based on legal feedback."
  },
  {
    id: 4,
    name: "Coaching Conversations Lab",
    ownerId: 4,
    goalId: 2,
    stage: "Ideation",
    progress: 15,
    description: "Live practice lab for managers to rehearse tough talks.",
    blockers: "Need volunteer managers for alpha cohort.",
    nextSteps: "Draft experience map and facilitator guide."
  },
  {
    id: 5,
    name: "Just-in-Time Microlearning",
    ownerId: 1,
    goalId: 1,
    stage: "Development",
    progress: 54,
    description: "Microlearning library for the top 10 onboarding questions.",
    blockers: "Design bandwidth to create visuals.",
    nextSteps: "Storyboards for first 5 modules."
  }
];


