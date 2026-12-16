// Select all 4 required form inputs, progress bar, and status message
const fields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("form-progress");
const readyMsg = document.getElementById("ready-msg");
const signupForm = document.getElementById("signup-form");

// Function to calculate and update form completion progress
function updateProgress() {
    let filledCount = 0;

    fields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filledCount++;
        }
    });

    // Each of the 4 fields contributes 25%
    let percentage = filledCount * 25;

    progressBar.style.width = percentage + "%";
    progressBar.textContent = percentage + "%";

    // Display message when progress reaches 100%
    if (percentage === 100) {
        readyMsg.textContent = "Ready to submit!";
    } else {
        readyMsg.textContent = "";
    }
}

// Attach 'input' and 'change' listeners to update dynamically when filled or cleared
fields.forEach(function (field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

// Simple confirmation alert upon form submission
signupForm.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Thank you for joining KampusFit Club! We will contact you soon.");
    signupForm.reset();
    updateProgress();
});