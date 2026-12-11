
const {
    checkDocumentReadiness
} = require("./services/documentReadinessService");

// Fictional student document information
const uploadedDocuments = [
    {
        type: "income_certificate",
        extracted: true,
        reviewed: true
    },
    {
        type: "marks_card",
        extracted: true,
        reviewed: false
    },
    {
        type: "bank_passbook",
        extracted: false,
        reviewed: false
    }
];

const requiredDocuments = [
    {
        type: "income_certificate",
        name: "Income Certificate"
    },
    {
        type: "marks_card",
        name: "Marks Card"
    },
    {
        type: "bank_passbook",
        name: "Bank Passbook"
    },
    {
        type: "caste_certificate",
        name: "Caste Certificate"
    }
];

const result = checkDocumentReadiness(
    uploadedDocuments,
    requiredDocuments
);

console.log("EDUBRIDGE DOCUMENT READINESS");
console.log("============================");
console.log(JSON.stringify(result, null, 2));
