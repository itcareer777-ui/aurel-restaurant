
/* ========================================
   AUREL — FINE DINING RESTAURANT
   ======================================== */

"use strict";

/* ELEMENTS */

const navigation = document.getElementById("navigation");
const menuToggle = document.querySelector(".menu-toggle");
const languageButton = document.querySelector(".language-button");
const reservationForm = document.getElementById("reservationForm");
const reservationMessage = document.getElementById("reservationMessage");

const dateInput = reservationForm.querySelector('[name="date"]');
const nameInput = reservationForm.querySelector('[name="name"]');

let currentLanguage = "ru";
let formStatus = "";

/* MOBILE MENU */

function setMenu(open) {
    navigation.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));

    menuToggle.setAttribute(
        "aria-label",
        currentLanguage === "ru"
            ? (open ? "Закрыть меню" : "Открыть меню")
            : (open ? "Close menu" : "Open menu")
    );
}

menuToggle.addEventListener("click", function () {
    const isOpen = navigation.classList.contains("is-open");
    setMenu(!isOpen);
});

navigation.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        setMenu(false);
    });
});

document.addEventListener("click", function (event) {
    if (
        !navigation.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        setMenu(false);
    }
});

document.addEventListener("keydown", function (event) {
    if (
        event.key === "Escape" &&
        navigation.classList.contains("is-open")
    ) {
        setMenu(false);
        menuToggle.focus();
    }
});

window.addEventListener("resize", function () {
    if (window.innerWidth > 900) {
        setMenu(false);
    }
});

/* TRANSLATIONS */

const translations = [

    [".navigation a", [
        "Home",
        "About",
        "Menu",
        "Gallery",
        "Contacts"
    ]],

    [".header .button", [
        "Reserve a table"
    ]],

    [".hero-description", [
        "Contemporary European cuisine. Exceptional taste. Unforgettable moments."
    ]],

    [".hero-actions .button", [
        "Reserve a table",
        "Explore the menu"
    ]],

    [".scroll-indicator", [
        "Discover AUREL ↓"
    ]],

    [".about-content .eyebrow", [
        "OUR PHILOSOPHY"
    ]],

    [".about-content h2", [
        "More than a restaurant."
    ]],

    [".about-content p:not(.eyebrow)", [
        "AUREL is a place where gastronomy meets art, and every detail becomes part of a special evening.",
        "We combine European traditions, modern cooking techniques and carefully selected ingredients."
    ]],

    [".about-content .text-link", [
        "Discover our cuisine →"
    ]],

    [".menu .eyebrow", [
        "GASTRONOMY"
    ]],

    [".menu .section-heading h2", [
        "A collection of flavours"
    ]],

    [".menu .section-heading p:last-child", [
        "Signature dishes for special moments."
    ]],

    [".dish-category", [
        "MAIN COURSE",
        "MAIN COURSE",
        "DESSERT"
    ]],

    [".dish-content h3", [
        "Filet Mignon",
        "AUREL Salmon",
        "Chocolate Fondant"
    ]],

    [".dish-content p", [
        "Beef, truffle mashed potatoes and demi-glace sauce.",
        "Tender salmon, asparagus and creamy sauce.",
        "Dark chocolate and vanilla ice cream."
    ]],

    [".chef-content .eyebrow", [
        "CRAFTSMANSHIP AND INSPIRATION"
    ]],

    [".chef-content h2", [
        "Art on every plate."
    ]],

    [".chef-content p:not(.eyebrow):not(.chef-signature)", [
        "Our cuisine is defined by attention to detail, respect for ingredients and a passion for creating new culinary experiences."
    ]],

    [".chef-signature", [
        "The AUREL Team"
    ]],

    [".gallery .eyebrow", [
        "ATMOSPHERE"
    ]],

    [".gallery h2", [
        "A space for unforgettable moments"
    ]],

    [".reservation .eyebrow", [
        "YOUR SPECIAL EVENING"
    ]],

    [".reservation h2", [
        "Reserve your table"
    ]],

    [".reservation .section-heading p:last-child", [
        "Let us create an unforgettable moment for you."
    ]],

    [".reservation-form button", [
        "Reserve a table"
    ]],

    [".form-note", [
        "Demonstration form. No actual reservation will be made."
    ]],

    [".contacts .eyebrow", [
        "WELCOME"
    ]],

    [".contacts h2", [
        "We look forward to welcoming you"
    ]],

    [".contacts-grid h3", [
        "Opening hours",
        "Reservations",
        "AUREL Restaurant"
    ]],

    [".contacts-grid > div:first-child p", [
        "Monday — Sunday",
        "12:00 — 23:00"
    ]],

    [".contacts-grid a", [
        "Reserve a table →"
    ]],

    [".contacts-grid > div:last-child p", [
        "Contemporary European cuisine",
        "Fine Dining Experience"
    ]],

    [".footer p:last-child", [
        "Demonstration project for a portfolio."
    ]]
];

/* SAVE ORIGINAL RUSSIAN TEXT */

const translationElements = [];

translations.forEach(function ([selector, englishTexts]) {
    const elements = document.querySelectorAll(selector);

    elements.forEach(function (element, index) {
        if (englishTexts[index] !== undefined) {
            translationElements.push({
                element: element,
                ru: element.textContent.trim(),
                en: englishTexts[index]
            });
        }
    });
});

/* FORM LABELS */

const englishLabels = [
    "Your name",
    "Date",
    "Time",
    "Number of guests"
];

const formLabels = Array.from(
    reservationForm.querySelectorAll("label")
).map(function (label, index) {

    const textNode = Array.from(label.childNodes).find(
        function (node) {
            return node.nodeType === Node.TEXT_NODE &&
                   node.textContent.trim();
        }
    );

    return {
        node: textNode,
        ru: textNode ? textNode.textContent : "",
        en: englishLabels[index]
    };
});

/* FORM OPTIONS */

const timePlaceholder = reservationForm.querySelector(
    '[name="time"] option[value=""]'
);

const guestOptions = Array.from(
    reservationForm.querySelectorAll('[name="guests"] option')
).map(function (option) {
    return {
        element: option,
        ru: option.textContent,
        en: option.value + (option.value === "1" ? " guest" : " guests")
    };
});

/* LANGUAGE SWITCH */

function applyLanguage(language) {

    currentLanguage = language === "en" ? "en" : "ru";

    document.documentElement.lang = currentLanguage;

    translationElements.forEach(function (item) {
        item.element.textContent = item[currentLanguage];
    });

    const heroTitle = document.querySelector(".hero h1");

    const titleLines = currentLanguage === "ru"
        ? ["Искусство", "быть особенным."]
        : ["The art of", "being exceptional."];

    heroTitle.replaceChildren(
        document.createTextNode(titleLines[0]),
        document.createElement("br"),
        document.createTextNode(titleLines[1])
    );

    formLabels.forEach(function (item) {
        if (item.node) {
            item.node.textContent = item[currentLanguage];
        }
    });

    guestOptions.forEach(function (item) {
        item.element.textContent = item[currentLanguage];
    });

    nameInput.placeholder =
        currentLanguage === "ru" ? "Имя" : "Name";

    timePlaceholder.textContent =
        currentLanguage === "ru"
            ? "Выберите время"
            : "Select a time";

    languageButton.textContent =
        currentLanguage === "ru" ? "EN" : "RU";

    languageButton.setAttribute(
        "aria-label",
        currentLanguage === "ru"
            ? "Переключить на английский"
            : "Switch to Russian"
    );

    setMenu(navigation.classList.contains("is-open"));

    updateFormMessage();

    try {
        localStorage.setItem("aurelLanguage", currentLanguage);
    } catch (error) {
        // The website works even if storage is unavailable.
    }
}

languageButton.addEventListener("click", function () {
    applyLanguage(
        currentLanguage === "ru" ? "en" : "ru"
    );
});

/* RESTORE LANGUAGE */

try {
    const savedLanguage = localStorage.getItem("aurelLanguage");

    if (savedLanguage === "en") {
        currentLanguage = "en";
    }
} catch (error) {
    currentLanguage = "ru";
}

/* RESERVATION DATE */

function getToday() {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function updateMinimumDate() {
    dateInput.min = getToday();
}

updateMinimumDate();

dateInput.value = getToday();

dateInput.addEventListener("focus", updateMinimumDate);

/* RESERVATION MESSAGES */

const messages = {
    name: {
        ru: "Пожалуйста, укажите ваше имя.",
        en: "Please enter your name."
    },

    date: {
        ru: "Пожалуйста, выберите сегодняшнюю или будущую дату.",
        en: "Please select today or a future date."
    },

    success: {
        ru: "Спасибо! Демонстрационная заявка успешно обработана. Реальное бронирование не произведено.",
        en: "Thank you! Your demonstration request was processed successfully. No actual reservation was made."
    }
};

function updateFormMessage() {

    reservationMessage.textContent = formStatus
        ? messages[formStatus][currentLanguage]
        : "";

    reservationMessage.style.color =
        formStatus === "success"
            ? "var(--gold-light)"
            : "#e8a29a";
}

/* RESERVATION FORM */

reservationForm.addEventListener("submit", function (event) {

    event.preventDefault();

    updateMinimumDate();

    if (!nameInput.value.trim()) {
        formStatus = "name";
        updateFormMessage();
        nameInput.focus();
        return;
    }

    if (!dateInput.value || dateInput.value < getToday()) {
        formStatus = "date";
        updateFormMessage();
        dateInput.focus();
        return;
    }

    formStatus = "success";

    updateFormMessage();

    reservationForm.reset();

    dateInput.value = getToday();
});

reservationForm.addEventListener("input", function () {
    formStatus = "";
    updateFormMessage();
});

/* SCROLL ANIMATIONS */

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

if (
    "IntersectionObserver" in window &&
    !reducedMotion.matches
) {

    const animatedElements = document.querySelectorAll(
        ".about-image, " +
        ".about-content, " +
        ".dish-card, " +
        ".chef-content, " +
        ".chef-image, " +
        ".gallery-image, " +
        ".reservation-form, " +
        ".contacts-grid"
    );

    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    if (!reducedMotion.matches) {
                        entry.target.animate(
                            [
                                {
                                    opacity: 0.25,
                                    transform: "translateY(18px)"
                                },
                                {
                                    opacity: 1,
                                    transform: "translateY(0)"
                                }
                            ],
                            {
                                duration: 650,
                                easing: "ease-out"
                            }
                        );
                    }

                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    animatedElements.forEach(function (element) {
        observer.observe(element);
    });
}

/* INITIALIZATION */

applyLanguage(currentLanguage);

console.log("AUREL — website initialized");
