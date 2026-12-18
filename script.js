// Small interactions used by the website.
var menuButton = document.getElementById("menuToggle");
var navigation = document.getElementById("siteNav");

if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
        navigation.classList.toggle("open");
        var isOpen = navigation.classList.contains("open");
        menuButton.setAttribute("aria-expanded", isOpen);
    });
}

var contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var visitorName = document.getElementById("name").value;
        var result = document.getElementById("formResult");

        result.textContent = "Thank you, " + visitorName + ". This is a demonstration form and your message was not sent.";
        contactForm.reset();
    });
}

var yearElement = document.getElementById("year");
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
