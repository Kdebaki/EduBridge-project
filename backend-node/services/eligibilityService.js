
const numericFields = [
    'annual_family_income',
    'percentage',
    'current_year'
];

const booleanFields = [
    'is_disabled',
    'is_first_generation'
];

const supportedFields = [
    ...numericFields,
    ...booleanFields,
    'gender',
    'category',
    'state',
    'district',
    'education_level',
    'institution_name',
    'course'
];

// Normalize student values and rule values
const normalizeValue = (value, fieldName) => {
    if (value === null || value === undefined ||
        (typeof value === 'string' && !value.trim())) {
        return null;
    }

    if (numericFields.includes(fieldName)) {
        if (typeof value !== 'number' &&
            typeof value !== 'string') {
            return null;
        }

        const number = Number(value);

        return Number.isFinite(number) ? number : null;
    }

    if (booleanFields.includes(fieldName)) {
        if ([true, 1, '1', 'true'].includes(value)) {
            return 1;
        }

        if ([false, 0, '0', 'false'].includes(value)) {
            return 0;
        }

        return null;
    }

    return typeof value === 'string'
        ? value.trim().toLowerCase()
        : null;
};

// Evaluate a single eligibility rule
const evaluateRule = (student, rule) => {
    if (!supportedFields.includes(rule.field_name)) {
        return null;
    }

    const studentValue = normalizeValue(
        student[rule.field_name],
        rule.field_name
    );

    if (studentValue === null) {
        return null;
    }

    if (rule.operator === 'in') {
        if (!Array.isArray(rule.rule_value)) {
            return null;
        }

        const allowedValues = rule.rule_value.map(
            value => normalizeValue(value, rule.field_name)
        );

        if (!allowedValues.length ||
            allowedValues.includes(null)) {
            return null;
        }

        return allowedValues.includes(studentValue);
    }

    const ruleValue = normalizeValue(
        rule.rule_value,
        rule.field_name
    );

    if (ruleValue === null) {
        return null;
    }

    const comparisonOperators = [
        'greater_than',
        'less_than',
        'greater_than_equal',
        'less_than_equal'
    ];

    if (comparisonOperators.includes(rule.operator) &&
        !numericFields.includes(rule.field_name)) {
        return null;
    }

    switch (rule.operator) {
        case 'equals':
            return studentValue === ruleValue;

        case 'not_equals':
            return studentValue !== ruleValue;

        case 'greater_than':
            return studentValue > ruleValue;

        case 'less_than':
            return studentValue < ruleValue;

        case 'greater_than_equal':
            return studentValue >= ruleValue;

        case 'less_than_equal':
            return studentValue <= ruleValue;

        default:
            return null;
    }
};

// Evaluate all rules for a scholarship
const evaluateEligibility = (student, rules) => {
    let passedRules = 0;
    let failedRules = 0;
    let unknownRules = 0;
    let mandatoryFailed = false;
    let mandatoryUnknown = false;

    const details = [];

    for (const rule of rules) {
        const passed = evaluateRule(student, rule);

        const mandatory = ![0, false, '0'].includes(
            rule.is_mandatory
        );

        if (passed === true) {
            passedRules++;
        } else if (passed === false) {
            failedRules++;

            if (mandatory) {
                mandatoryFailed = true;
            }
        } else {
            unknownRules++;

            if (mandatory) {
                mandatoryUnknown = true;
            }
        }

        details.push({
            rule_id: rule.id,
            field_name: rule.field_name,
            operator: rule.operator,
            required_value: rule.rule_value,
            student_value: student[rule.field_name] ?? null,
            is_mandatory: mandatory,
            passed,
            status: passed === true
                ? 'Passed'
                : passed === false
                    ? 'Failed'
                    : 'Needs Verification',
            description: rule.description
        });
    }

    const totalRules = rules.length;

    const eligibilityScore = totalRules > 0
        ? Math.round((passedRules / totalRules) * 100)
        : 0;

    let status;

    if (totalRules === 0) {
        status = 'Needs Verification';
    } else if (mandatoryFailed) {
        status = 'Not Eligible';
    } else if (mandatoryUnknown) {
        status = 'Needs Verification';
    } else if (unknownRules > 0 || failedRules > 0) {
        status = 'Potentially Eligible';
    } else {
        status = 'Eligible';
    }

    return {
        eligibility_status: status,
        eligibility_score: eligibilityScore,
        total_rules: totalRules,
        passed_rules: passedRules,
        failed_rules: failedRules,
        unknown_rules: unknownRules,
        mandatory_failed: mandatoryFailed,
        mandatory_unknown: mandatoryUnknown,
        details
    };
};

module.exports = {
    evaluateRule,
    evaluateEligibility
};
