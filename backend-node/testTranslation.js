
const {
    getGuidance
} = require("./services/translationService");

const languages = ["en", "hi", "kn", "ta", "te", "ml", "bn", "mr", "gu", "pa", "ur"];

languages.forEach((language) => {
    const messages = getGuidance(language);

    console.log("\nLanguage:", language);
    console.log("Upload:", messages.upload);
    console.log("Review:", messages.review);
    console.log("Missing:", messages.missing);
});
