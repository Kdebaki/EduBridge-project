
const db = require('../config/db');

// Get all eligibility rules for a scholarship
const getRulesBySchemeId = async (schemeId) => {
    const [rows] = await db.query(
        `SELECT * FROM eligibility_rules
         WHERE scheme_id = ?
         ORDER BY id ASC`,
        [schemeId]
    );

    return rows;
};

// Get a single eligibility rule
const getRuleById = async (id) => {
    const [rows] = await db.query(
        'SELECT * FROM eligibility_rules WHERE id = ?',
        [id]
    );

    return rows[0] || null;
};

// Create a new eligibility rule
const createRule = async (data) => {
    const [result] = await db.query(
        `INSERT INTO eligibility_rules
        (scheme_id, field_name, operator, rule_value,
         is_mandatory, description)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [
            data.scheme_id,
            data.field_name,
            data.operator,
            JSON.stringify(data.rule_value),
            data.is_mandatory ?? 1,
            data.description ?? null
        ]
    );

    return getRuleById(result.insertId);
};

// Update an eligibility rule
const updateRule = async (id, data) => {
    const allowedFields = [
        'field_name',
        'operator',
        'rule_value',
        'is_mandatory',
        'description'
    ];

    const fields = [];
    const values = [];

    for (const field of allowedFields) {
        if (data[field] !== undefined) {
            fields.push(`${field} = ?`);

            values.push(
                field === 'rule_value'
                    ? JSON.stringify(data[field])
                    : data[field]
            );
        }
    }

    if (fields.length === 0) {
        return getRuleById(id);
    }

    values.push(id);

    await db.query(
        `UPDATE eligibility_rules
         SET ${fields.join(', ')}
         WHERE id = ?`,
        values
    );

    return getRuleById(id);
};

// Delete an eligibility rule
const deleteRule = async (id) => {
    const [result] = await db.query(
        'DELETE FROM eligibility_rules WHERE id = ?',
        [id]
    );

    return result.affectedRows > 0;
};

// Get rules belonging to active scholarships
const getAllActiveRules = async () => {
    const [rows] = await db.query(
        `SELECT er.*
         FROM eligibility_rules er
         INNER JOIN schemes s
         ON er.scheme_id = s.id
         WHERE s.is_active = 1
         ORDER BY er.scheme_id, er.id`
    );

    return rows;
};

module.exports = {
    getRulesBySchemeId,
    getRuleById,
    createRule,
    updateRule,
    deleteRule,
    getAllActiveRules
};
