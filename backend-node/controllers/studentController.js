const Student = require("../models/studentModel");

// Validate profile data
const validateProfile = (data) => {
    if (
        data.percentage != null &&
        (typeof data.percentage !== "number" ||
        data.percentage < 0 ||
        data.percentage > 100)
    ) {
        return "Percentage must be between 0 and 100";
    }

    if (
        data.annual_family_income != null &&
        (typeof data.annual_family_income !== "number" ||
        data.annual_family_income < 0 ||
        data.annual_family_income > 9999999999.99)
    ) {
        return "Invalid annual family income";
    }

    if (
        data.current_year != null &&
        (!Number.isInteger(data.current_year) ||
        data.current_year < 1)
    ) {
        return "Current year must be a positive integer";
    }

    for (const field of ["is_disabled", "is_first_generation"]) {
        if (
            data[field] !== undefined &&
            ![true, false, 0, 1, null].includes(data[field])
        ) {
            return `Invalid value for ${field}`;
        }
    }

    return null;
};

// Create profile
exports.createProfile = async (req, res) => {
    try {
        const userId = req.user.id;

        const error = validateProfile(req.body);

        if (error) {
            return res.status(400).json({
                status: "error",
                message: error
            });
        }

        const existing = await Student.getProfile(userId);

        if (existing) {
            return res.status(409).json({
                status: "error",
                message: "Student profile already exists"
            });
        }

        const profile = await Student.createProfile(
            userId,
            req.body
        );

        res.status(201).json({
            status: "success",
            message: "Student profile created successfully",
            profile
        });

    } catch (error) {
        console.error(error);

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                status: "error",
                message: "Student profile already exists"
            });
        }

        res.status(500).json({
            status: "error",
            message: "Failed to create profile"
        });
    }
};

// Get profile
exports.getProfile = async (req, res) => {
    try {
        const profile = await Student.getProfile(req.user.id);

        if (!profile) {
            return res.status(404).json({
                status: "error",
                message: "Student profile not found"
            });
        }

        res.json({
            status: "success",
            profile
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            status: "error",
            message: "Failed to retrieve profile"
        });
    }
};

// Update profile
exports.updateProfile = async (req, res) => {
    try {
        const userId = req.user.id;

        const error = validateProfile(req.body);

        if (error) {
            return res.status(400).json({
                status: "error",
                message: error
            });
        }

        const existing = await Student.getProfile(userId);

        if (!existing) {
            return res.status(404).json({
                status: "error",
                message: "Student profile not found"
            });
        }

        const profile = await Student.updateProfile(
            userId,
            req.body
        );

        res.json({
            status: "success",
            message: "Student profile updated successfully",
            profile
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            status: "error",
            message: "Failed to update profile"
        });
    }
};