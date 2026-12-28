import { CalendarDays, Pencil, Trash2 } from "lucide-react";
import { PRIORITY_COLORS, STATUS_COLORS } from "../../utils/constants";

function TaskCard({ task, onEdit, onDelete, compact = false }) {
  const formatDate = (date) => {
    if (!date) return "No due date";
    return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(`${date}T00:00:00`));
  };

  return (
    <article className="group rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_8px_30px_rgba(23,21,45,0.04)] transition hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-[0_12px_35px_rgba(23,21,45,0.08)]">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${STATUS_COLORS[task.status]}`}>{task.status}</span>
            <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${PRIORITY_COLORS[task.priority]}`}>{task.priority}</span>
          </div>
          <h3 className="truncate text-base font-bold text-dark">{task.title}</h3>
          {!compact && task.description && <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-slate-500">{task.description}</p>}
        </div>
        <div className="flex shrink-0 items-center gap-1">
          {onEdit && <button type="button" onClick={() => onEdit(task)} className="rounded-lg p-2 text-slate-400 hover:bg-primary/10 hover:text-primary" aria-label={`Edit ${task.title}`}><Pencil size={17} /></button>}
          {onDelete && <button type="button" onClick={() => onDelete(task)} className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600" aria-label={`Delete ${task.title}`}><Trash2 size={17} /></button>}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
        <span className="rounded-lg bg-slate-50 px-2.5 py-1.5 font-medium">{task.category}</span>
        <span className="flex items-center gap-1.5"><CalendarDays size={14} />{formatDate(task.dueDate)}</span>
      </div>
    </article>
  );
}

export default TaskCard;