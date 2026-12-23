import { useEffect, useRef, useState } from "react";

const EMPTY = { title: "", description: "", priority: "Medium", due_date: "", status: "Pending" };

function validate(values) {
  const errors = {};
  if (!values.title.trim()) errors.title = "Enter a title for the task.";
  if (!["Low", "Medium", "High"].includes(values.priority)) errors.priority = "Choose a priority.";
  return errors;
}

export default function TaskForm({ task, onSave, onCancel }) {
  const [values, setValues] = useState(() =>
    task
      ? { ...EMPTY, ...task, description: task.description ?? "", due_date: task.due_date ?? "" }
      : EMPTY
  );
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const titleRef = useRef(null);
  const dateRef = useRef(null);

  // On a phone the form sits above the list, so bring it into view when editing starts.
  useEffect(() => {
    if (task) {
      titleRef.current.focus({ preventScroll: true });
      titleRef.current.scrollIntoView({ block: "center" });
    }
  }, [task]);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined, form: undefined }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const found = validate(values);
    // A half-typed date reads as empty, so ask the browser whether it is incomplete.
    if (dateRef.current.validity.badInput) found.due_date = "Enter a complete, valid date.";
    if (Object.keys(found).length > 0) {
      setErrors(found);
      if (found.title) titleRef.current.focus();
      return;
    }

    setSaving(true);
    setErrors({});
    try {
      await onSave({
        title: values.title.trim(),
        description: values.description.trim(),
        priority: values.priority,
        due_date: values.due_date || null,
        status: values.status,
      });
      if (!task) setValues(EMPTY);
    } catch (err) {
      setErrors({ form: err.message });
    } finally {
      setSaving(false);
    }
  }

  return (
    <section aria-labelledby="form-heading" className="lg:sticky lg:top-6 lg:self-start">
      <h2 id="form-heading" className="mb-4 text-xl font-bold">
        {task ? "Edit task" : "Add a task"}
      </h2>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="title" className="label">
            Title
          </label>
          <input
            ref={titleRef}
            id="title"
            name="title"
            value={values.title}
            onChange={handleChange}
            placeholder="Submit database assignment"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? "title-error" : undefined}
            className="field"
          />
          {errors.title && (
            <p id="title-error" className="mt-1.5 text-sm text-red-700">
              {errors.title}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="description" className="label">
            Description <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea
            id="description"
            name="description"
            rows="3"
            value={values.description}
            onChange={handleChange}
            className="field"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="priority" className="label">
              Priority
            </label>
            <select
              id="priority"
              name="priority"
              value={values.priority}
              onChange={handleChange}
              aria-invalid={Boolean(errors.priority)}
              className="field h-12"
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
            {errors.priority && <p className="mt-1.5 text-sm text-red-700">{errors.priority}</p>}
          </div>

          <div className="min-w-0">
            <label htmlFor="due_date" className="label">
              Due date
            </label>
            <input
              ref={dateRef}
              id="due_date"
              name="due_date"
              type="date"
              value={values.due_date}
              onChange={handleChange}
              aria-invalid={Boolean(errors.due_date)}
              className="field h-12"
            />
            {errors.due_date && <p className="mt-1.5 text-sm text-red-700">{errors.due_date}</p>}
          </div>
        </div>

        {task && (
          <div>
            <label htmlFor="status" className="label">
              Status
            </label>
            <select
              id="status"
              name="status"
              value={values.status}
              onChange={handleChange}
              className="field h-12"
            >
              <option>Pending</option>
              <option>Done</option>
            </select>
          </div>
        )}

        {errors.form && (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2.5 text-sm text-red-900">
            {errors.form}
          </p>
        )}

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={saving}
            className="flex-1 rounded-lg bg-pine px-4 py-3 font-semibold text-white hover:bg-pine-light disabled:opacity-60"
          >
            {saving ? "Saving..." : task ? "Save changes" : "Add task"}
          </button>
          {task && (
            <button
              type="button"
              onClick={onCancel}
              disabled={saving}
              className="rounded-lg border border-line bg-white px-4 py-3 font-semibold hover:border-muted"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
