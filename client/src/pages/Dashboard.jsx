import { useNavigate } from "react-router-dom";
import { CheckCircle2, CheckSquare, Clock3, ListChecks, Plus } from "lucide-react";
import { BarChart, Bar, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import Header from "../components/layout/Header";
import TaskCard from "../components/tasks/TaskCard";
import Button from "../components/common/Button";
import useTasks from "../hooks/useTasks";

function Dashboard() {
  const navigate = useNavigate();
  const { tasks, stats } = useTasks();
  const recentTasks = [...tasks].sort((a, b) => b.id - a.id).slice(0, 4);

  const statCards = [
    { title: "Total tasks", value: stats.total, icon: CheckSquare, color: "bg-violet-50 text-primary" },
    { title: "Completed", value: stats.completed, icon: CheckCircle2, color: "bg-emerald-50 text-emerald-600" },
    { title: "In progress", value: stats.inProgress, icon: Clock3, color: "bg-blue-50 text-blue-600" },
    { title: "Pending", value: stats.pending, icon: ListChecks, color: "bg-amber-50 text-amber-600" },
  ];

  const chartData = [
    { name: "Pending", tasks: stats.pending, fill: "#F59E0B" },
    { name: "In progress", tasks: stats.inProgress, fill: "#3B82F6" },
    { name: "Completed", tasks: stats.completed, fill: "#7657F6" },
  ];

  return (
    <>
      <Header title="Dashboard" subtitle="Welcome back. Here is an overview of your work." />

      <section className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.title} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_8px_30px_rgba(23,21,45,0.04)]">
              <div className="flex items-center justify-between">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}>
                  <Icon size={21} />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Overview</span>
              </div>
              <p className="mt-5 text-sm font-medium text-slate-500">{item.title}</p>
              <p className="mt-1 text-3xl font-black text-dark">{item.value}</p>
            </article>
          );
        })}
      </section>

      <section className="mb-7 grid gap-5 xl:grid-cols-[1.55fr_0.85fr]">
        <article className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_8px_30px_rgba(23,21,45,0.04)] sm:p-6">
          <div className="mb-6">
            <h2 className="font-bold text-dark">Task statistics</h2>
            <p className="mt-1 text-sm text-slate-500">Tasks by current status</p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                <CartesianGrid stroke="#EEF0F5" strokeDasharray="4 4" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 12 }} />
                <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: "#94A3B8", fontSize: 12 }} />
                <Tooltip cursor={{ fill: "#F8F7FC" }} contentStyle={{ borderRadius: 12, border: "1px solid #EEF0F5", boxShadow: "0 8px 30px rgba(23,21,45,.08)" }} />
                <Bar dataKey="tasks" radius={[8, 8, 0, 0]} maxBarSize={58} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="flex flex-col justify-between rounded-2xl bg-dark p-6 text-white shadow-xl shadow-dark/10">
          <div>
            <p className="text-sm font-medium text-slate-300">Overall completion</p>
            <p className="mt-3 text-5xl font-black">{stats.completion}%</p>
          </div>
          <div>
            <div className="mb-3 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-lavender transition-all" style={{ width: `${stats.completion}%` }} />
            </div>
            <p className="text-sm leading-6 text-slate-300">
              {stats.completed} of {stats.total} tasks are complete. Keep the momentum going.
            </p>
          </div>
        </article>
      </section>

      <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_8px_30px_rgba(23,21,45,0.04)] sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-dark">Recent tasks</h2>
            <p className="mt-1 text-sm text-slate-500">Your latest task activity</p>
          </div>
          <Button icon={Plus} onClick={() => navigate("/tasks")}>
            Add task
          </Button>
        </div>
        {recentTasks.length ? (
          <div className="grid gap-4 lg:grid-cols-2">
            {recentTasks.map((task) => (
              <TaskCard key={task.id} task={task} compact />
            ))}
          </div>
        ) : (
          <div className="rounded-xl bg-slate-50 py-10 text-center text-sm text-slate-500">
            No tasks yet.
          </div>
        )}
      </section>
    </>
  );
}

export default Dashboard;
