
import {
  CheckSquare,
  CheckCircle2,
  Clock,
  LayoutDashboard,
  Plus,
  Search,
} from "lucide-react";

import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import TaskCard from "../components/tasks/TaskCard";

const tasks = [
  {
    id: 1,
    title: "Build React Dashboard",
    category: "Development",
    priority: "High",
    status: "In Progress",
  },
  {
    id: 2,
    title: "Learn Express.js",
    category: "Learning",
    priority: "Medium",
    status: "Pending",
  },
  {
    id: 3,
    title: "Design Login Page",
    category: "Design",
    priority: "Low",
    status: "Completed",
  },
];

const stats = [
  { title: "Total Tasks", value: "24", icon: CheckSquare },
  { title: "Completed", value: "12", icon: CheckCircle2 },
  { title: "In Progress", value: "08", icon: Clock },
  { title: "Pending", value: "04", icon: LayoutDashboard },
];

function Dashboard() {
  return (
    <div className="min-h-screen bg-background md:flex">
      <Sidebar />

      <main className="flex-1 p-6 md:p-10">
        <Header />

        {/* Statistics */}
        <section className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >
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

        {/* Recent Tasks */}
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

            <button className="flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-white">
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
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
