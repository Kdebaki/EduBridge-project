
const express = require("express");

const controller = require(
    "../controllers/readinessController"
);

const authenticateToken = require(
    "../middleware/authMiddleware"
);

const router = express.Router();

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

router.get("/", controller.getAllReadiness);

router.get("/:schemeId", controller.getSchemeReadiness);

router.post("/:schemeId/check", controller.checkReadiness);

module.exports = router;
