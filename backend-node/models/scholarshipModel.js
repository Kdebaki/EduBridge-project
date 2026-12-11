const db = require("../config/db");

const schemeFields = [
    "scheme_name",
    "description",
    "provider",
    "scheme_type",
    "state",
    "benefit_amount",
    "benefit_description",
    "application_start_date",
    "application_deadline",
    "official_url",
    "required_documents",
    "is_active"
];

// Get all active scholarships
const getAllScholarships = async () => {
    const [rows] = await db.query(
        `SELECT * FROM schemes
         WHERE is_active = 1
         ORDER BY created_at DESC`
    );

    return rows;
};

// Get scholarship by ID
const getScholarshipById = async (id) => {
    const [rows] = await db.query(
        "SELECT * FROM schemes WHERE id = ? AND is_active = 1",
        [id]
    );

    return rows[0] || null;
};

// Prepare database values
const prepareValue = (field, value) => {
    if (field === "required_documents" && value !== null) {
        return JSON.stringify(value);
    }

    return value;
};

// Create scholarship
const createScholarship = async (data) => {
    const fields = schemeFields.filter(
        field => data[field] !== undefined
    );

    const values = fields.map(
        field => prepareValue(field, data[field])
    );

    const placeholders = fields.map(() => "?").join(", ");

    const [result] = await db.query(
        `INSERT INTO schemes (${fields.join(", ")})
         VALUES (${placeholders})`,
        values
    );

    const [rows] = await db.query(
        "SELECT * FROM schemes WHERE id = ?",
        [result.insertId]
    );

    return rows[0];
};

// Update scholarship
const updateScholarship = async (id, data) => {
    const fields = schemeFields.filter(
        field => data[field] !== undefined
    );

    if (fields.length > 0) {
        const updates = fields.map(
            field => `${field} = ?`
        ).join(", ");

        const values = fields.map(
            field => prepareValue(field, data[field])
        );

        await db.query(
            `UPDATE schemes SET ${updates} WHERE id = ?`,
            [...values, id]
        );
    }

    const [rows] = await db.query(
        "SELECT * FROM schemes WHERE id = ?",
        [id]
    );

    return rows[0] || null;
};

// Soft delete scholarship
const deleteScholarship = async (id) => {
    const [result] = await db.query(
        "UPDATE schemes SET is_active = 0 WHERE id = ? AND is_active = 1",
        [id]
    );

    return result.affectedRows > 0;
};

module.exports = {
    getAllScholarships,
    getScholarshipById,
    createScholarship,
    updateScholarship,
    deleteScholarship
};