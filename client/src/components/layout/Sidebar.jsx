import {
  LayoutDashboard,
  CheckSquare,
  Clock,
  CircleUserRound,
  Settings,
} from "lucide-react";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "My Tasks", icon: CheckSquare },
    { name: "Upcoming", icon: Clock },
    { name: "Profile", icon: CircleUserRound },
    { name: "Settings", icon: Settings },
  ];

  return (
    <aside className="w-full bg-dark p-6 text-white md:min-h-screen md:w-64">
      <h1 className="mb-10 text-2xl font-bold">
        Dev<span className="text-lavender">Task</span>
      </h1>

      <nav className="space-y-3">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <a
              key={item.name}
              href="#"
              className={`flex items-center gap-3 rounded-xl p-3 ${
                item.name === "Dashboard"
                  ? "bg-primary"
                  : "text-gray-300 hover:bg-white/10"
              }`}
            >
              <Icon size={20} />
              {item.name}
            </a>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;