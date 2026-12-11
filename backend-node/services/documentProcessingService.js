
const { extractDocumentFields } = require("./documentFieldExtractor");
const { validateDocumentFields } = require("./documentValidationService");

function processDocumentText(ocrText, requiredFields) {
    const extraction = extractDocumentFields(ocrText);

    if (!extraction.success) {
        return {
            success: false,
            message: extraction.message
        };
    }

    const validation = validateDocumentFields(
        extraction.fields,
        requiredFields
    );

    return {
        success: true,
        extractedFields: extraction.fields,
        extractedCount: extraction.extractedCount,
        validation,
        notice:
            "OCR-extracted information is unverified and must be reviewed by the student."
    };
}

module.exports = { processDocumentText };
