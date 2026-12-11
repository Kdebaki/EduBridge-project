
const { extractDocumentFields } = require("./documentFieldExtractor");
const { validateDocumentFields } = require("./documentValidationService");
const { extractTextFromImage } = require("./ocrService");

// Process text that has already been extracted by OCR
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

// Extract text from an uploaded image, then process the extracted fields
async function processDocumentImage(imageBuffer, requiredFields) {
    try {
        const ocrResult = await extractTextFromImage(imageBuffer);

        if (!ocrResult.text || !ocrResult.text.trim()) {
            return {
                success: false,
                message: "No readable text was detected in the image."
            };
        }

        const processingResult = processDocumentText(
            ocrResult.text,
            requiredFields
        );

        return {
            ...processingResult,
            ocrConfidence: ocrResult.confidence
        };
    } catch (error) {
        return {
            success: false,
            message: "Document OCR processing failed.",
            error: error.message
        };
    }
}

module.exports = {
    processDocumentText,
    processDocumentImage
};
