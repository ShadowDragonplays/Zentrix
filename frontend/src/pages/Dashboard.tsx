import {
  ArrowUpRight,
  Bot,
  FolderKanban,
  MessageSquare,
  Plus,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import api from "../api/api";
import CreateProjectModal from "../components/projects/CreateProjectModal";
import DashboardLayout from "../components/layout/DashboardLayout";
import { useAuth } from "../context/AuthContext";

interface Project {
  id: number;
  name: string;
  description: string | null;
  owner_id: number;
}

export default function Dashboard() {
  const { user } = useAuth();

  const [projects, setProjects] = useState<Project[]>([]);
  const [isProjectModalOpen, setIsProjectModalOpen] =
    useState(false);

  const firstName =
    user?.email?.split("@")[0] || "there";

  const loadProjects = async () => {
    try {
      const response =
        await api.get<Project[]>("/projects");

      setProjects(response.data);
    } catch (error) {
      console.error(
        "Failed to load projects:",
        error
      );

      toast.error("Failed to load projects.");
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const stats = [
    {
      title: "Projects",
      value: String(projects.length),
      description:
        projects.length === 0
          ? "Create your first project"
          : `${projects.length} project${
              projects.length === 1 ? "" : "s"
            } in your workspace`,
      icon: FolderKanban,
    },
    {
      title: "AI Agents",
      value: "0",
      description: "No agents created yet",
      icon: Bot,
    },
    {
      title: "Conversations",
      value: "0",
      description: "Start your first conversation",
      icon: MessageSquare,
    },
    {
      title: "API Usage",
      value: "0%",
      description: "Usage this month",
      icon: Sparkles,
    },
  ];

  return (
    <DashboardLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="mx-auto max-w-7xl"
      >
        {/* Background Glow */}
        <div className="pointer-events-none fixed right-0 top-20 -z-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

        {/* Hero */}
        <section className="mb-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />

                <span className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-400">
                  System Online
                </span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Good to see you{" "}
                <span className="text-cyan-400">
                  {firstName}
                </span>
                .
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
                Your AI workspace is ready. Build projects,
                create intelligent agents, and turn ideas into
                working systems.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                setIsProjectModalOpen(true)
              }
              className="
                group
                inline-flex
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-cyan-400
                px-5
                py-3
                text-sm
                font-semibold
                text-slate-950
                shadow-lg
                shadow-cyan-500/10
                transition-all
                duration-300
                hover:-translate-y-0.5
                hover:bg-cyan-300
                hover:shadow-cyan-400/20
              "
            >
              <Plus
                size={18}
                className="transition-transform duration-300 group-hover:rotate-90"
              />

              New Project
            </button>
          </div>
        </section>

        {/* Stats */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.title}
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.08,
                }}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/[0.03]
                  p-5
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-cyan-400/20
                  hover:bg-white/[0.05]
                "
              >
                <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-cyan-400/5 blur-2xl transition group-hover:bg-cyan-400/10" />

                <div className="relative">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400 ring-1 ring-cyan-400/10">
                      <Icon size={19} />
                    </div>

                    <ArrowUpRight
                      size={17}
                      className="text-slate-700 transition group-hover:text-cyan-400"
                    />
                  </div>

                  <p className="text-sm text-slate-500">
                    {stat.title}
                  </p>

                  <p className="mt-1 text-3xl font-bold text-white">
                    {stat.value}
                  </p>

                  <p className="mt-2 text-xs text-slate-500">
                    {stat.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </section>

        {/* Main Grid */}
        <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_360px]">
          {/* Recent Projects */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Recent Projects
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Your latest AI workspaces.
                </p>
              </div>

              <button
                type="button"
                className="text-sm font-medium text-cyan-400 transition hover:text-cyan-300"
              >
                View all
              </button>
            </div>

            {projects.length === 0 ? (
              <div className="flex min-h-[280px] flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-black/10 px-6 text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-400 ring-1 ring-cyan-400/10">
                  <FolderKanban size={24} />
                </div>

                <h3 className="text-base font-semibold text-white">
                  No projects yet
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                  Create your first ProjectM workspace and
                  start building something intelligent.
                </p>

                <button
                  type="button"
                  onClick={() =>
                    setIsProjectModalOpen(true)
                  }
                  className="
                    mt-5
                    inline-flex
                    items-center
                    gap-2
                    rounded-xl
                    border
                    border-white/10
                    bg-white/5
                    px-4
                    py-2.5
                    text-sm
                    font-medium
                    text-slate-200
                    transition
                    hover:border-cyan-400/20
                    hover:bg-cyan-400/10
                    hover:text-cyan-400
                  "
                >
                  <Plus size={16} />

                  Create Project
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {projects.map((project) => (
                  <Link
                    key={project.id}
                    to={`/projects/${project.id}`}
                    className="
                      group
                      flex
                      items-center
                      justify-between
                      rounded-xl
                      border
                      border-white/10
                      bg-black/10
                      p-4
                      transition
                      hover:border-cyan-400/20
                      hover:bg-white/[0.04]
                    "
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                        <FolderKanban size={20} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate font-medium text-white">
                          {project.name}
                        </h3>

                        <p className="mt-1 truncate text-sm text-slate-500">
                          {project.description ||
                            "No description provided"}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-slate-600 transition group-hover:text-cyan-400"
                    />
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Quick Start */}
          <div className="rounded-2xl border border-cyan-400/10 bg-gradient-to-br from-cyan-500/[0.08] to-violet-500/[0.04] p-6 backdrop-blur-xl">
            <div className="flex h-full flex-col">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400 ring-1 ring-cyan-400/10">
                <Sparkles size={21} />
              </div>

              <h2 className="mt-6 text-xl font-semibold text-white">
                Build with AI
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Create intelligent agents, connect tools,
                build workflows, and eventually give your
                projects long-term memory.
              </p>

              <div className="mt-auto pt-8">
                <button
                  type="button"
                  className="
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-white/5
                    px-4
                    py-3
                    text-sm
                    font-medium
                    text-white
                    ring-1
                    ring-white/10
                    transition
                    hover:bg-white/10
                  "
                >
                  Explore AI Agents

                  <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </section>
      </motion.div>

      {/* Create Project Modal */}
      <CreateProjectModal
        open={isProjectModalOpen}
        onClose={() =>
          setIsProjectModalOpen(false)
        }
        onCreated={loadProjects}
      />
    </DashboardLayout>
  );
}