
const {
    processDocumentText
} = require("./services/documentProcessingService");

const sampleOCRText = `
Student Name: Ananya Sharma
Annual Income: Rs. 120000
`;

const requiredFields = [
    "studentName",
    "annualIncome",
    "certificateNumber"
];

const result = processDocumentText(
    sampleOCRText,
    requiredFields
);

console.log(
    JSON.stringify(result, null, 2)
);
