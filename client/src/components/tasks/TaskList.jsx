import TaskCard from "./TaskCard";

function TaskList({ tasks, onEdit, onDelete, emptyTitle = "No tasks found", emptyText = "Try changing your filters or create a new task." }) {
  if (!tasks.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-6 py-14 text-center">
        <h3 className="font-bold text-dark">{emptyTitle}</h3>
        <p className="mt-2 text-sm text-slate-500">{emptyText}</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default TaskList;
