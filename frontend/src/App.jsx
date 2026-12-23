import { useCallback, useEffect, useState } from "react";
import { createTask, deleteTask, getTasks, updateTask } from "./api.js";
import Header from "./components/Header.jsx";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [error, setError] = useState("");
  const [editingTask, setEditingTask] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setTasks(await getTasks());
      setLoadFailed(false);
    } catch (err) {
      setLoadFailed(true);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  function replaceTask(updated) {
    setTasks((current) => current.map((task) => (task.id === updated.id ? updated : task)));
  }

  // Errors from here are shown inside the form by TaskForm.
  async function handleSave(values) {
    if (editingTask) {
      replaceTask(await updateTask(editingTask.id, values));
      setEditingTask(null);
    } else {
      const created = await createTask(values);
      setTasks((current) => [created, ...current]);
    }
  }

  async function handleToggle(task) {
    setBusyId(task.id);
    setError("");
    try {
      replaceTask(await updateTask(task.id, { status: task.status === "Done" ? "Pending" : "Done" }));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(task) {
    if (!window.confirm(`Delete "${task.title}"? This cannot be undone.`)) return;
    setBusyId(task.id);
    setError("");
    try {
      await deleteTask(task.id);
      setTasks((current) => current.filter((item) => item.id !== task.id));
      if (editingTask?.id === task.id) setEditingTask(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  }

  const pendingCount = tasks.filter((task) => task.status === "Pending").length;

  return (
    <>
      <Header pendingCount={loading || loadFailed ? null : pendingCount} />

      <main className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[340px_1fr] lg:gap-10">
        <TaskForm
          key={editingTask?.id ?? "new"}
          task={editingTask}
          onSave={handleSave}
          onCancel={() => setEditingTask(null)}
        />

        <div className="min-w-0">
          {error && (
            <div
              role="alert"
              className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-red-900"
            >
              <p>{error}</p>
              <button
                type="button"
                onClick={loadFailed ? loadTasks : () => setError("")}
                className="rounded-md px-2 py-1 font-semibold underline underline-offset-4"
              >
                {loadFailed ? "Try again" : "Dismiss"}
              </button>
            </div>
          )}

          {loading && (
            <p role="status" className="flex items-center gap-3 py-10 text-muted">
              <span className="size-5 animate-spin rounded-full border-2 border-line border-t-pine" />
              Loading...
            </p>
          )}

          {!loading && !loadFailed && (
            <TaskList
              tasks={tasks}
              busyId={busyId}
              onToggle={handleToggle}
              onEdit={setEditingTask}
              onDelete={handleDelete}
            />
          )}
        </div>
      </main>
    </>
  );
}
