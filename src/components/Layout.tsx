import { ReactNode } from "react";

type LayoutProps = {
  children: ReactNode;
  onCreateProject?: () => void;
};

export const Layout = ({ children, onCreateProject }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-cyan-600 focus:px-4 focus:py-2 focus:text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
      >
        Skip to main content
      </a>
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 md:px-6 lg:py-8">
        <header role="banner" className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              L&amp;D Project Updates Dashboard
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-300 leading-relaxed sm:text-base">
              Visualize what the team is working on, where projects are in the workflow, and how they align to
              your strategic L&amp;D goals.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {onCreateProject && (
              <button
                type="button"
                onClick={onCreateProject}
                aria-label="Create new project"
                className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition-all hover:from-cyan-500 hover:to-cyan-400 hover:shadow-cyan-500/40 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-900 active:scale-[0.98]"
              >
                <svg
                  className="h-5 w-5 transition-transform group-hover:rotate-90"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                <span>New Project</span>
              </button>
            )}
            <div 
              className="flex items-center gap-3 rounded-full bg-slate-900/70 px-4 py-2.5 shadow-lg shadow-slate-950/50 ring-1 ring-slate-700/60"
              role="status"
              aria-label="Prototype status: using dummy data"
            >
              <span 
                className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]" 
                aria-hidden="true"
              />
              <span className="text-xs font-medium uppercase tracking-wide text-slate-200 sm:text-sm">
                Prototype · Dummy Data
              </span>
            </div>
          </div>
        </header>
        <main id="main-content" role="main">
          {children}
        </main>
      </div>
    </div>
  );
};
