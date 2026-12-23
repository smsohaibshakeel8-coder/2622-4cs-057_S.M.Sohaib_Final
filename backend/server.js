import "dotenv/config";
import express from "express";
import cors from "cors";
import tasksRouter from "./routes/tasks.js";

const app = express();
const PORT = process.env.PORT || 5000;

// FRONTEND_URL can be *, one URL, or several separated by commas.
const origins = (process.env.FRONTEND_URL || "*")
  .split(",")
  .map((url) => url.trim().replace(/\/$/, ""));

app.use(cors({ origin: origins.includes("*") ? "*" : origins }));
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ message: "Student Task Tracker API is running" });
});

app.use("/api/tasks", tasksRouter);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Catches errors raised before a route runs, such as malformed JSON.
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }
  console.error(err);
  res.status(err.status || 500).json({
    message: err.status ? "Bad request" : "Internal server error",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
