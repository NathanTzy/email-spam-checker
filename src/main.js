
// Email Spam Checker - Frontend

// FastAPI backend URL
const API_URL = "http://127.0.0.1:8000/predict";

// Get elements from HTML
const form = document.getElementById("checker-form");
const emailInput = document.getElementById("email-content");
const subjectInput = document.getElementById("email-subject");
const scanButton = document.getElementById("scan-button");

const resultSection = document.getElementById("result");
const scoreRing = document.getElementById("score-ring");
const scoreNumber = document.getElementById("score-number");
const riskBadge = document.getElementById("risk-badge");
const resultSummary = document.getElementById("result-summary");
const scoreBar = document.getElementById("score-bar");


// Handle form submission
form.addEventListener("submit", async (event) => {

    // Prevent the page from refreshing
    event.preventDefault();

    // Get the subject and message entered by the user
    const emailSubject = subjectInput.value.trim();
    const emailText = emailInput.value.trim();

    // Check if both fields are filled in
    if (!emailSubject || !emailText) {
        alert("Please enter both email subject and message!");
        return;
    }

    // Show loading state while checking the email
    scanButton.disabled = true;

    scanButton.innerHTML = `
        <span class="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>
        Analyzing Email...
    `;

    resultSection.classList.add("hidden");

    try {

        // Send the email data to the backend
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                subject: emailSubject,
                message: emailText
            })
        });

        // Check if the request was successful
        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        // Get the prediction result from the API
        const data = await response.json();

        console.log("AI Prediction:", data);

        // Show the prediction result on the page
        displayResult(data);

    } catch (error) {

        // Show an error message if the request fails
        console.error("Prediction Error:", error);

        alert(
            "Unable to connect to AI server. Please check if FastAPI is running."
        );

    } finally {

        // Enable the button again after checking
        scanButton.disabled = false;

        scanButton.innerHTML = `
            <svg viewBox="0 0 24 24" class="h-4 w-4"
                fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path stroke-linecap="round" d="m16 16 4 4" />
            </svg>
            Scan email
        `;
    }
});


// Display the prediction result
function displayResult(data) {

    // Get the prediction data from the backend
    const label = data.label;
    const riskScore = data.spam_probability * 100;
    const isSpam = label === "SPAM";

    // Show the result section
    resultSection.classList.remove("hidden");

    // Update the risk score and progress bar
    scoreNumber.textContent = `${riskScore.toFixed(2)}%`;
    scoreBar.style.width = `${riskScore}%`;

    // Reset the styles before showing a new result
    scoreRing.className =
        "flex h-28 w-28 shrink-0 flex-col items-center justify-center self-center rounded-full border-[7px] sm:self-auto";

    riskBadge.className = "rounded-full px-3 py-1 text-xs font-bold";

    scoreBar.className =
        "h-full rounded-full transition-all duration-700";


    // Show red styles for spam emails
    if (isSpam) {

        scoreRing.classList.add(
            "border-red-200",
            "bg-red-50",
            "text-red-700"
        );

        riskBadge.classList.add(
            "bg-red-100",
            "text-red-700"
        );

        scoreBar.classList.add("bg-red-500");

        riskBadge.textContent = "High Risk";

        resultSummary.textContent =
            `Our AI detected this email as SPAM. ` +
            `Spam probability: ${riskScore.toFixed(2)}%. ` +
            `Please be careful with suspicious links and requests.`;

    } else {

        // Show green styles for legitimate emails
        scoreRing.classList.add(
            "border-emerald-200",
            "bg-emerald-50",
            "text-emerald-700"
        );

        riskBadge.classList.add(
            "bg-emerald-100",
            "text-emerald-700"
        );

        scoreBar.classList.add("bg-emerald-500");

        riskBadge.textContent = "Low Risk";

        resultSummary.textContent =
            `Our AI classified this email as LEGITIMATE (HAM). ` +
            `Spam probability: ${riskScore.toFixed(2)}%.`;
    }

    // Scroll down to the prediction result
    resultSection.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}
