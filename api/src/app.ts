
import express from "express";

import departmentRoutes from "./routes/department.routes";

const app = express();

app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({
    status: "ok"
  });
});

app.use("/api/departments", departmentRoutes);

export default app;
