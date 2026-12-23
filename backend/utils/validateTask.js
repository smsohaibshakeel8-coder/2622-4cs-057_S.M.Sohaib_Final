const PRIORITIES = ["Low", "Medium", "High"];
const STATUSES = ["Pending", "Done"];

function isValidDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  // The second check rejects impossible dates such as 2026-02-30.
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

// Returns { error } or { data }. With partial = true, only the fields sent are checked.
export function validateTask(body, { partial = false } = {}) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Request body must be a JSON object" };
  }

  const { title, description, priority, due_date, status } = body;
  const data = {};

  if (title !== undefined || !partial) {
    if (typeof title !== "string" || !title.trim()) return { error: "Title is required" };
    data.title = title.trim();
  }

  if (description !== undefined) {
    if (description !== null && typeof description !== "string") {
      return { error: "Description must be text" };
    }
    data.description = description?.trim() || null;
  }

  if (priority !== undefined) {
    if (!PRIORITIES.includes(priority)) {
      return { error: "Priority must be Low, Medium or High" };
    }
    data.priority = priority;
  }

  if (due_date !== undefined) {
    if (due_date === null || due_date === "") {
      data.due_date = null;
    } else if (!isValidDate(due_date)) {
      return { error: "Due date must be a valid date (YYYY-MM-DD)" };
    } else {
      data.due_date = due_date;
    }
  }

  if (status !== undefined) {
    if (!STATUSES.includes(status)) return { error: "Status must be Pending or Done" };
    data.status = status;
  }

  if (Object.keys(data).length === 0) return { error: "No valid fields to update" };

  return { data };
}
