
// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// CLOSE MENU AFTER CLICK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });

});

// VIEW TRANSITIONS API

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (!target) return;

        event.preventDefault();

        const scrollToSection = () => {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        };

        if (document.startViewTransition) {
            document.startViewTransition(() => {
                scrollToSection();
            });
        } else {
            scrollToSection();
        }

    });

});

// =================================
// CONTACT FORM VALIDATION
// =================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const subject = document.getElementById("subject");
        const message = document.getElementById("message");

        const formStatus = document.getElementById("formStatus");

        const fields = [
            { input: name, error: "nameError" },
            { input: email, error: "emailError" },
            { input: subject, error: "subjectError" },
            { input: message, error: "messageError" }
        ];

        let isValid = true;

        // Clear previous errors
        fields.forEach(({ input, error }) => {
            document.getElementById(error).textContent = "";
            input.classList.remove("invalid");
        });

        formStatus.textContent = "";

        function showError(input, errorId, text) {
            document.getElementById(errorId).textContent = text;
            input.classList.add("invalid");
            isValid = false;
        }

        // Name validation
        if (name.value.trim().length < 1) {
            showError(
                name,
                "nameError",
                "Please enter at least 1 name."
            );
        }

        // Email validation
        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value.trim())) {
            showError(
                email,
                "emailError",
                "Please enter a valid email address."
            );
        }

        // Subject validation
        if (subject.value.trim().length < 1) {
            showError(
                subject,
                "subjectError",
                "Subject must be at least 1 word."
            );
        }

        // Message validation
        if (message.value.trim().length < 1) {
            showError(
                message,
                "messageError",
                "Message must be at least one word."
            );
        }

        if (!isValid) {
            formStatus.textContent =
                "Please correct the errors above.";

            return;
        }

        // Create email content
        const receiver = "mustafahunain128@gmail.com";

        const emailSubject =
            encodeURIComponent(subject.value.trim());

        const emailBody = encodeURIComponent(
            "New Portfolio Contact Message\n\n" +
            "Name: " + name.value.trim() + "\n" +
            "Email: " + email.value.trim() + "\n\n" +
            "Message:\n" + message.value.trim()
        );

        // Open Gmail compose page
        const gmailURL =
            "https://mail.google.com/mail/?view=cm&fs=1" +
            "&to=" + encodeURIComponent(receiver) +
            "&su=" + emailSubject +
            "&body=" + emailBody;

        window.open(gmailURL, "_blank");

        formStatus.textContent =
            "Gmail opened! Please press Send to deliver your message.";

    });

}
