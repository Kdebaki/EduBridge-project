
function checkDocumentReadiness(documents, requiredDocuments) {
    const results = requiredDocuments.map((required) => {
        const uploaded = documents.find(
            (doc) => doc.type === required.type
        );

        const extracted = uploaded?.extracted === true;
        const reviewed = uploaded?.reviewed === true;

        let status;
        let message;

        if (!uploaded) {
            status = "Missing";
            message = "Please upload this document.";
        } else if (!extracted) {
            status = "Extraction Pending";
            message = "Document uploaded. Information extraction is pending.";
        } else if (!reviewed) {
            status = "Review Required";
            message = "Please review the extracted information.";
        } else {
            status = "Ready";
            message = "Document information has been reviewed.";
        }

        return {
            documentType: required.type,
            documentName: required.name,
            uploaded: Boolean(uploaded),
            extracted,
            reviewed,
            status,
            message
        };
    });

    const uploadedCount = results.filter(
        (doc) => doc.uploaded
    ).length;

    const readyCount = results.filter(
        (doc) => doc.status === "Ready"
    ).length;

    const totalCount = results.length;

    return {
        totalDocuments: totalCount,
        uploadedDocuments: uploadedCount,
        readyDocuments: readyCount,
        missingDocuments: totalCount - uploadedCount,
        completionPercentage: totalCount === 0
            ? 100
            : Math.round((readyCount / totalCount) * 100),
        documents: results
    };
}

module.exports = { checkDocumentReadiness };
