import { useState, useEffect, useRef, useCallback } from "react";
import { Goal, Project, TeamMember, WorkflowStage } from "../types";
import { workflowStages } from "../data/mockData";

type CreateProjectModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (project: Omit<Project, "id">) => void;
  team: TeamMember[];
  goals: Goal[];
};

export const CreateProjectModal = ({
  isOpen,
  onClose,
  onSubmit,
  team,
  goals,
}: CreateProjectModalProps) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [ownerId, setOwnerId] = useState<number>(team[0]?.id ?? 1);
  const [goalId, setGoalId] = useState<number>(goals[0]?.id ?? 1);
  const [stage, setStage] = useState<WorkflowStage>("Ideation");
  const [progress, setProgress] = useState(0);
  const [blockers, setBlockers] = useState("");
  const [nextSteps, setNextSteps] = useState("");

  const modalRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Handle Escape key
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") {
      onClose();
    }
  }, [onClose]);

  // Focus trap and keyboard handling
  useEffect(() => {
    if (isOpen) {
      // Focus the first input when modal opens
      setTimeout(() => firstInputRef.current?.focus(), 50);
      
      // Add escape key listener
      document.addEventListener("keydown", handleKeyDown);
      
      // Prevent body scroll
      document.body.style.overflow = "hidden";
      
      return () => {
        document.removeEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "";
      };
    }
  }, [isOpen, handleKeyDown]);

  // Focus trap
  const handleTabKey = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !modalRef.current) return;

    const focusableElements = modalRef.current.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

    if (e.shiftKey && document.activeElement === firstElement) {
      e.preventDefault();
      lastElement.focus();
    } else if (!e.shiftKey && document.activeElement === lastElement) {
      e.preventDefault();
      firstElement.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onSubmit({
      name: name.trim(),
      description: description.trim(),
      ownerId,
      goalId,
      stage,
      progress,
      blockers: blockers.trim() || undefined,
      nextSteps: nextSteps.trim() || undefined,
    });

    // Reset form
    setName("");
    setDescription("");
    setOwnerId(team[0]?.id ?? 1);
    setGoalId(goals[0]?.id ?? 1);
    setStage("Ideation");
    setProgress(0);
    setBlockers("");
    setNextSteps("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onKeyDown={handleTabKey}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div 
        ref={modalRef}
        className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto mx-4 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-6 shadow-2xl shadow-slate-950/60 ring-1 ring-slate-600/50"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 id="modal-title" className="text-2xl font-bold text-white">
              Create New Project
            </h2>
            <p className="mt-1.5 text-sm text-slate-300">
              Add a new L&amp;D initiative to the board
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Project Name */}
          <div className="flex flex-col gap-2">
            <label 
              htmlFor="project-name"
              className="text-sm font-semibold text-slate-300"
            >
              Project Name <span className="text-rose-400" aria-hidden="true">*</span>
              <span className="sr-only">(required)</span>
            </label>
            <input
              ref={firstInputRef}
              id="project-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Leadership Bootcamp"
              required
              aria-required="true"
              className="w-full rounded-xl border border-slate-600 bg-slate-800/60 px-4 py-3 text-base text-slate-100 placeholder-slate-400 transition-all focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
            />
          </div>

          {/* Description */}
          <div className="flex flex-col gap-2">
            <label 
              htmlFor="project-description"
              className="text-sm font-semibold text-slate-300"
            >
              Description <span className="text-rose-400" aria-hidden="true">*</span>
              <span className="sr-only">(required)</span>
            </label>
            <textarea
              id="project-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief description of the project..."
              required
              aria-required="true"
              rows={3}
              className="w-full resize-none rounded-xl border border-slate-600 bg-slate-800/60 px-4 py-3 text-base text-slate-100 placeholder-slate-400 transition-all focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
            />
          </div>

          {/* Owner and Goal Row */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Owner */}
            <div className="flex flex-col gap-2">
              <label 
                htmlFor="project-owner"
                className="text-sm font-semibold text-slate-300"
              >
                Owner
              </label>
              <select
                id="project-owner"
                value={ownerId}
                onChange={(e) => setOwnerId(Number(e.target.value))}
                className="w-full cursor-pointer rounded-xl border border-slate-600 bg-slate-800/60 px-4 py-3 text-base text-slate-100 transition-all focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
              >
                {team.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Goal */}
            <div className="flex flex-col gap-2">
              <label 
                htmlFor="project-goal"
                className="text-sm font-semibold text-slate-300"
              >
                Aligned Goal
              </label>
              <select
                id="project-goal"
                value={goalId}
                onChange={(e) => setGoalId(Number(e.target.value))}
                className="w-full cursor-pointer rounded-xl border border-slate-600 bg-slate-800/60 px-4 py-3 text-base text-slate-100 transition-all focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
              >
                {goals.map((goal) => (
                  <option key={goal.id} value={goal.id}>
                    {goal.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Workflow Stage and Progress Row */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Workflow Stage */}
            <div className="flex flex-col gap-2">
              <label 
                htmlFor="project-stage"
                className="text-sm font-semibold text-slate-300"
              >
                Workflow Stage
              </label>
              <select
                id="project-stage"
                value={stage}
                onChange={(e) => setStage(e.target.value as WorkflowStage)}
                className="w-full cursor-pointer rounded-xl border border-slate-600 bg-slate-800/60 px-4 py-3 text-base text-slate-100 transition-all focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
              >
                {workflowStages.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {/* Progress */}
            <div className="flex flex-col gap-2">
              <label 
                htmlFor="project-progress"
                className="text-sm font-semibold text-slate-300"
              >
                Progress: <span className="font-bold text-cyan-400">{progress}%</span>
              </label>
              <div className="flex items-center gap-4">
                <input
                  id="project-progress"
                  type="range"
                  min={0}
                  max={100}
                  value={progress}
                  onChange={(e) => setProgress(Number(e.target.value))}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progress}
                  className="flex-1 h-2 cursor-pointer appearance-none rounded-full bg-slate-700 accent-cyan-500 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-cyan-500 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-cyan-500/30 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-900"
                />
                <output 
                  htmlFor="project-progress"
                  className="min-w-[3.5ch] text-right text-base font-bold tabular-nums text-cyan-400"
                >
                  {progress}%
                </output>
              </div>
            </div>
          </div>

          {/* Blockers */}
          <div className="flex flex-col gap-2">
            <label 
              htmlFor="project-blockers"
              className="text-sm font-semibold text-slate-300"
            >
              Blockers <span className="text-slate-500 font-normal">(optional)</span>
            </label>
            <input
              id="project-blockers"
              type="text"
              value={blockers}
              onChange={(e) => setBlockers(e.target.value)}
              placeholder="Any blockers or dependencies..."
              className="w-full rounded-xl border border-slate-600 bg-slate-800/60 px-4 py-3 text-base text-slate-100 placeholder-slate-400 transition-all focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
            />
          </div>

          {/* Next Steps */}
          <div className="flex flex-col gap-2">
            <label 
              htmlFor="project-nextsteps"
              className="text-sm font-semibold text-slate-300"
            >
              Next Steps <span className="text-slate-500 font-normal">(optional)</span>
            </label>
            <input
              id="project-nextsteps"
              type="text"
              value={nextSteps}
              onChange={(e) => setNextSteps(e.target.value)}
              placeholder="What's the next action item..."
              className="w-full rounded-xl border border-slate-600 bg-slate-800/60 px-4 py-3 text-base text-slate-100 placeholder-slate-400 transition-all focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 mt-2 pt-5 border-t border-slate-700/50">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-6 py-3 text-base font-semibold text-slate-300 transition-colors hover:bg-slate-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-900"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-cyan-600 to-cyan-500 px-6 py-3 text-base font-bold text-white shadow-lg shadow-cyan-500/25 transition-all hover:from-cyan-500 hover:to-cyan-400 hover:shadow-cyan-500/40 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-900 active:scale-[0.98]"
            >
              Create Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
