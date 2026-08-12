import {
  ArrowLeft,
  Bot,
  Brain,
  FileText,
  MessageSquare,
  Settings,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";

import api from "../api/api";
import DashboardLayout from "../components/layout/DashboardLayout";

interface ProjectData {
  id: number;
  name: string;
  description: string | null;
  owner_id: number;
}

export default function Project() {
  const { projectId } = useParams<{
    projectId: string;
  }>();

  const [project, setProject] =
    useState<ProjectData | null>(null);

  const [isLoading, setIsLoading] = useState(true);

  const loadProject = async () => {
    try {
      setIsLoading(true);

      const response = await api.get<ProjectData>(
        `/projects/${projectId}`
      );

      setProject(response.data);
    } catch (error) {
      console.error(
        "Failed to load project:",
        error
      );

      toast.error("Failed to load project.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (projectId) {
      loadProject();
    }
  }, [projectId]);

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex min-h-[70vh] items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-slate-700 border-t-cyan-400" />
        </div>
      </DashboardLayout>
    );
  }

  if (!project) {
    return (
      <DashboardLayout>
        <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-400/10 text-red-400">
            <FileText size={24} />
          </div>

          <h1 className="text-xl font-semibold text-white">
            Project not found
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            This project doesn't exist or you don't have
            access to it.
          </p>

          <Link
            to="/dashboard"
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
          >
            <ArrowLeft size={16} />

            Back to Dashboard
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.4,
        }}
        className="mx-auto max-w-7xl"
      >
        {/* Back */}
        <Link
          to="/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-cyan-400"
        >
          <ArrowLeft size={16} />

          Back to Dashboard
        </Link>

        {/* Header */}
        <section className="mb-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-400 ring-1 ring-cyan-400/10">
                <Sparkles size={25} />
              </div>

              <div>
                <h1 className="text-3xl font-bold tracking-tight text-white">
                  {project.name}
                </h1>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
                  {project.description ||
                    "No description provided."}
                </p>
              </div>
            </div>

            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/[0.07] hover:text-white"
            >
              <Settings size={17} />

              Settings
            </button>
          </div>
        </section>

        {/* Workspace */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <WorkspaceCard
            icon={<Bot size={21} />}
            title="AI Agents"
            description="Create and manage intelligent agents."
          />

          <WorkspaceCard
            icon={<MessageSquare size={21} />}
            title="Conversations"
            description="Chat with your project's AI agents."
          />

          <WorkspaceCard
            icon={<FileText size={21} />}
            title="Knowledge"
            description="Upload documents for your AI."
          />

          <WorkspaceCard
            icon={<Brain size={21} />}
            title="Memory"
            description="Manage persistent AI memory."
          />
        </section>

        {/* Coming Soon Workspace */}
        <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl">
          <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-400 ring-1 ring-cyan-400/10">
              <Sparkles size={28} />
            </div>

            <h2 className="text-xl font-semibold text-white">
              Your AI workspace
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-6 text-slate-500">
              This project is ready. We'll build the agent
              system, conversations, knowledge base, and
              memory layer here.
            </p>
          </div>
        </section>
      </motion.div>
    </DashboardLayout>
  );
}

interface WorkspaceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function WorkspaceCard({
  icon,
  title,
  description,
}: WorkspaceCardProps) {
  return (
    <button
      type="button"
      className="
        group
        rounded-2xl
        border
        border-white/10
        bg-white/[0.03]
        p-5
        text-left
        backdrop-blur-xl
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-cyan-400/20
        hover:bg-white/[0.05]
      "
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400 ring-1 ring-cyan-400/10 transition group-hover:bg-cyan-400/15">
        {icon}
      </div>

      <h3 className="mt-5 font-semibold text-white">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-5 text-slate-500">
        {description}
      </p>
    </button>
  );
}