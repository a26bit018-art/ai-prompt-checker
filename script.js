
/* =====================================
   AI PROMPT QUALITY CHECKER
   Vanilla JavaScript
===================================== */

// Get HTML elements
const promptInput = document.getElementById("promptInput");
const checkBtn = document.getElementById("checkBtn");
const sampleBtn = document.getElementById("sampleBtn");
const clearBtn = document.getElementById("clearBtn");

const scoreElement = document.getElementById("score");
const ratingElement = document.getElementById("rating");
const ratingDescription = document.getElementById("ratingDescription");

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

const componentResults = document.getElementById("componentResults");
const suggestions = document.getElementById("suggestions");
const errorMessage = document.getElementById("errorMessage");


// =====================================
// COMPONENT KEYWORDS
// =====================================

const components = {

    Role: {
        keywords: [
            "act as",
            "you are",
            "assume the role",
            "as a",
            "expert",
            "teacher",
            "developer",
            "designer",
            "specialist",
            "professional"
        ],

        suggestion:
            "Add a clear role. Example: 'Act as an experienced software engineer.'"
    },

    Task: {
        keywords: [
            "explain",
            "write",
            "create",
            "generate",
            "design",
            "develop",
            "summarize",
            "analyze",
            "describe",
            "compare",
            "build",
            "solve",
            "provide"
        ],

        suggestion:
            "Clearly define the task. Example: 'Explain the concept of Artificial Intelligence.'"
    },

    Context: {
        keywords: [
            "context",
            "background",
            "for students",
            "college students",
            "beginner",
            "audience",
            "purpose",
            "scenario",
            "based on",
            "in the field of",
            "for beginners"
        ],

        suggestion:
            "Provide context. Example: 'This explanation is intended for first-year college students.'"
    },

    Constraints: {
        keywords: [
            "limit",
            "maximum",
            "minimum",
            "less than",
            "under",
            "within",
            "avoid",
            "must",
            "should",
            "do not",
            "don't",
            "at least",
            "no more than",
            "only",
            "constraints"
        ],

        suggestion:
            "Add constraints. Example: 'Keep the answer under 500 words and use simple language.'"
    },

    "Output Format": {
        keywords: [
            "bullet points",
            "table",
            "list",
            "paragraph",
            "json",
            "markdown",
            "format",
            "step by step",
            "numbered",
            "headings",
            "report",
            "code block",
            "presentation"
        ],

        suggestion:
            "Specify the output format. Example: 'Present the answer using headings and bullet points.'"
    }

};


// =====================================
// CHECK PROMPT BUTTON
// =====================================

checkBtn.addEventListener("click", checkPrompt);

function checkPrompt() {

    // Get input and convert to lowercase
    const prompt = promptInput.value.trim().toLowerCase();

    // Validate empty input
    if (prompt === "") {

        errorMessage.textContent =
            "⚠️ Please enter a prompt before checking.";

        return;
    }

    errorMessage.textContent = "";

    let score = 0;

    let resultsHTML = "";
    let suggestionsHTML = "";

    // Check all five components
    for (const component in components) {

        const keywords = components[component].keywords;

        // Check whether at least one keyword exists
        const detected = keywords.some(keyword =>
            prompt.includes(keyword)
        );

        if (detected) {

            // Add 20 marks
            score += 20;

            resultsHTML += `
                <div class="component-item detected">
                    <span>${component}</span>
                    <span>✓ Detected</span>
                </div>
            `;

        } else {

            // Display missing component
            resultsHTML += `
                <div class="component-item missing">
                    <span>${component}</span>
                    <span>✕ Missing</span>
                </div>
            `;

            // Add improvement suggestion
            suggestionsHTML += `
                <div class="suggestion-item">
                    <strong>⚠ ${component}:</strong>
                    ${components[component].suggestion}
                </div>
            `;

        }

    }


    // =====================================
    // DISPLAY RESULTS
    // =====================================

    componentResults.innerHTML = resultsHTML;

    // Display score
    scoreElement.textContent = score;

    // Update progress bar
    progressBar.style.width = score + "%";

    progressText.textContent = score + "%";


    // =====================================
    // PROMPT RATING
    // =====================================

    let rating = "";
    let description = "";

    if (score === 100) {

        rating = "Excellent";
        description = "Outstanding! Your prompt contains all five components.";

    } else if (score === 80) {

        rating = "Very Good";
        description = "Great job! Your prompt is well structured.";

    } else if (score === 60) {

        rating = "Good";
        description = "Good effort! A few improvements are needed.";

    } else if (score === 40) {

        rating = "Average";
        description = "Your prompt needs more details and structure.";

    } else {

        rating = "Needs Improvement";
        description = "Improve your prompt by adding the missing components.";

    }

    ratingElement.textContent = rating;
    ratingDescription.textContent = description;


    // =====================================
    // DISPLAY SUGGESTIONS
    // =====================================

    if (suggestionsHTML === "") {

        suggestions.innerHTML = `
            <div class="suggestion-item">
                🎉 Excellent! No missing components.
                Your prompt includes all five essential elements.
            </div>
        `;

    } else {

        suggestions.innerHTML = suggestionsHTML;

    }

}


// =====================================
// LOAD SAMPLE PROMPT BUTTON
// =====================================

sampleBtn.addEventListener("click", function () {

    promptInput.value =
        "Act as an experienced computer science teacher. " +
        "Explain Artificial Intelligence to college students " +
        "who are beginners in this subject. " +
        "Keep the explanation under 500 words and use simple language. " +
        "Present the answer using headings and bullet points.";

    errorMessage.textContent = "";

});


// =====================================
// CLEAR BUTTON
// =====================================

clearBtn.addEventListener("click", function () {

    // Clear input
    promptInput.value = "";

    // Reset score
    scoreElement.textContent = "0";

    // Reset rating
    ratingElement.textContent = "Not Analyzed";

    ratingDescription.textContent =
        "Enter a prompt and click Check Prompt.";

    // Reset progress bar
    progressBar.style.width = "0%";

    progressText.textContent = "0%";

    // Reset component results
    componentResults.innerHTML = `

        <div class="component-item neutral">
            <span>Role</span>
            <span>Not checked</span>
        </div>

        <div class="component-item neutral">
            <span>Task</span>
            <span>Not checked</span>
        </div>

        <div class="component-item neutral">
            <span>Context</span>
            <span>Not checked</span>
        </div>

        <div class="component-item neutral">
            <span>Constraints</span>
            <span>Not checked</span>
        </div>

        <div class="component-item neutral">
            <span>Output Format</span>
            <span>Not checked</span>
        </div>

    `;

    // Reset suggestions
    suggestions.innerHTML = `
        <p class="suggestion-placeholder">
            Suggestions will appear after analyzing your prompt.
        </p>
    `;

    // Clear error
    errorMessage.textContent = "";

});


// =====================================
// CLEAR ERROR WHEN USER STARTS TYPING
// =====================================

promptInput.addEventListener("input", function () {

    errorMessage.textContent = "";

});
