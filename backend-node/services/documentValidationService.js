
function validateDocumentFields(extractedFields, requiredFields) {
    const availableFields = [];
    const missingFields = [];

    for (const field of requiredFields) {
        const value = extractedFields[field];

        if (
            value === undefined ||
            value === null ||
            String(value).trim() === ""
        ) {
            missingFields.push(field);
        } else {
            availableFields.push(field);
        }
    }

    const totalFields = requiredFields.length;
    const completedFields = availableFields.length;

    const completionPercentage = totalFields === 0
        ? 100
        : Math.round((completedFields / totalFields) * 100);

    return {
        success: true,
        totalFields,
        completedFields,
        missingFields,
        availableFields,
        completionPercentage,
        readyForReview: missingFields.length === 0,
        message: missingFields.length === 0
            ? "All required fields were found. Please review the extracted information."
            : "Some required information is missing or could not be extracted."
    };
}

module.exports = { validateDocumentFields };
