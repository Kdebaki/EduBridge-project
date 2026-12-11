
const db = require("../config/db");

const model = require("../models/recommendationModel");

const {
    evaluateEligibility
} = require("../services/eligibilityService");

const normalize = (value) =>
    String(value || "").trim().toLowerCase();

const parseArray = (value) => {
    if (Array.isArray(value)) return value;

    if (typeof value === "string") {
        try {
            const parsed = JSON.parse(value);
            return Array.isArray(parsed) ? parsed : null;
        } catch {
            return null;
        }
    }

    return null;
};

// Calculate application readiness
const calculateReadiness = async (student, scheme, documents) => {

    const rules = await model.getSchemeRules(scheme.id);

    const eligibility = evaluateEligibility(student, rules);

    const requiredDocuments = parseArray(
        scheme.required_documents
    );

    const documentRequirementsKnown =
        requiredDocuments !== null &&
        requiredDocuments.every(
            d => typeof d === "string" && d.trim()
        );

    const required = documentRequirementsKnown
        ? [...new Set(requiredDocuments.map(normalize))]
        : [];

    const missingDocuments = [];
    const validDocuments = [];
    const invalidDocuments = [];
    const pendingDocuments = [];

    for (const requiredType of required) {

        const matches = documents.filter(
            doc => normalize(doc.document_type) === requiredType
        );

        if (!matches.length) {
            missingDocuments.push(requiredType);
            continue;
        }

        // Use the latest uploaded document
        const document = matches[0];

        if (document.validation_status === "valid") {
            validDocuments.push(requiredType);

        } else if (document.validation_status === "invalid") {
            invalidDocuments.push(requiredType);

        } else {
            pendingDocuments.push(requiredType);
        }
    }

    const missingInformation = eligibility.details
        .filter(rule => rule.passed === null)
        .map(rule => rule.field_name);

    const failedRules = eligibility.details
        .filter(rule => rule.passed === false);

    const eligibilityScore = eligibility.eligibility_score;

    const documentScore = !documentRequirementsKnown
        ? null
        : required.length === 0
            ? 100
            : Math.round(
                validDocuments.length / required.length * 100
            );

    const readinessScore = documentScore === null
        ? null
        : Math.round(
            eligibilityScore * 0.5 +
            documentScore * 0.5
        );

    let readinessStatus;

    if (
        eligibility.eligibility_status === "Not Eligible" ||
        missingDocuments.length > 0 ||
        invalidDocuments.length > 0
    ) {
        readinessStatus = "not_ready";

    } else if (
        eligibility.eligibility_status !== "Eligible" ||
        pendingDocuments.length > 0 ||
        !documentRequirementsKnown
    ) {
        readinessStatus = "needs_review";

    } else {
        readinessStatus = "ready";
    }

    return {
        scheme_id: scheme.id,
        scheme_name: scheme.scheme_name,
        official_url: scheme.official_url,

        eligibility_status: eligibility.eligibility_status,
        eligibility_score: eligibilityScore,

        document_score: documentScore,
        readiness_score: readinessScore,
        readiness_status: readinessStatus,

        document_requirements_known: documentRequirementsKnown,
        required_documents: required,
        valid_documents: validDocuments,
        missing_documents: missingDocuments,
        invalid_documents: invalidDocuments,
        pending_documents: pendingDocuments,

        missing_information: missingInformation,
        failed_rules: failedRules,

        eligibility_details: eligibility.details
    };
};

// Get application readiness
const handleReadiness = (save = false) =>
    async (req, res) => {
        try {
            const userId = req.user.id ?? req.user.user_id;

            if (!userId) {
                return res.status(401).json({
                    status: "error",
                    message: "Invalid user identity"
                });
            }

            const student = await model.getStudentProfile(userId);

            if (!student) {
                return res.status(404).json({
                    status: "error",
                    message: "Complete your student profile first"
                });
            }

            let schemes = await model.getActiveSchemes();

            if (req.params.schemeId !== undefined) {
                const schemeId = Number(req.params.schemeId);

                if (!Number.isInteger(schemeId) || schemeId <= 0) {
                    return res.status(400).json({
                        status: "error",
                        message: "Invalid scheme ID"
                    });
                }

                schemes = schemes.filter(
                    scheme => Number(scheme.id) === schemeId
                );

                if (!schemes.length) {
                    return res.status(404).json({
                        status: "error",
                        message: "Scholarship not available"
                    });
                }
            }

            const [documents] = await db.query(`
                SELECT id, document_type,
                       ocr_status, validation_status
                FROM documents
                WHERE user_id = ?
                ORDER BY uploaded_at DESC, id DESC
            `, [userId]);

            const results = [];

            for (const scheme of schemes) {

                const result = await calculateReadiness(
                    student,
                    scheme,
                    documents
                );

                if (save) {
                    const rules = await model.getSchemeRules(
                        scheme.id
                    );

                    const eligibility = evaluateEligibility(
                        student,
                        rules
                    );

                    await model.saveRecommendation(
                        userId,
                        scheme.id,
                        eligibility
                    );

                    await db.query(`
                        UPDATE recommendations
                        SET readiness_status = ?,
                            missing_documents = ?
                        WHERE user_id = ?
                        AND scheme_id = ?
                    `, [
                        result.readiness_status,
                        JSON.stringify(result.missing_documents),
                        userId,
                        scheme.id
                    ]);
                }

                results.push(result);
            }

            return res.json({
                status: "success",
                count: results.length,
                readiness: results
            });

        } catch (error) {
            console.error("Readiness error:", error);

            return res.status(500).json({
                status: "error",
                message: "Unable to calculate readiness"
            });
        }
    };

module.exports = {
    getAllReadiness: handleReadiness(),
    getSchemeReadiness: handleReadiness(),
    checkReadiness: handleReadiness(true)
};
