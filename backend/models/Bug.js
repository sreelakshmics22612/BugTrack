import mongoose from "mongoose";

const bugSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Bug title is required"],
      trim: true,
      maxlength: 150
    },

    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      maxlength: 3000
    },

    stepsToReproduce: {
      type: String,
      trim: true,
      maxlength: 3000,
      default: ""
    },

    expectedResult: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: ""
    },

    actualResult: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: ""
    },

    severity: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      default: "Medium"
    },

    priority: {
      type: String,
      enum: ["Low", "Medium", "High", "Urgent"],
      default: "Medium"
    },

    status: {
      type: String,
      enum: [
        "Open",
        "In Progress",
        "Resolved",
        "Closed",
        "Reopened"
      ],
      default: "Open"
    },

    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true
    },

    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  {
    timestamps: true
  }
);

bugSchema.index({ project: 1, status: 1 });
bugSchema.index({ reportedBy: 1 });

export default mongoose.model("Bug", bugSchema);