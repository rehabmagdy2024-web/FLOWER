document.addEventListener("DOMContentLoaded", function() {
  const form = document.getElementById("contactForm");
  const emailInput = document.getElementById("email");

  form.addEventListener("submit", function(event) {
    const email = emailInput.value;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      alert(" Please enter a valid email address.");
      event.preventDefault();
    } else {
      alert(" Email is valid. Thank you!");
    }
  });
});
