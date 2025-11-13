const form = document.getElementById("contactForm");
const nameField = document.getElementById("name");
const emailField = document.getElementById("email");
const messageField = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;

  // Name validation
  if (nameField.value.trim() === "") {
    nameError.style.display = "block";
    valid = false;
  } else {
    nameError.style.display = "none";
  }

  // Email validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailField.value.match(emailPattern)) {
    emailError.style.display = "block";
    valid = false;
  } else {
    emailError.style.display = "none";
  }

  // Message validation
  if (messageField.value.trim() === "") {
    messageError.style.display = "block";
    valid = false;
  } else {
    messageError.style.display = "none";
  }

  // Success message
  if (valid) {
    successMessage.style.display = "block";
    form.reset();
    setTimeout(() => {
      successMessage.style.display = "none";
    }, 3000);
  }
});
