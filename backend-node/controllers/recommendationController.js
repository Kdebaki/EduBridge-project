

const model = require('../models/recommendationModel');
const { evaluateEligibility } = require('../services/eligibilityService');
const { rankScholarships, groupScholarships } = require('../services/rankingService');

const generateResults = async (userId, save = false) => {
    const student = await model.getStudentProfile(userId);

    if (!student) {
        return null;
    }

    const schemes = await model.getActiveSchemes();
    const results = [];

    for (const scheme of schemes) {
        const rules = await model.getSchemeRules(scheme.id);
        const result = evaluateEligibility(student, rules);

        if (save) {
            await model.saveRecommendation(
                userId,
                scheme.id,
                result
            );
        }

        results.push({
            ...scheme,
            ...result
        });
    }

    return rankScholarships(results);
};

const handleRecommendations = (save = false, eligibleOnly = false) =>
    async (req, res) => {
        try {
            const userId = req.user.id ?? req.user.user_id;

            if (!userId) {
                return res.status(401).json({
                    status: 'error',
                    message: 'Invalid user identity'
                });
            }

            const results = await generateResults(userId, save);

            if (!results) {
                return res.status(404).json({
                    status: 'error',
                    message: 'Complete your student profile first'
                });
            }

            const filtered = eligibleOnly
                ? results.filter(
                    s => s.eligibility_status === 'Eligible'
                )
                : results;

            return res.json({
                status: 'success',
                count: filtered.length,
                recommendations: filtered,
                summary: groupScholarships(filtered)
            });

        } catch (error) {
            console.error('Recommendation error:', error);

            return res.status(500).json({
                status: 'error',
                message: 'Unable to process recommendations'
            });
        }
    };

const getRecommendations = handleRecommendations();

const generateRecommendations = handleRecommendations(true);

const getEligibleRecommendations = handleRecommendations(false, true);

const getRecommendationDetails = async (req, res) => {
    try {
        const userId = req.user.id ?? req.user.user_id;
        const schemeId = Number(req.params.schemeId);

        if (!userId) {
            return res.status(401).json({
                status: 'error',
                message: 'Invalid user identity'
            });
        }

        if (!Number.isInteger(schemeId) || schemeId <= 0) {
            return res.status(400).json({
                status: 'error',
                message: 'Invalid scheme ID'
            });
        }

        const results = await generateResults(userId);

        if (!results) {
            return res.status(404).json({
                status: 'error',
                message: 'Student profile not found'
            });
        }

        const recommendation = results.find(
            item => Number(item.id) === schemeId
        );

        if (!recommendation) {
            return res.status(404).json({
                status: 'error',
                message: 'Scholarship not found or unavailable'
            });
        }

        return res.json({
            status: 'success',
            recommendation
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            status: 'error',
            message: 'Unable to fetch recommendation'
        });
    }
};

module.exports = {
    getRecommendations,
    generateRecommendations,
    getEligibleRecommendations,
    getRecommendationDetails
};
