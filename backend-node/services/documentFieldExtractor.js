
function extractDocumentFields(ocrText) {
    if (!ocrText || typeof ocrText !== "string") {
        return {
            success: false,
            message: "No OCR text was provided.",
            fields: {}
        };
    }

    const patterns = {
        studentName: /(?:Student Name|Applicant Name|Name)\s*[:\-]\s*([^\n]+)/i,

        annualIncome: /(?:Annual Income|Family Income|Income)\s*[:\-]\s*(?:Rs\.?|INR|₹)?\s*([\d,]+)/i,

        certificateNumber: /(?:Certificate Number|Certificate No|Certificate ID)\s*[:\-]\s*([A-Za-z0-9\/-]+)/i
    };

    const fields = {};

    for (const [field, pattern] of Object.entries(patterns)) {
        const match = ocrText.match(pattern);

        fields[field] = match
            ? match[1].trim()
            : null;
    }

    const extractedCount = Object.values(fields)
        .filter(value => value !== null).length;

    return {
        success: true,
        fields,
        extractedCount,
        totalFields: Object.keys(fields).length,
        message: "Extracted information requires student review."
    };
}

module.exports = { extractDocumentFields };
