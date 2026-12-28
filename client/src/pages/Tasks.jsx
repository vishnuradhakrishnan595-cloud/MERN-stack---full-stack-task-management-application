import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import Header from "../components/layout/Header";
import Button from "../components/common/Button";
import Modal from "../components/common/Modal";
import TaskForm from "../components/tasks/TaskForm";
import TaskList from "../components/tasks/TaskList";
import useTasks from "../hooks/useTasks";
import { CATEGORIES, PRIORITIES, STATUSES } from "../utils/constants";

function Tasks() {
  const { tasks, addTask, updateTask, deleteTask } = useTasks();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("Newest");
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deleteTaskItem, setDeleteTaskItem] = useState(null);

  const filteredTasks = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const result = tasks.filter((task) =>
      (!normalized || task.title.toLowerCase().includes(normalized) || task.description.toLowerCase().includes(normalized)) &&
      (status === "All" || task.status === status) &&
      (priority === "All" || task.priority === priority) &&
      (category === "All" || task.category === category)
    );
    return [...result].sort((a, b) => {
      if (sort === "Title") return a.title.localeCompare(b.title);
      if (sort === "Due date") return new Date(a.dueDate) - new Date(b.dueDate);
      return b.id - a.id;
    });
  }, [tasks, query, status, priority, category, sort]);

  const openCreate = () => { setEditingTask(null); setFormOpen(true); };
  const openEdit = (task) => { setEditingTask(task); setFormOpen(true); };
  const handleSubmit = (task) => {
    if (editingTask) updateTask(editingTask.id, task);
    else addTask(task);
    setFormOpen(false); setEditingTask(null);
  };
  const confirmDelete = () => { deleteTask(deleteTaskItem.id); setDeleteTaskItem(null); };
  const controlClass = "h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-dark outline-none focus:border-primary";

  return (
    <>
      <Header title="My Tasks" subtitle={`${tasks.length} tasks in your workspace`} />
      <section className="mb-5 rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_8px_30px_rgba(23,21,45,0.04)]">
        <div className="grid gap-3 lg:grid-cols-[minmax(220px,1fr)_repeat(4,auto)]">
          <div className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 px-3 focus-within:border-primary"><Search size={17} className="shrink-0 text-slate-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tasks..." className="w-full text-sm outline-none placeholder:text-slate-400" /></div>
          <select value={status} onChange={(event) => setStatus(event.target.value)} className={controlClass} aria-label="Filter by status"><option>All</option>{STATUSES.map((item) => <option key={item}>{item}</option>)}</select>
          <select value={priority} onChange={(event) => setPriority(event.target.value)} className={controlClass} aria-label="Filter by priority"><option>All</option>{PRIORITIES.map((item) => <option key={item}>{item}</option>)}</select>
          <select value={category} onChange={(event) => setCategory(event.target.value)} className={controlClass} aria-label="Filter by category"><option>All</option>{CATEGORIES.map((item) => <option key={item}>{item}</option>)}</select>
          <select value={sort} onChange={(event) => setSort(event.target.value)} className={controlClass} aria-label="Sort tasks"><option>Newest</option><option>Title</option><option>Due date</option></select>
        </div>
      </section>
      <div className="mb-5 flex items-center justify-between"><p className="text-sm font-medium text-slate-500">Showing {filteredTasks.length} task{filteredTasks.length === 1 ? "" : "s"}</p><Button icon={Plus} onClick={openCreate}>New task</Button></div>
      <TaskList tasks={filteredTasks} onEdit={openEdit} onDelete={setDeleteTaskItem} />

      <Modal open={formOpen} onClose={() => setFormOpen(false)} title={editingTask ? "Edit task" : "Create a new task"} description={editingTask ? "Update task details and progress." : "Add a new item to your workspace."} size="max-w-2xl"><TaskForm task={editingTask} onSubmit={handleSubmit} onCancel={() => setFormOpen(false)} /></Modal>
      <Modal open={Boolean(deleteTaskItem)} onClose={() => setDeleteTaskItem(null)} title="Delete task" description="This action cannot be undone."><p className="text-sm leading-6 text-slate-600">Are you sure you want to delete <strong className="text-dark">{deleteTaskItem?.title}</strong>?</p><div className="mt-6 flex justify-end gap-3"><Button variant="secondary" onClick={() => setDeleteTaskItem(null)}>Cancel</Button><Button variant="danger" onClick={confirmDelete}>Delete task</Button></div></Modal>
    </>
  );
}

export default Tasks;
