
const express = require('express');
const router = express.Router();

const eligibilityController = require(
    '../controllers/eligibilityController'
);

const authenticateToken = require(
    '../middleware/authMiddleware'
);

// Administrator authorization
const adminOnly = (req, res, next) => {
    if (!req.user || req.user.role !== 'admin') {
        return res.status(403).json({
            status: 'error',
            message: 'Admin access required'
        });
    }

    next();
};

// Validate route ID
const validateId = (req, res, next) => {
    const id = req.params.id || req.params.schemeId;

    if (!/^[1-9]\d*$/.test(id) ||
        !Number.isSafeInteger(Number(id))) {
        return res.status(400).json({
            status: 'error',
            message: 'Invalid ID'
        });
    }

    next();
};

// Get eligibility rules for a scholarship
router.get(
    '/scheme/:schemeId',
    authenticateToken,
    adminOnly,
    validateId,
    eligibilityController.getRulesBySchemeId
);

// Create eligibility rule
router.post(
    '/',
    authenticateToken,
    adminOnly,
    eligibilityController.createRule
);

// Update eligibility rule
router.put(
    '/:id',
    authenticateToken,
    adminOnly,
    validateId,
    eligibilityController.updateRule
);

// Delete eligibility rule
router.delete(
    '/:id',
    authenticateToken,
    adminOnly,
    validateId,
    eligibilityController.deleteRule
);

module.exports = router;
