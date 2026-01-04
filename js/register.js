document
  .getElementById("registerForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document
      .getElementById("confirmPassword")
      .value.trim();

    const usernameError = document.getElementById("usernameError");
    const passwordError = document.getElementById("passwordError");
    const confirmPasswordError = document.getElementById(
      "confirmPasswordError"
    );

    let isValid = true;

    // Validate username
    if (!username) {
      usernameError.textContent = "Потребителското име е задължително.";
      isValid = false;
    } else if (username.length < 6) {
      usernameError.textContent =
        "Потребителското име трябва да е поне 6 символа.";
      isValid = false;
    } else {
      usernameError.textContent = "";
    }

    // Validate password
    if (!password) {
      passwordError.textContent = "Паролата е задължителна.";
      isValid = false;
    } else if (password.length < 8) {
      passwordError.textContent = "Паролата трябва да е поне 8 символа.";
      isValid = false;
    } else {
      passwordError.textContent = "";
    }

    // Validate confirm password
    if (!confirmPassword) {
      confirmPasswordError.textContent = "Моля, потвърдете паролата си.";
      isValid = false;
    } else if (confirmPassword !== password) {
      confirmPasswordError.textContent = "Паролите не съвпадат.";
      isValid = false;
    } else {
      confirmPasswordError.textContent = "";
    }

    // Redirect if all valid
    if (isValid) {
      window.location.href = "/";
    }
  });
