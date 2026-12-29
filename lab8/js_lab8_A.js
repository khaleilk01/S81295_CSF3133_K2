// 1. Dynamically set the current year in the footer
const footerYear = document.getElementById("footerYear");
if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}

// 2. Close the mobile navbar menu after clicking a nav link
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
const navCollapse = document.getElementById("mainNav");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        if (navCollapse.classList.contains("show")) {
            const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapse);
            bsCollapse.hide();
        }
        // Highlight clicked active link
        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });
        link.classList.add("active");
    });
});

// 3. Bootstrap form validation + show success alert on valid submit
const bookingForm = document.getElementById("bookingForm");
const enquirySuccess = document.getElementById("enquirySuccess");

if (bookingForm) {
    bookingForm.addEventListener("submit", function (event) {
        event.preventDefault();
        event.stopPropagation();

        if (bookingForm.checkValidity()) {
            enquirySuccess.classList.remove("d-none");
            bookingForm.reset();
            bookingForm.classList.remove("was-validated");
        } else {
            enquirySuccess.classList.add("d-none");
            bookingForm.classList.add("was-validated");
        }
    });
}