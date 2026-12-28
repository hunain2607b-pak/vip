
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

                // GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Visitors who turn on "reduce motion" get the page without these animations
gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    // Hero entrance, starts as the preloader fades
    gsap.timeline({ delay: 1.5, defaults: { duration: 0.9, ease: "power3.out", clearProps: "all" } })
        .from(".availability, .hero-intro", { y: 25, autoAlpha: 0, stagger: 0.1 })
        .from(".hero h1", { y: 70, autoAlpha: 0 }, "-=0.6")
        .from(".hero h2, .hero-description, .hero-actions, .hero-socials", { y: 30, autoAlpha: 0, stagger: 0.12 }, "-=0.6")
        .from(".hero-right", { autoAlpha: 0, duration: 1.2 }, 0.2)
        .from(".floating-tag", { scale: 0.7, autoAlpha: 0, stagger: 0.15, ease: "back.out(1.7)" }, "-=0.5");

    // Reveal on scroll
    const reveal = (targets, trigger, vars = {}) => {
        gsap.utils.toArray(trigger).forEach((section) => {
            const items = section.matches(targets) ? [section] : section.querySelectorAll(targets);
            if (!items.length) return;
            gsap.from(items, {
                y: 50, autoAlpha: 0, duration: 0.9, stagger: 0.12, ease: "power3.out",
                clearProps: "transform,opacity,visibility",
                scrollTrigger: { trigger: section, start: "top 85%", once: true },
                ...vars,
            });
        });
    };

    reveal(".section-label", ".section-label");
    reveal(".section-heading > *", ".section-heading");
    reveal(".about-heading, .about-content", ".about-layout");
    reveal(".stat-box", ".about-stats");
    reveal(".skill-card", ".skills-grid", { scale: 0.94 });
    reveal(".project-preview, .project-details", ".project-item");
    reveal(".contact-small, .contact h2, .contact-description", ".contact");
    reveal(".contact-form", ".contact-form");

    // Parallax on the hero glows while scrolling
    gsap.to(".glow-one", { yPercent: 40, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".glow-two", { yPercent: -35, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

    // 3D tilt on project previews (mouse only)
    if (window.matchMedia("(pointer: fine)").matches) {
        gsap.utils.toArray(".project-preview").forEach((card) => {
            const tilt = (x, y) => gsap.to(card, { rotationY: x * 12, rotationX: y * -12, transformPerspective: 900, duration: 0.5, ease: "power2.out", overwrite: "auto" });
            card.addEventListener("pointermove", (e) => {
                const box = card.getBoundingClientRect();
                tilt((e.clientX - box.left) / box.width - 0.5, (e.clientY - box.top) / box.height - 0.5);
            });
            card.addEventListener("pointerleave", () => tilt(0, 0));
        });
    }

    // Count up the About numbers
    gsap.utils.toArray(".stat-box h3").forEach((heading) => {
        const node = heading.firstChild;
        const end = node && node.nodeType === 3 ? Number(node.textContent.trim()) : NaN;
        if (!Number.isFinite(end)) return;
        const counter = { value: 0 };
        gsap.to(counter, {
            value: end, duration: 1.8, ease: "power2.out",
            scrollTrigger: { trigger: heading, start: "top 85%", once: true },
            onUpdate: () => { node.textContent = Math.round(counter.value); },
        });
    });

    if (window.matchMedia("(pointer: fine)").matches) {
        // Glow that follows the mouse
        const glow = document.createElement("div");
        glow.className = "cursor-glow";
        document.body.appendChild(glow);
        const moveX = gsap.quickTo(glow, "x", { duration: 0.5 });
        const moveY = gsap.quickTo(glow, "y", { duration: 0.5 });
        window.addEventListener("pointermove", (e) => { moveX(e.clientX); moveY(e.clientY); });

        // Spotlight inside skill cards
        gsap.utils.toArray(".skill-card").forEach((card) => {
            card.addEventListener("pointermove", (e) => {
                const box = card.getBoundingClientRect();
                card.style.setProperty("--x", `${e.clientX - box.left}px`);
                card.style.setProperty("--y", `${e.clientY - box.top}px`);
            });
        });

        // Magnetic buttons
        gsap.utils.toArray(".btn-primary, .btn-outline, .nav-contact").forEach((button) => {
            button.addEventListener("pointermove", (e) => {
                const box = button.getBoundingClientRect();
                button.style.translate = `${(e.clientX - box.left - box.width / 2) * 0.12}px ${(e.clientY - box.top - box.height / 2) * 0.25}px`;
            });
            button.addEventListener("pointerleave", () => { button.style.translate = ""; });
        });
    }
});

window.addEventListener("load", () => ScrollTrigger.refresh());