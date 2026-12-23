import { Router } from "express";
import supabase from "../config/supabase.js";
import { validateTask } from "../utils/validateTask.js";

const router = Router();

function serverError(res, error) {
  console.error(error);
  res.status(500).json({ message: "Internal server error" });
}

// An id that is not a positive whole number cannot match any task.
router.param("id", (req, res, next, id) => {
  if (!/^\d{1,18}$/.test(id)) return res.status(404).json({ message: "Task not found" });
  next();
});

// GET /api/tasks
router.get("/", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    res.status(200).json(data);
  } catch (error) {
    serverError(res, error);
  }
});

// GET /api/tasks/:id
router.get("/:id", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .eq("id", req.params.id)
      .maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ message: "Task not found" });
    res.status(200).json(data);
  } catch (error) {
    serverError(res, error);
  }
});

// POST /api/tasks
router.post("/", async (req, res) => {
  try {
    const { data: task, error: validationError } = validateTask(req.body);
    if (validationError) return res.status(400).json({ message: validationError });

    const { data, error } = await supabase.from("tasks").insert(task).select().single();
    if (error) throw error;
    res.status(201).json(data);
  } catch (error) {
    serverError(res, error);
  }
});

// PUT and PATCH /api/tasks/:id (both accept only the fields that change)
async function updateTask(req, res) {
  try {
    const { data: changes, error: validationError } = validateTask(req.body, { partial: true });
    if (validationError) return res.status(400).json({ message: validationError });

    const { data, error } = await supabase
      .from("tasks")
      .update(changes)
      .eq("id", req.params.id)
      .select()
      .maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ message: "Task not found" });
    res.status(200).json(data);
  } catch (error) {
    serverError(res, error);
  }
}
router.put("/:id", updateTask);
router.patch("/:id", updateTask);

// DELETE /api/tasks/:id
router.delete("/:id", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("tasks")
      .delete()
      .eq("id", req.params.id)
      .select()
      .maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ message: "Task not found" });
    res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    serverError(res, error);
  }
});

export default router;
