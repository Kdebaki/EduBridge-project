
const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Database
const db = require("./config/db");

// Routes
const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");
const scholarshipRoutes = require("./routes/scholarshipRoutes");
const eligibilityRoutes = require("./routes/eligibilityRoutes");
const recommendationRoutes = require("./routes/recommendationRoutes");
const readinessRoutes = require("./routes/readinessRoutes");

// Authentication
const authenticateToken = require("./middleware/authMiddleware");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/scholarships", scholarshipRoutes);
app.use("/api/eligibility", eligibilityRoutes);
app.use("/api/recommendations", recommendationRoutes);
app.use("/api/readiness", readinessRoutes);

// Protected route
app.get("/api/auth/profile", authenticateToken, (req, res) => {
    res.json({
        status: "success",
        message: "Access granted",
        user: req.user
    });
});

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to EduBridge Backend!",
        status: "Running successfully"
    });
});

// Database test
app.get("/api/db-test", async (req, res) => {
    try {
        await db.query("SELECT 1");

        res.json({
            status: "success",
            message: "MySQL connected successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            status: "error",
            message: "Database connection failed"
        });
    }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`EduBridge server running on port ${PORT}`);
});
