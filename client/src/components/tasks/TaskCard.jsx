function TaskCard({ task }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4">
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
  );
}

export default TaskCard;