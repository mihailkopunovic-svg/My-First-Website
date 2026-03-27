document.getElementById("login").onclick = function() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    // Check if the email is valid and a Gmail
    if (!isValidGmail(email)) {
        alert("Please enter a valid Gmail address!");
        return;
    }

    // Check password is at least 6 characters
    if (!isValidPassword(password)) {
        alert("Password must be at least 6 characters!");
        return;
    }

    // ✅ If valid Gmail and password, go to page2.html
    window.location.href = "../Page2FrontEnd/page2.html";
};

// Function to check for valid Gmail
function isValidGmail(email) {
    // Basic email format + ends with @gmail.com
    return /^[^\s@]+@gmail\.com$/.test(email);
}

// Function to check password length
function isValidPassword(password) {
    return password.length >= 6;
}