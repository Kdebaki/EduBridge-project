
const eligibilityModel = require('../models/eligibilityModel');
const db = require('../config/db');

const allowedFields = [
    'gender',
    'category',
    'state',
    'district',
    'annual_family_income',
    'education_level',
    'institution_name',
    'course',
    'current_year',
    'percentage',
    'is_disabled',
    'is_first_generation'
];

const allowedOperators = [
    'equals',
    'not_equals',
    'greater_than',
    'less_than',
    'greater_than_equal',
    'less_than_equal',
    'in'
];

const numericFields = [
    'annual_family_income',
    'current_year',
    'percentage'
];

const booleanFields = [
    'is_disabled',
    'is_first_generation'
];

const numericOperators = [
    'greater_than',
    'less_than',
    'greater_than_equal',
    'less_than_equal'
];

// Validate eligibility rule
const validateRule = (data) => {
    if (!allowedFields.includes(data.field_name)) {
        return 'Invalid eligibility field';
    }

    if (!allowedOperators.includes(data.operator)) {
        return 'Invalid eligibility operator';
    }

    if (data.rule_value === undefined ||
        data.rule_value === null) {
        return 'Rule value is required';
    }

    if (data.operator === 'in' &&
        (!Array.isArray(data.rule_value) ||
         data.rule_value.length === 0)) {
        return 'IN operator requires a non-empty array';
    }

    if (numericOperators.includes(data.operator) &&
        !numericFields.includes(data.field_name)) {
        return 'Numeric operator requires a numeric field';
    }

    const values = data.operator === 'in'
        ? data.rule_value
        : [data.rule_value];

    for (const value of values) {
        if (numericFields.includes(data.field_name)) {
            if (typeof value !== 'number' ||
                !Number.isFinite(value) || value < 0) {
                return 'A valid non-negative number is required';
            }

            if (data.field_name === 'percentage' &&
                value > 100) {
                return 'Percentage cannot exceed 100';
            }

            if (data.field_name === 'current_year' &&
                (!Number.isInteger(value) || value < 1)) {
                return 'Current year must be a positive integer';
            }
        } else if (booleanFields.includes(data.field_name)) {
            if (![0, 1, true, false].includes(value)) {
                return 'Boolean rule requires true, false, 0 or 1';
            }
        } else if (typeof value !== 'string' ||
                   !value.trim()) {
            return 'A non-empty string is required';
        }
    }

    if (data.is_mandatory !== undefined &&
        ![0, 1, true, false].includes(data.is_mandatory)) {
        return 'is_mandatory must be 0 or 1';
    }

    if (data.description != null &&
        typeof data.description !== 'string') {
        return 'Description must be a string';
    }

    return null;
};

// Get all rules for a scholarship
const getRulesBySchemeId = async (req, res) => {
    try {
        const rules =
            await eligibilityModel.getRulesBySchemeId(
                req.params.schemeId
            );

        res.status(200).json({
            status: 'success',
            count: rules.length,
            rules
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            status: 'error',
            message: 'Failed to retrieve eligibility rules'
        });
    }
};

// Create eligibility rule
const createRule = async (req, res) => {
    try {
        const data = req.body;

        if (!Number.isInteger(data.scheme_id) ||
            data.scheme_id <= 0) {
            return res.status(400).json({
                status: 'error',
                message: 'Valid scheme_id is required'
            });
        }

        const validationError = validateRule(data);

        if (validationError) {
            return res.status(400).json({
                status: 'error',
                message: validationError
            });
        }

        const [schemes] = await db.query(
            'SELECT id FROM schemes WHERE id = ?',
            [data.scheme_id]
        );

        if (schemes.length === 0) {
            return res.status(404).json({
                status: 'error',
                message: 'Scholarship not found'
            });
        }

        const rule = await eligibilityModel.createRule(data);

        res.status(201).json({
            status: 'success',
            message: 'Eligibility rule created successfully',
            rule
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            status: 'error',
            message: 'Failed to create eligibility rule'
        });
    }
};

// Update eligibility rule
const updateRule = async (req, res) => {
    try {
        const existingRule =
            await eligibilityModel.getRuleById(req.params.id);

        if (!existingRule) {
            return res.status(404).json({
                status: 'error',
                message: 'Eligibility rule not found'
            });
        }

        const allowedUpdates = [
            'field_name',
            'operator',
            'rule_value',
            'is_mandatory',
            'description'
        ];

        const updates = {};

        for (const field of allowedUpdates) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        const updatedData = {
            ...existingRule,
            ...updates
        };

        const validationError = validateRule(updatedData);

        if (validationError) {
            return res.status(400).json({
                status: 'error',
                message: validationError
            });
        }

        const rule = await eligibilityModel.updateRule(
            req.params.id,
            updates
        );

        res.status(200).json({
            status: 'success',
            message: 'Eligibility rule updated successfully',
            rule
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            status: 'error',
            message: 'Failed to update eligibility rule'
        });
    }
};

// Delete eligibility rule
const deleteRule = async (req, res) => {
    try {
        const deleted = await eligibilityModel.deleteRule(
            req.params.id
        );

        if (!deleted) {
            return res.status(404).json({
                status: 'error',
                message: 'Eligibility rule not found'
            });
        }

        res.status(200).json({
            status: 'success',
            message: 'Eligibility rule deleted successfully'
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            status: 'error',
            message: 'Failed to delete eligibility rule'
        });
    }
};

module.exports = {
    getRulesBySchemeId,
    createRule,
    updateRule,
    deleteRule
};
