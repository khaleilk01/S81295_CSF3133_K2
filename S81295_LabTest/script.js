function calculateRegistrationFee(category) {
  if (category === "Student") {
    return 20;
  } else if (category === "Staff") {
    return 35;
  }
  return 0;
}

// Task 4b: Form validation and submission handling
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("registrationForm");
  const feedbackDiv = document.getElementById("formFeedback");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("emailAddress").value.trim();
    const category = document.getElementById("participantCategory").value;
    const agreed = document.getElementById("agreeTerms").checked;

    const errors = [];

    if (fullName === "") {
      errors.push("Full Name is required.");
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "" || !emailPattern.test(email)) {
      errors.push("Please enter a valid Email Address.");
    }

    if (category === "") {
      errors.push("Please select a Participant Category.");
    }

    if (!agreed) {
      errors.push("You must agree to the registration terms.");
    }

    if (errors.length > 0) {
      let errorHtml = '<div class="alert alert-danger mb-0"><ul class="mb-0 ps-3">';
      errors.forEach(function (err) {
        errorHtml += `<li>${err}</li>`;
      });
      errorHtml += "</ul></div>";
      feedbackDiv.innerHTML = errorHtml;
      return;
    }

    const fee = calculateRegistrationFee(category);
    feedbackDiv.innerHTML = `
      <div class="alert alert-success mb-0">
        <strong>Registration Successful!</strong><br>
        Thank you, <strong>${fullName}</strong> (${category}).<br>
        Your calculated registration fee is <strong>RM${fee}</strong>.
      </div>
    `;

    form.reset();
  });
});