const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");
const revealElements = document.querySelectorAll(".reveal");
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");
const currentYear = document.getElementById("current-year");
const backToTopLink = document.getElementById("back-to-top");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Zatvori navigaciju" : "Otvori navigaciju");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Otvori navigaciju");
    });
  });
}

if (backToTopLink) {
  backToTopLink.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18
    }
  );

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setFieldState(field, isValid) {
  field.classList.toggle("invalid", !isValid);
  field.setAttribute("aria-invalid", String(!isValid));
}

if (contactForm && formMessage) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameField = document.getElementById("name");
    const emailField = document.getElementById("email");
    const messageField = document.getElementById("message");

    const nameValue = nameField.value.trim();
    const emailValue = emailField.value.trim();
    const messageValue = messageField.value.trim();

    const isNameValid = nameValue.length >= 2;
    const isEmailValid = validateEmail(emailValue);
    const isMessageValid = messageValue.length >= 10;

    setFieldState(nameField, isNameValid);
    setFieldState(emailField, isEmailValid);
    setFieldState(messageField, isMessageValid);

    if (!isNameValid || !isEmailValid || !isMessageValid) {
      formMessage.textContent = "Proveri podatke u formi. Ime treba da ima bar 2 slova, a poruka bar 10 karaktera.";
      formMessage.className = "form-message error";
      return;
    }

    formMessage.textContent = "Forma je uspesno popunjena. Povezi je kasnije sa servisom za slanje poruka ako zelis pravu funkcionalnost.";
    formMessage.className = "form-message success";
    contactForm.reset();

    [nameField, emailField, messageField].forEach((field) => {
      field.classList.remove("invalid");
      field.setAttribute("aria-invalid", "false");
    });
  });
}
