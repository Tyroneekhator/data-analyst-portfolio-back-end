import Project from "../models/Project.js";

// @desc    Get all projects
// @route   GET /api/projects
// @access  Public
const getProjects = async (req, res) => {
  try {
    // Find all projects and sort them by creation date (newest first)
    const projects = await Project.find({}).sort({ createdAt: -1 });
    res.status(200).json(projects);
  } catch (error) {
    console.error(error.message);
    res
      .status(500)
      .json({ message: "Server Error: Could not fetch projects." });
  }
};

// @desc    Get single project by ID
// @route   GET /api/projects/:id
// @access  Public
const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (project) {
      res.status(200).json(project);
    } else {
      res.status(404).json({ message: "Project not found." });
    }
  } catch (error) {
    // Handle invalid MongoDB ID format errors
    if (error.kind === "ObjectId") {
      return res.status(404).json({ message: "Invalid project ID format." });
    }
    console.error(error.message);
    res.status(500).json({ message: "Server Error: Could not fetch project." });
  }
};

// @desc    Create a new project
// @route   POST /api/projects
// @access  Public (Authentication should be added in a real-world app)
const createProject = async (req, res) => {
  const { title, techStack, imageUrl, githubUrl, dataSource, description } =
    req.body;

  // Validation check for all required fields
  if (
    !title ||
    !techStack ||
    !imageUrl ||
    !githubUrl ||
    !description ||
    techStack.length === 0
  ) {
    return res.status(400).json({
      message:
        "Please include all required fields: title, techStack (must not be empty), imageUrl, githubUrl, and description.",
    });
  }

  try {
    const project = new Project({
      title,
      techStack,
      imageUrl,
      githubUrl, // Ensure this matches the model casing
      dataSource,
      description,
    });

    const createdProject = await project.save();
    res.status(201).json(createdProject);
  } catch (error) {
    // Handle Mongoose validation errors
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((val) => val.message);
      return res.status(400).json({
        message: "Validation failed",
        errors: messages,
      });
    }
    console.error(error.message);
    res
      .status(500)
      .json({ message: "Server Error: Could not create project." });
  }
};

// @desc    Update a project
// @route   PUT /api/projects/:id
// @access  Public (Authentication should be added in a real-world app)
const updateProject = async (req, res) => {
  const { title, techStack, imageUrl, githubUrl, dataSource, description } =
    req.body;

  // Build the project fields object with updates
  const projectFields = {};
  if (title) projectFields.title = title;
  if (techStack) projectFields.techStack = techStack;
  if (imageUrl) projectFields.imageUrl = imageUrl;
  if (githubUrl) projectFields.githubUrl = githubUrl; // Ensure this matches the model casing
  if (description) projectFields.description = description;

  // Explicitly handle dataSource being sent as null or an empty string
  if (dataSource !== undefined) {
    projectFields.dataSource = dataSource;
  }

  try {
    let project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: "Project not found." });
    }

    project = await Project.findByIdAndUpdate(
      req.params.id,
      { $set: projectFields },
      { new: true, runValidators: true } // Return the updated document, run schema validators
    );

    res.status(200).json(project);
  } catch (error) {
    // Handle invalid MongoDB ID format errors
    if (error.kind === "ObjectId") {
      return res.status(404).json({ message: "Invalid project ID format." });
    }
    console.error(error.message);
    res
      .status(500)
      .json({ message: "Server Error: Could not update project." });
  }
};

// @desc    Delete a project
// @route   DELETE /api/projects/:id
// @access  Public (Authentication should be added in a real-world app)
const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: "Project not found." });
    }

    await Project.deleteOne({ _id: req.params.id }); // Use deleteOne to avoid deprecation warnings
    res.status(200).json({ message: "Project successfully removed." });
  } catch (error) {
    // Handle invalid MongoDB ID format errors
    if (error.kind === "ObjectId") {
      return res.status(404).json({ message: "Invalid project ID format." });
    }
    console.error(error.message);
    res
      .status(500)
      .json({ message: "Server Error: Could not delete project." });
  }
};

export {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
};
