
const {
    extractDocumentFields
} = require("./services/documentFieldExtractor");

// Fictional OCR text
const sampleOCRText = `
Student Name: Ananya Sharma
Annual Income: Rs. 120000
Certificate Number: INC2026A123
`;

const result = extractDocumentFields(sampleOCRText);

console.log("EDUBRIDGE OCR FIELD EXTRACTION");
console.log("==============================");
console.log(JSON.stringify(result, null, 2));
