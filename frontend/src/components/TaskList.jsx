import { useState } from "react";
import TaskCard from "./TaskCard.jsx";

const FILTERS = ["All", "Pending", "Done"];

export default function TaskList({ tasks, busyId, onToggle, onEdit, onDelete }) {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const query = search.trim().toLowerCase();
  const visible = tasks.filter(
    (task) =>
      (filter === "All" || task.status === filter) &&
      `${task.title} ${task.description ?? ""}`.toLowerCase().includes(query)
  );

  return (
    <section aria-labelledby="list-heading">
      <h2 id="list-heading" className="mb-4 text-xl font-bold">
        Your tasks
      </h2>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search title or description"
          aria-label="Search tasks"
          className="field sm:flex-1"
        />
        <div
          role="group"
          aria-label="Filter by status"
          className="flex rounded-lg border border-line bg-white p-1"
        >
          {FILTERS.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
              className={`flex-1 rounded-md px-4 py-2 text-sm font-semibold ${
                filter === name ? "bg-pine text-white" : "text-muted hover:text-ink"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {visible.length > 0 ? (
        <ul className="space-y-3">
          {visible.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              busy={busyId === task.id}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </ul>
      ) : (
        <p className="rounded-xl border border-dashed border-line px-6 py-12 text-center text-muted">
          {tasks.length === 0
            ? "No tasks yet. Add your first one with the form."
            : "No tasks match your search or filter."}
        </p>
      )}
    </section>
  );
}
