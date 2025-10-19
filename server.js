import express from "express";
import dotenv from "dotenv";
import cors from "cors";

// Import local configuration and routes
import connectDB from "./config/db.js";
import projectRoutes from "./routes/projectRoutes.js";

// Load environment variables from .env file
dotenv.config();

// Connect to the MongoDB database
connectDB();

const app = express();

// --- Middleware Configuration ---

// 1. CORS (Cross-Origin Resource Sharing)
// This allows the React frontend running on different domains
// to make requests to this Express backend.
const allowedOrigins = [
  process.env.FRONTEND_URL || "http://localhost:3000",
  "https://your-vercel-frontend-url.vercel.app", // Placeholder for your Vercel URL
];

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (like mobile apps or curl requests)
      if (!origin) return callback(null, true);
      if (allowedOrigins.indexOf(origin) === -1) {
        const msg =
          "The CORS policy for this site does not allow access from the specified Origin.";
        return callback(new Error(msg), false);
      }
      return callback(null, true);
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// 2. Body Parser
// Allows the server to accept JSON data in the request body
app.use(express.json());

// 3. URL Encoded Data
// Allows the server to accept form data (if needed)
app.use(express.urlencoded({ extended: false }));

// --- Routes ---

// Default API route: /api/projects
// All requests starting with /api/projects will be handled by projectRoutes
app.use("/api/projects", projectRoutes);

// Simple test route
app.get("/", (req, res) => {
  res.send("Portfolio API is running...");
});

// --- Server Start ---

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log(
    `Server running in ${
      process.env.NODE_ENV || "development"
    } mode on port ${PORT}`
  )
);
