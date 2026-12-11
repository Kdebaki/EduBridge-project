const express = require("express");

const scholarshipController =
    require("../controllers/scholarshipController");

const authenticateToken =
    require("../middleware/authMiddleware");

const router = express.Router();

// Admin authorization middleware
const adminOnly = (req, res, next) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({
            status: "error",
            message: "Admin access required"
        });
    }

    next();
};

// Validate scholarship ID
router.param("id", (req, res, next, id) => {
    if (!/^[1-9]\d*$/.test(id) || Number(id) > 2147483647) {
        return res.status(400).json({
            status: "error",
            message: "Invalid scholarship ID"
        });
    }

    next();
});

// Public scholarship routes
router.get(
    "/",
    scholarshipController.getAllScholarships
);

router.get(
    "/:id",
    scholarshipController.getScholarshipById
);

// Admin routes
router.post(
    "/",
    authenticateToken,
    adminOnly,
    scholarshipController.createScholarship
);

router.put(
    "/:id",
    authenticateToken,
    adminOnly,
    scholarshipController.updateScholarship
);

router.delete(
    "/:id",
    authenticateToken,
    adminOnly,
    scholarshipController.deleteScholarship
);

module.exports = router;