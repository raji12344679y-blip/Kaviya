// Contact form handling

document.getElementById("contactForm").addEventListener("submit", function (e) {

  e.preventDefault();

  const message = document.createElement("p");

  message.textContent = "✅ Thank you for your message, Kaviya will get back to you soon!";

  message.style.color = "green";

  message.style.marginTop = "10px";

  this.parentNode.insertBefore(message, this.nextSibling);

  this.reset();

  setTimeout(() => message.remove(), 5000);

});

// Smooth scroll navigation

document.querySelectorAll("nav a").forEach(link => {

  link.addEventListener("click", function (e) {

    e.preventDefault();

    document.querySelector(this.getAttribute("href")).scrollIntoView({

      behavior: "smooth"

    });

  });

});

// Dark mode toggle

document.getElementById("darkModeToggle").addEventListener("click", () => {

  document.body.classList.toggle("dark-mode");

});