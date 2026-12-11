const db = require("../config/db");

const profileFields = [
    "date_of_birth",
    "gender",
    "category",
    "state",
    "district",
    "annual_family_income",
    "education_level",
    "institution_name",
    "course",
    "current_year",
    "percentage",
    "is_disabled",
    "is_first_generation"
];

// Get student profile
const getProfile = async (userId) => {
    const [rows] = await db.query(
        "SELECT * FROM student_profiles WHERE user_id = ?",
        [userId]
    );

    return rows[0] || null;
};

// Create student profile
const createProfile = async (userId, data) => {
    const fields = profileFields.filter(
        field => data[field] !== undefined
    );

    const columns = ["user_id", ...fields];
    const values = [userId, ...fields.map(field => data[field])];

    const placeholders = columns.map(() => "?").join(", ");

    await db.query(
        `INSERT INTO student_profiles
        (${columns.join(", ")})
        VALUES (${placeholders})`,
        values
    );

    return getProfile(userId);
};

// Update student profile
const updateProfile = async (userId, data) => {
    const fields = profileFields.filter(
        field => data[field] !== undefined
    );

    if (fields.length === 0) {
        return getProfile(userId);
    }

    const updates = fields.map(
        field => `${field} = ?`
    ).join(", ");

    const values = fields.map(field => data[field]);

    await db.query(
        `UPDATE student_profiles
         SET ${updates}
         WHERE user_id = ?`,
        [...values, userId]
    );

    return getProfile(userId);
};

module.exports = {
    getProfile,
    createProfile,
    updateProfile
};