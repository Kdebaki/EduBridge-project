
const { createWorker } = require("tesseract.js");

let workerPromise = null;

async function getOCRWorker() {
    if (!workerPromise) {
        workerPromise = createWorker("eng");
    }

    return workerPromise;
}

async function extractTextFromImage(imageBuffer) {
    if (!Buffer.isBuffer(imageBuffer)) {
        throw new Error("A valid image buffer is required.");
    }

    const worker = await getOCRWorker();
    const result = await worker.recognize(imageBuffer);

    return {
        text: result.data.text,
        confidence: result.data.confidence
    };
}

module.exports = {
    extractTextFromImage
};
