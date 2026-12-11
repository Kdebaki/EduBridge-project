const express = require("express");

const studentController = require("../controllers/studentController");

const authenticateToken = require("../middleware/authMiddleware");

const router = express.Router();

// Allow only students
const studentOnly = (req, res, next) => {
    if (req.user.role !== "student") {
        return res.status(403).json({
            status: "error",
            message: "Student access required"
        });
    }

    next();
};

router.use(authenticateToken);
router.use(studentOnly);

// Student profile routes
router.post("/profile", studentController.createProfile);

router.get("/profile", studentController.getProfile);

router.put("/profile", studentController.updateProfile);

module.exports = router;