
import express from "express";
import mongoose from "mongoose";

import {
  createBug,
  getBugs,
  getBug,
  updateBug,
  deleteBug
} from "../controllers/bugController.js";

import { protect } from "../middleware/auth.js";

const router = express.Router();

router.use(protect);

router.param("id", (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid bug ID"
    });
  }

  next();
});

router.route("/")
  .get(getBugs)
  .post(createBug);

router.route("/:id")
  .get(getBug)
  .put(updateBug)
  .delete(deleteBug);

export default router;
