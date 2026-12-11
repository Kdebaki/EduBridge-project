
const db = require('../config/db');

const getStudentProfile = async (userId) => {
    const [rows] = await db.query(
        'SELECT * FROM student_profiles WHERE user_id = ?',
        [userId]
    );

    return rows[0] || null;
};

const getActiveSchemes = async () => {
    const [rows] = await db.query(`
        SELECT * FROM schemes
        WHERE is_active = 1
        AND (
            application_deadline IS NULL
            OR application_deadline >= CURDATE()
        )
        AND (
            application_start_date IS NULL
            OR application_start_date <= CURDATE()
        )
    `);

    return rows;
};

const getSchemeRules = async (schemeId) => {
    const [rows] = await db.query(
        'SELECT * FROM eligibility_rules WHERE scheme_id = ?',
        [schemeId]
    );

    return rows;
};

const saveRecommendation = async (userId, schemeId, result) => {

    const statusMap = {
        'Eligible': 'eligible',
        'Not Eligible': 'not_eligible',
        'Potentially Eligible': 'needs_review',
        'Needs Verification': 'needs_review'
    };

    const status =
        statusMap[result.eligibility_status] || 'needs_review';

    const matched = result.details.filter(
        rule => rule.passed === true
    );

    const failed = result.details.filter(
        rule => rule.passed === false
    );

    const missing = result.details.filter(
        rule => rule.passed === null
    );

    const reason =
        `${result.passed_rules} of ${result.total_rules} rules matched`;

    await db.query(`
        INSERT INTO recommendations (
            user_id,
            scheme_id,
            eligibility_status,
            match_score,
            matched_rules,
            failed_rules,
            missing_information,
            readiness_status,
            recommendation_reason
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
            eligibility_status = VALUES(eligibility_status),
            match_score = VALUES(match_score),
            matched_rules = VALUES(matched_rules),
            failed_rules = VALUES(failed_rules),
            missing_information = VALUES(missing_information),
            readiness_status = VALUES(readiness_status),
            recommendation_reason = VALUES(recommendation_reason)
    `, [
        userId,
        schemeId,
        status,
        result.eligibility_score,
        JSON.stringify(matched),
        JSON.stringify(failed),
        JSON.stringify(missing),
        status === 'not_eligible'
            ? 'not_ready'
            : 'needs_review',
        reason
    ]);
};

module.exports = {
    getStudentProfile,
    getActiveSchemes,
    getSchemeRules,
    saveRecommendation
};
