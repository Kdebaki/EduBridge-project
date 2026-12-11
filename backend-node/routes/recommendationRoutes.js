
const express = require('express');
const controller = require('../controllers/recommendationController');
const authenticateToken = require('../middleware/authMiddleware');

const router = express.Router();

const studentOnly = (req, res, next) => {
    if (req.user.role !== 'student') {
        return res.status(403).json({
            status: 'error',
            message: 'Student access required'
        });
    }

    next();
};

router.use(authenticateToken);
router.use(studentOnly);

router.get('/', controller.getRecommendations);

router.post('/generate', controller.generateRecommendations);

router.get('/eligible', controller.getEligibleRecommendations);

router.get('/:schemeId', controller.getRecommendationDetails);

module.exports = router;
