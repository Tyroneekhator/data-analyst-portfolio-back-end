import mongoose from "mongoose";

const projectSchema = mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    techStack: {
      type: [String], // Array of strings for multiple technologies
      required: true,
    },
    imageUrl: {
      type: String,
      required: true,
    },
    githubUrl: {
      // Uses 'githubUrl' as requested
      type: String,
      required: true,
    },
    dataSource: {
      type: String,
      required: false, // Set to non-mandatory
    },
    description: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt timestamps
  }
);

const Project = mongoose.model("Project", projectSchema);

export default Project;
