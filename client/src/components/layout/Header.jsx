import { Bell } from "lucide-react";

function Header() {
  return (
    <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h2 className="text-3xl font-bold text-dark">
          Dashboard
        </h2>

        <p className="mt-2 text-gray-500">
          Welcome back! Here's your task overview.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <button className="rounded-full bg-white p-3 shadow">
          <Bell size={20} />
        </button>

        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-lavender font-bold text-dark">
          V
        </div>
      </div>
    </header>
  );
}

export default Header;