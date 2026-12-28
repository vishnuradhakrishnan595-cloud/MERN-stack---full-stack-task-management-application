import { useEffect, useState } from "react";
import Button from "../common/Button";
import Input from "../common/Input";
import { CATEGORIES, PRIORITIES, STATUSES } from "../../utils/constants";

const emptyTask = {
  title: "",
  description: "",
  category: "Development",
  priority: "Medium",
  status: "Pending",
  dueDate: "",
};

function TaskForm({ task, onSubmit, onCancel }) {
  const [form, setForm] = useState(emptyTask);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(task ? { ...emptyTask, ...task } : emptyTask);
    setErrors({});
  }, [task]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const handleSubmit = (event) => {
    event.preventEvent?.();
    event.preventDefault();
    const nextErrors = {};
    if (!form.title.trim()) nextErrors.title = "Task title is required.";
    if (!form.description.trim()) nextErrors.description = "Description is required.";
    if (!form.dueDate) nextErrors.dueDate = "Due date is required.";
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }
    onSubmit({ ...form, title: form.title.trim(), description: form.description.trim() });
  };

  const selectClass = "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/10";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Input name="title" label="Task title" placeholder="e.g. Prepare product review" value={form.title} onChange={handleChange} error={errors.title} />
      <Input name="description" label="Description" textarea placeholder="Describe what needs to be done" value={form.description} onChange={handleChange} error={errors.description} />

      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          <span className="text-sm font-semibold text-dark">Category</span>
          <select name="category" value={form.category} onChange={handleChange} className={selectClass}>
            {CATEGORIES.map((category) => <option key={category}>{category}</option>)}
          </select>
        </label>
        <label>
          <span className="text-sm font-semibold text-dark">Priority</span>
          <select name="priority" value={form.priority} onChange={handleChange} className={selectClass}>
            {PRIORITIES.map((priority) => <option key={priority}>{priority}</option>)}
          </select>
        </label>
        <label>
          <span class="text-sm font-semibold text-dark">Status</span>
          <select name="status" value={form.status} onChange={handleChange} className={selectClass}>
            {STATUSES.map((status) => <option key={status}>{status}</option>)}
          </select>
        </label>
        <div>
          <Input name="dueDate" label="Due date" type="date" value={form.dueDate} onChange={handleChange} error={errors.dueDate} />
        </div>
      </div>

      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit">{task ? "Save changes" : "Create task"}</Button>
      </div>
    </form>
  );}

export default TaskForm;
