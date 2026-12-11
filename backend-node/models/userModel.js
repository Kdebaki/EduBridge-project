
const db = require("../config/db");

// Create a new student account
const createUser = async (fullName, email, passwordHash) => {
    const [result] = await db.execute(
        `INSERT INTO users
        (full_name, email, password_hash, role)
        VALUES (?, ?, ?, 'student')`,
        [fullName, email, passwordHash]
    );

    return result.insertId;
};

// Find user by email
const findUserByEmail = async (email) => {
    const [rows] = await db.execute(
        "SELECT * FROM users WHERE email = ?",
        [email]
    );

    return rows[0] || null;
};

// Find user by ID
const findUserById = async (id) => {
    const [rows] = await db.execute(
        `SELECT id, full_name, email, role, created_at
         FROM users WHERE id = ?`,
        [id]
    );

    return rows[0] || null;
};

module.exports = {
    createUser,
    findUserByEmail,
    findUserById
};
