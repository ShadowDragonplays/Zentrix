import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, FolderPlus, Loader2 } from "lucide-react";
import { toast } from "sonner";

import api from "../../api/api";

interface CreateProjectModalProps {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}

interface ProjectFormData {
  name: string;
  description: string;
}

export default function CreateProjectModal({
  open,
  onClose,
  onCreated,
}: CreateProjectModalProps) {
  const [formData, setFormData] = useState<ProjectFormData>({
    name: "",
    description: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!formData.name.trim()) {
      toast.error("Project name is required.");
      return;
    }

    try {
      setIsSubmitting(true);

      await api.post("/projects", {
        name: formData.name.trim(),
        description: formData.description.trim() || null,
      });

      toast.success("Project created successfully.");

      setFormData({
        name: "",
        description: "",
      });

      onCreated();
      onClose();
    } catch (error) {
      console.error("Failed to create project:", error);

      toast.error("Failed to create project.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (isSubmitting) {
      return;
    }

    setFormData({
      name: "",
      description: "",
    });

    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
          />

          {/* Modal */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
              y: 20,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.95,
              y: 20,
            }}
            transition={{
              duration: 0.2,
            }}
            className="
              relative
              w-full
              max-w-lg
              overflow-hidden
              rounded-2xl
              border
              border-white/10
              bg-slate-950/95
              shadow-2xl
              shadow-black/50
              backdrop-blur-2xl
            "
          >
            {/* Glow */}
            <div className="pointer-events-none absolute -right-24 -top-24 h-48 w-48 rounded-full bg-cyan-500/10 blur-[80px]" />

            {/* Header */}
            <div className="relative flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400 ring-1 ring-cyan-400/10">
                  <FolderPlus size={19} />
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-white">
                    Create Project
                  </h2>

                  <p className="text-xs text-slate-500">
                    Create a new AI workspace
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                disabled={isSubmitting}
                className="rounded-xl p-2 text-slate-500 transition hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                aria-label="Close modal"
              >
                <X size={19} />
              </button>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="relative space-y-5 p-6"
            >
              {/* Name */}
              <div>
                <label
                  htmlFor="project-name"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Project name
                </label>

                <input
                  id="project-name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Research Assistant"
                  maxLength={100}
                  disabled={isSubmitting}
                  autoFocus
                  className="
                    w-full
                    rounded-xl
                    border
                    border-white/10
                    bg-white/[0.03]
                    px-4
                    py-3
                    text-sm
                    text-white
                    outline-none
                    transition
                    placeholder:text-slate-600
                    focus:border-cyan-400/40
                    focus:bg-white/[0.05]
                    focus:ring-2
                    focus:ring-cyan-400/10
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                  "
                />

                <p className="mt-2 text-xs text-slate-600">
                  {formData.name.length}/100 characters
                </p>
              </div>

              {/* Description */}
              <div>
                <label
                  htmlFor="project-description"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Description
                  <span className="ml-2 text-xs font-normal text-slate-600">
                    Optional
                  </span>
                </label>

                <textarea
                  id="project-description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="What are you building?"
                  maxLength={500}
                  rows={4}
                  disabled={isSubmitting}
                  className="
                    w-full
                    resize-none
                    rounded-xl
                    border
                    border-white/10
                    bg-white/[0.03]
                    px-4
                    py-3
                    text-sm
                    text-white
                    outline-none
                    transition
                    placeholder:text-slate-600
                    focus:border-cyan-400/40
                    focus:bg-white/[0.05]
                    focus:ring-2
                    focus:ring-cyan-400/10
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                  "
                />

                <p className="mt-2 text-xs text-slate-600">
                  {formData.description.length}/500 characters
                </p>
              </div>

              {/* Actions */}
              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={handleClose}
                  disabled={isSubmitting}
                  className="
                    rounded-xl
                    border
                    border-white/10
                    bg-white/[0.03]
                    px-5
                    py-3
                    text-sm
                    font-medium
                    text-slate-300
                    transition
                    hover:bg-white/[0.07]
                    hover:text-white
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                  "
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="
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
                    transition
                    hover:bg-cyan-300
                    hover:shadow-cyan-400/20
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                  "
                >
                  {isSubmitting ? (
                    <>
                      <Loader2
                        size={17}
                        className="animate-spin"
                      />

                      Creating...
                    </>
                  ) : (
                    <>
                      <FolderPlus size={17} />

                      Create Project
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}