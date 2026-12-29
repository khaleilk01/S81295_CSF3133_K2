// Select the 4 required form fields
const nameField = document.getElementById("name");
const emailField = document.getElementById("email");
const phoneField = document.getElementById("phone");
const activityField = document.getElementById("activity");

const progressBar = document.getElementById("formProgress");
const progressMsg = document.getElementById("progressMsg");

const fields = [nameField, emailField, phoneField, activityField];

// Update progress bar (25% per filled field)
function updateProgress() {
    let filledCount = 0;

    fields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filledCount++;
        }
    });

    let percent = filledCount * 25;
    progressBar.style.width = percent + "%";
    progressBar.textContent = percent + "%";

    if (percent === 100) {
        progressMsg.textContent = "Ready to submit!";
    } else {
        progressMsg.textContent = "";
    }
}

// Listen for typing and selection changes on all 4 fields
fields.forEach(function (field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});