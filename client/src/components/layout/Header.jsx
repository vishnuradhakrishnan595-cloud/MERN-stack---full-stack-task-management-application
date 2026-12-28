import { Bell, Search } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

function Header({ title, subtitle, showSearch = false }) {
  const { user } = useAuth();

  return (
    <header className="mb-7 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-black tracking-tight text-dark sm:text-3xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1.5 text-sm text-slate-500">{subtitle}</p>
        )}
      </div>
      <div className="flex items-center gap-3">
        {showSearch && (
          <button
            type="button"
            className="hidden h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 sm:flex"
            aria-label="Search"
          >
            <Search size={18} />
          </button>
        )}
        <button
          type="button"
          className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 hover:text-primary"
          aria-label="Notifications"
        >
          <Bell size={19} />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full border-2 border-white bg-rose-500" />
        </button>
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-lavender/40 text-sm font-bold text-dark">
          {user?.name?.charAt(0).toUpperCase() || "D"}
        </div>
      </div>
    </header>
  );
}

export default Header;