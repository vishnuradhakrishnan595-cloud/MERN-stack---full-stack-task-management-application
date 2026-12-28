
import {
  LayoutDashboard,
  CheckSquare,
  Clock,
  CircleUserRound,
  Settings,
  Plus,
  Search,
  Bell,
  CheckCircle2,
} from "lucide-react";

const tasks = [
  {
    title: "Build React Dashboard",
    category: "Development",
    priority: "High",
    status: "In Progress",
  },
  {
    title: "Learn Express.js",
    category: "Learning",
    priority: "Medium",
    status: "Pending",
  },
  {
    title: "Design Login Page",
    category: "Design",
    priority: "Low",
    status: "Completed",
  },
];

function Dashboard() {
  return (
    <div className="min-h-screen bg-background md:flex">

      {/* Sidebar */}
      <aside className="w-full bg-dark p-6 text-white md:min-h-screen md:w-64">
        <h1 className="mb-10 text-2xl font-bold">
          Dev<span className="text-lavender">Task</span>
        </h1>

        <nav className="space-y-3">
          <a className="flex items-center gap-3 rounded-xl bg-primary p-3">
            <LayoutDashboard size={20} />
            Dashboard
          </a>

          <a className="flex items-center gap-3 rounded-xl p-3 text-gray-300 hover:bg-white/10">
            <CheckSquare size={20} />
            My Tasks
          </a>

          <a className="flex items-center gap-3 rounded-xl p-3 text-gray-300 hover:bg-white/10">
            <Clock size={20} />
            Upcoming
          </a>

          <a className="flex items-center gap-3 rounded-xl p-3 text-gray-300 hover:bg-white/10">
            <CircleUserRound size={20} />
            Profile
          </a>

          <a className="flex items-center gap-3 rounded-xl p-3 text-gray-300 hover:bg-white/10">
            <Settings size={20} />
            Settings
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10">

        {/* Header */}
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

        {/* Statistics */}
        <section className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {[
            { title: "Total Tasks", value: "24", icon: CheckSquare },
            { title: "Completed", value: "12", icon: CheckCircle2 },
            { title: "In Progress", value: "08", icon: Clock },
            { title: "Pending", value: "04", icon: LayoutDashboard },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-gray-500">{item.title}</p>
                  <Icon className="text-primary" size={22} />
                </div>

                <h3 className="text-3xl font-bold text-dark">
                  {item.value}
                </h3>
              </div>
            );
          })}

        </section>

        {/* Tasks */}
        <section className="rounded-2xl bg-white p-6 shadow-sm">

          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-dark">
                Recent Tasks
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Manage your latest activities.
              </p>
            </div>

            <button className="flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-white hover:bg-purple-700">
              <Plus size={18} />
              Add Task
            </button>
          </div>

          <div className="mb-5 flex items-center gap-3 rounded-xl border p-3">
            <Search size={20} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search tasks..."
              className="w-full outline-none"
            />
          </div>

          <div className="space-y-4">
            {tasks.map((task) => (
              <div
                key={task.title}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4"
              >
                <div>
                  <h4 className="font-semibold text-dark">
                    {task.title}
                  </h4>
                  <p className="mt-1 text-sm text-gray-500">
                    {task.category}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-purple-100 px-3 py-1 text-sm text-purple-700">
                    {task.priority}
                  </span>

                  <span className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
                    {task.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </section>
      </main>
    </div>
  );
}

export default Dashboard;
