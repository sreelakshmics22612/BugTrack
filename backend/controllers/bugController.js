
import mongoose from "mongoose";
import Bug from "../models/Bug.js";
import Project from "../models/Project.js";

// Find projects owned by the authenticated user
const getOwnedProjectIds = async (userId) => {
  const projects = await Project.find({
    owner: userId
  }).select("_id");

  return projects.map((project) => project._id);
};

// Create a bug
export const createBug = async (req, res, next) => {
  try {
    const {
      title,
      description,
      stepsToReproduce,
      expectedResult,
      actualResult,
      severity,
      priority,
      status,
      project
    } = req.body;

    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof description !== "string" ||
      !description.trim() ||
      !project
    ) {
      return res.status(400).json({
        success: false,
        message: "Title, description and project are required"
      });
    }

    if (!mongoose.isValidObjectId(project)) {
      return res.status(400).json({
        success: false,
        message: "Invalid project ID"
      });
    }

    const existingProject = await Project.findOne({
      _id: project,
      owner: req.user._id
    });

    if (!existingProject) {
      return res.status(404).json({
        success: false,
        message: "Project not found"
      });
    }

    const bug = await Bug.create({
      title,
      description,
      stepsToReproduce,
      expectedResult,
      actualResult,
      severity,
      priority,
      status,
      project,
      reportedBy: req.user._id
    });

    res.status(201).json({
      success: true,
      message: "Bug reported successfully",
      bug
    });
  } catch (error) {
    next(error);
  }
};

// Get all bugs with search and filters
export const getBugs = async (req, res, next) => {
  try {
    const {
      status,
      severity,
      priority,
      project,
      search
    } = req.query;

    const projectIds = await getOwnedProjectIds(req.user._id);

    const filter = {
      project: { $in: projectIds }
    };

    if (status) filter.status = status;
    if (severity) filter.severity = severity;
    if (priority) filter.priority = priority;

    if (project) {
      if (!mongoose.isValidObjectId(project)) {
        return res.status(400).json({
          success: false,
          message: "Invalid project ID"
        });
      }

      filter.project = {
        $in: projectIds.filter(
          (id) => id.toString() === project
        )
      };
    }

    if (typeof search === "string" && search.trim()) {
      const escaped = search.trim().replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.$or = [
        { title: { $regex: escaped, $options: "i" } },
        { description: { $regex: escaped, $options: "i" } }
      ];
    }

    const bugs = await Bug.find(filter)
      .populate("project", "name status")
      .populate("reportedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bugs.length,
      bugs
    });
  } catch (error) {
    next(error);
  }
};

// Get a single bug
export const getBug = async (req, res, next) => {
  try {
    const projectIds = await getOwnedProjectIds(req.user._id);

    const bug = await Bug.findOne({
      _id: req.params.id,
      project: { $in: projectIds }
    })
      .populate("project", "name status")
      .populate("reportedBy", "name email");

    if (!bug) {
      return res.status(404).json({
        success: false,
        message: "Bug not found"
      });
    }

    res.status(200).json({
      success: true,
      bug
    });
  } catch (error) {
    next(error);
  }
};

// Update a bug
export const updateBug = async (req, res, next) => {
  try {
    const projectIds = await getOwnedProjectIds(req.user._id);

    const allowedFields = [
      "title",
      "description",
      "stepsToReproduce",
      "expectedResult",
      "actualResult",
      "severity",
      "priority",
      "status"
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields to update"
      });
    }

    const bug = await Bug.findOneAndUpdate(
      {
        _id: req.params.id,
        project: { $in: projectIds }
      },
      { $set: updates },
      {
        new: true,
        runValidators: true
      }
    );

    if (!bug) {
      return res.status(404).json({
        success: false,
        message: "Bug not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Bug updated successfully",
      bug
    });
  } catch (error) {
    next(error);
  }
};

// Delete a bug
export const deleteBug = async (req, res, next) => {
  try {
    const projectIds = await getOwnedProjectIds(req.user._id);

    const bug = await Bug.findOneAndDelete({
      _id: req.params.id,
      project: { $in: projectIds }
    });

    if (!bug) {
      return res.status(404).json({
        success: false,
        message: "Bug not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Bug deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};
