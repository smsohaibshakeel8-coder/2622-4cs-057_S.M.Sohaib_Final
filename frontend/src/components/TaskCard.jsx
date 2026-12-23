const PRIORITY_STYLES = {
  High: "bg-red-100 text-red-900",
  Medium: "bg-amber-100 text-amber-900",
  Low: "bg-sky-100 text-sky-900",
};

// Adding the time keeps the date in the local time zone.
const formatDate = (value) =>
  new Date(`${value}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export default function TaskCard({ task, busy, onToggle, onEdit, onDelete }) {
  const done = task.status === "Done";
  const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD
  const overdue = !done && task.due_date && task.due_date < today;

  return (
    <li className={`rounded-xl border border-line p-4 sm:p-5 ${done ? "bg-transparent" : "bg-white"}`}>
      <h3
        className={`text-lg leading-snug font-semibold wrap-anywhere ${
          done ? "text-muted line-through" : ""
        }`}
      >
        {task.title}
      </h3>

      {task.description && (
        <p className="mt-1 whitespace-pre-line text-muted wrap-anywhere">{task.description}</p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
        <span className={`rounded-md px-2 py-1 font-semibold ${PRIORITY_STYLES[task.priority]}`}>
          {task.priority} priority
        </span>
        <span className="font-semibold">{task.status}</span>
        {task.due_date && (
          <span className={overdue ? "font-semibold text-red-700" : "text-muted"}>
            {overdue ? "Overdue, was due" : "Due"} {formatDate(task.due_date)}
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-sm font-semibold">
        <button
          type="button"
          disabled={busy}
          onClick={() => onToggle(task)}
          className={`rounded-lg px-4 py-2.5 disabled:opacity-60 ${
            done
              ? "border border-line bg-white hover:border-muted"
              : "bg-pine text-white hover:bg-pine-light"
          }`}
        >
          {done ? "Mark as pending" : "Mark as done"}
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => onEdit(task)}
          aria-label={`Edit ${task.title}`}
          className="rounded-lg border border-line bg-white px-4 py-2.5 hover:border-muted disabled:opacity-60"
        >
          Edit
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => onDelete(task)}
          aria-label={`Delete ${task.title}`}
          className="rounded-lg px-4 py-2.5 text-red-700 hover:bg-red-50 disabled:opacity-60"
        >
          Delete
        </button>
      </div>
    </li>
  );
}
