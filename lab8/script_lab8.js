document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm");
  const formAlert = document.getElementById("formAlert");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (contactForm.checkValidity()) {
        // Show confirmation alert and reset form fields
        formAlert.classList.remove("d-none");
        contactForm.reset();
        contactForm.classList.remove("was-validated");
      } else {
        formAlert.classList.add("d-none");
        contactForm.classList.add("was-validated");
      }
    });
  }
});
