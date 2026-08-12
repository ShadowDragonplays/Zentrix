import {
  Bell,
  ChevronDown,
  LogOut,
  Menu,
  User,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

interface NavbarProps {
  onMenuClick?: () => void;
}

export default function Navbar({
  onMenuClick,
}: NavbarProps) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const email = user?.email ?? "Account";

  const initial = user?.email
    ? user.email.charAt(0).toUpperCase()
    : "U";

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-white/10 bg-slate-950/70 px-4 backdrop-blur-xl sm:px-6">
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-xl p-2 text-slate-400 transition hover:bg-white/5 hover:text-white lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={21} />
        </button>

        <div>
          <p className="hidden text-xs text-slate-500 sm:block">
            Workspace
          </p>

          <h2 className="text-sm font-semibold text-white sm:text-base">
            Dashboard
          </h2>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Notifications */}
        <button
          type="button"
          className="relative rounded-xl p-2.5 text-slate-400 transition hover:bg-white/5 hover:text-white"
          aria-label="Notifications"
        >
          <Bell size={19} />

          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-cyan-400" />
        </button>

        <div className="hidden h-7 w-px bg-white/10 sm:block" />

        {/* Profile */}
        <div className="relative">
          <button
            type="button"
            onClick={() =>
              setIsProfileOpen((previous) => !previous)
            }
            className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-white/5"
            aria-label="Open profile menu"
          >
            {/* Avatar */}
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400/80 to-violet-500/80 text-sm font-bold text-white ring-1 ring-white/10">
              {initial}
            </div>

            {/* User info */}
            <div className="hidden max-w-[180px] text-left sm:block">
              <p className="truncate text-sm font-medium text-white">
                {email}
              </p>

              <p className="text-xs text-slate-500">
                ProjectM User
              </p>
            </div>

            <ChevronDown
              size={16}
              className={`hidden text-slate-500 transition-transform sm:block ${
                isProfileOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Dropdown */}
          {isProfileOpen && (
            <div className="absolute right-0 top-12 w-60 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/95 p-2 shadow-2xl shadow-black/40 backdrop-blur-xl">
              <div className="border-b border-white/10 px-3 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400/80 to-violet-500/80 font-bold text-white">
                    {initial}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-white">
                      {email}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Signed in
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-red-400 transition hover:bg-red-500/10"
              >
                <LogOut size={17} />

                <span>Log out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}