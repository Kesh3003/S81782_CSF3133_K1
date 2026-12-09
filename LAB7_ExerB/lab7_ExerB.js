// Select all required form fields and progress bar elements
const formInputs = document.querySelectorAll(".form-input");
const progressBar = document.getElementById("progress-bar");
const progressLabel = document.getElementById("progress-label");
const signupForm = document.getElementById("signup-form");

// Update progress bar and percentage text whenever fields change
function updateFormProgress() {
    let filledFields = 0;

    formInputs.forEach(function (field) {
        if (field.value.trim() !== "") {
            filledFields++;
        }
    });

    // Each of the 4 fields adds 25%
    const percentage = filledFields * 25;
    progressBar.style.width = percentage + "%";

    // Display "Ready to submit!" at 100%
    if (percentage === 100) {
        progressLabel.textContent = "Form Completion: 100% - Ready to submit!";
        progressLabel.style.color = "#2e8b57";
    } else {
        progressLabel.textContent = "Form Completion: " + percentage + "%";
        progressLabel.style.color = "#333";
    }
}

// Attach event listeners for typing and dropdown selection
formInputs.forEach(function (field) {
    field.addEventListener("input", updateFormProgress);
    field.addEventListener("change", updateFormProgress);
});

// Handle form submission
signupForm.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Application submitted! Welcome to KampusFit Club.");
});