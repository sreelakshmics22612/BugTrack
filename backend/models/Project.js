import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Project name is required"],
      trim: true,
      maxlength: 100
    },

    description: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: ""
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    status: {
      type: String,
      enum: ["Active", "Completed", "Archived"],
      default: "Active"
    }
  },
  {
    timestamps: true
  }
);

projectSchema.index({ owner: 1 });

export default mongoose.model("Project", projectSchema);