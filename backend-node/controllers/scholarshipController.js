const Scholarship = require("../models/scholarshipModel");

// Validate scholarship data
const validateScholarship = (data, creating = false) => {
    if (!data || typeof data !== "object" || Array.isArray(data)) {
        return "Invalid request body";
    }

    if (creating || data.scheme_name !== undefined) {
        if (
            typeof data.scheme_name !== "string" ||
            !data.scheme_name.trim() ||
            data.scheme_name.length > 255
        ) {
            return "Valid scheme name is required";
        }
    }

    if (creating || data.scheme_type !== undefined) {
        if (!["central", "state", "private"].includes(data.scheme_type)) {
            return "Scheme type must be central, state or private";
        }
    }

    if (
        data.benefit_amount != null &&
        (
            typeof data.benefit_amount !== "number" ||
            data.benefit_amount < 0 ||
            data.benefit_amount > 9999999999.99
        )
    ) {
        return "Invalid benefit amount";
    }

    if (
        data.required_documents != null &&
        (
            !Array.isArray(data.required_documents) ||
            !data.required_documents.every(
                item => typeof item === "string"
            )
        )
    ) {
        return "Required documents must be an array of strings";
    }

    if (
        data.is_active !== undefined &&
        ![0, 1, true, false].includes(data.is_active)
    ) {
        return "Invalid active status";
    }

    return null;
};

// Get all scholarships
exports.getAllScholarships = async (req, res) => {
    try {
        const scholarships =
            await Scholarship.getAllScholarships();

        res.json({
            status: "success",
            count: scholarships.length,
            scholarships
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            status: "error",
            message: "Failed to retrieve scholarships"
        });
    }
};

// Get scholarship by ID
exports.getScholarshipById = async (req, res) => {
    try {
        const scholarship =
            await Scholarship.getScholarshipById(req.params.id);

        if (!scholarship) {
            return res.status(404).json({
                status: "error",
                message: "Scholarship not found"
            });
        }

        res.json({
            status: "success",
            scholarship
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            status: "error",
            message: "Failed to retrieve scholarship"
        });
    }
};

// Create scholarship
exports.createScholarship = async (req, res) => {
    try {
        const error = validateScholarship(req.body, true);

        if (error) {
            return res.status(400).json({
                status: "error",
                message: error
            });
        }

        const scholarship =
            await Scholarship.createScholarship(req.body);

        res.status(201).json({
            status: "success",
            message: "Scholarship created successfully",
            scholarship
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            status: "error",
            message: "Failed to create scholarship"
        });
    }
};

// Update scholarship
exports.updateScholarship = async (req, res) => {
    try {
        const error = validateScholarship(req.body);

        if (error) {
            return res.status(400).json({
                status: "error",
                message: error
            });
        }

        const scholarship =
            await Scholarship.updateScholarship(
                req.params.id,
                req.body
            );

        if (!scholarship) {
            return res.status(404).json({
                status: "error",
                message: "Scholarship not found"
            });
        }

        res.json({
            status: "success",
            message: "Scholarship updated successfully",
            scholarship
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            status: "error",
            message: "Failed to update scholarship"
        });
    }
};

// Delete scholarship
exports.deleteScholarship = async (req, res) => {
    try {
        const deleted =
            await Scholarship.deleteScholarship(req.params.id);

        if (!deleted) {
            return res.status(404).json({
                status: "error",
                message: "Active scholarship not found"
            });
        }

        res.json({
            status: "success",
            message: "Scholarship deactivated successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            status: "error",
            message: "Failed to deactivate scholarship"
        });
    }
};