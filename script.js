// 1. Check empty values
function isEmpty(value) {
    return value.trim() === "";
}

// 2. Name validation
function validateName(name) {
    let pattern = /^[A-Za-z ]+$/;

    return !isEmpty(name) && pattern.test(name);
}

// 3. Email validation
function validateEmail(email) {
    let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email);
}

// 4. Password validation
function validatePassword(password, minLength) {
    return password.length >= minLength;
}

// 5. Phone validation
function validatePhone(phone) {
    let pattern = /^[6-9][0-9]{9}$/;

    return pattern.test(phone);
}

// 6. Reusable message function
function showMessage(text) {
    document.getElementById("message").textContent = text;
}

// 7. Hide form and show success message
function showSuccess() {
    let form = document.getElementById("registrationForm");

    // Clear all credentials
    form.reset();

    // Hide registration form
    form.hidden = true;

    // Hide heading
    document.getElementById("title").hidden = true;

    // Display success message
    document.getElementById("successMessage").hidden = false;
}

// 8. Registration function
function registerUser(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let phone = document.getElementById("phone").value.trim();

    // Name validation
    if (!validateName(name)) {
        showMessage("Enter a valid name using only letters and spaces");
        return;
    }

    // Email validation
    if (!validateEmail(email)) {
        showMessage("Enter a valid email address");
        return;
    }

    // Password validation
    if (!validatePassword(password, 8)) {
        showMessage("Password must contain at least 8 characters");
        return;
    }

    // Phone validation
    if (!validatePhone(phone)) {
        showMessage("Phone must be 10 digits and start with 6, 7, 8 or 9");
        return;
    }

    // Save registration status
    try {
        localStorage.setItem("registrationCompleted", "true");
    } catch (error) {
        console.log("Unable to save registration status:", error);
    }

    // Hide form after successful registration
    showSuccess();
}

// 9. Check registration status after refresh
function checkRegistration() {

    try {
        let registered = localStorage.getItem("registrationCompleted");

        if (registered === "true") {
            showSuccess();
        }
    } catch (error) {
        console.log("Unable to check registration status:", error);
    }
}

// 10. Form submit event
document.getElementById("registrationForm")
    .addEventListener("submit", registerUser);

// Check stored registration status
checkRegistration();