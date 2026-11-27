
import { Router } from "express";

import { fetchAllUsers } from "../services/user.service";
import {
  transformUsersByDepartment,
  transformUsersForDepartment
} from "../services/department.service";

const router = Router();

router.get("/:department", async (req, res) => {
  try {
    const users = await fetchAllUsers();
    const department = req.params.department;
    const summary = transformUsersForDepartment(users, department);

    if (!summary) {
      res.status(404).json({
        message: `Department "${department}" not found`
      });
      return;
    }

    res.json(summary);
  } catch (error) {
    console.error("Department transformation failed:", error);

    res.status(502).json({
      message: "Unable to retrieve department data"
    });
  }
});

router.get("/", async (_req, res) => {
  try {
    const users = await fetchAllUsers();

    const departments =
      transformUsersByDepartment(users);

    res.json(departments);
  } catch (error) {
    console.error("Department transformation failed:", error);

    res.status(502).json({
      message: "Unable to retrieve department data"
    });
  }
});

export default router;
