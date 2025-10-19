import express from "express";
// Import the controller functions
import {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
} from "../controllers/projectController.js";

const router = express.Router();

// Define routes for /api/projects
router
  .route("/")
  /** * @route GET /api/projects
   * @desc Get all projects
   * @access Public
   */
  .get(getProjects)

  /** * @route POST /api/projects
   * @desc Create a new project
   * @access Private (Requires authentication in a production app)
   */
  .post(createProject);

// Define routes for /api/projects/:id
router
  .route("/:id")
  /** * @route GET /api/projects/:id
   * @desc Get single project by ID
   * @access Public
   */
  .get(getProjectById)

  /** * @route PUT /api/projects/:id
   * @desc Update project by ID
   * @access Private
   */
  .put(updateProject)

  /** * @route DELETE /api/projects/:id
   * @desc Delete project by ID
   * @access Private
   */
  .delete(deleteProject);

export default router;
