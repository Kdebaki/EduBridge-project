
const {
    validateDocumentFields
} = require("./services/documentValidationService");

// Fictional OCR-extracted information
const extractedFields = {
    studentName: "Ananya Sharma",
    annualIncome: "120000"
};

const requiredFields = [
    "studentName",
    "annualIncome",
    "certificateNumber"
];

const result = validateDocumentFields(
    extractedFields,
    requiredFields
);

console.log("DOCUMENT FIELD VALIDATION");
console.log("=========================");
console.log(JSON.stringify(result, null, 2));
