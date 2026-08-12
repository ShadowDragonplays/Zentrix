import {
  Bot,
  FolderKanban,
  LayoutDashboard,
  Settings,
  Sparkles,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const navigation = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "AI Agents",
    path: "/agents",
    icon: Bot,
  },
  {
    name: "Projects",
    path: "/projects",
    icon: FolderKanban,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  return (
    <aside className="h-screen w-64 shrink-0 border-r border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="flex h-full flex-col p-5">
        {/* Logo */}
        <div className="mb-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 ring-1 ring-cyan-400/20">
            <Sparkles
              size={20}
              className="text-cyan-400"
            />
          </div>

          <div>
            <h1 className="text-lg font-bold text-white">
              Project<span className="text-cyan-400">M</span>
            </h1>

            <p className="text-xs text-slate-500">
              AI Workspace
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `
                  flex
                  items-center
                  gap-3
                  rounded-xl
                  px-4
                  py-3
                  text-sm
                  font-medium
                  transition-all
                  duration-200

                  ${
                    isActive
                      ? "bg-cyan-500/10 text-cyan-400 ring-1 ring-cyan-400/10"
                      : "text-slate-400 hover:bg-white/5 hover:text-white"
                  }
                  `
                }
              >
                <Icon size={19} />

                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Card */}
        <div className="mt-auto">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="mb-3 flex items-center gap-2">
              <Sparkles
                size={16}
                className="text-cyan-400"
              />

              <span className="text-xs font-medium text-slate-300">
                ProjectM AI
              </span>
            </div>

            <p className="text-xs leading-relaxed text-slate-500">
              Your intelligent workspace for building AI-powered projects.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}