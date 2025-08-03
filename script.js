// ✅ Wait until the whole page loads
document.addEventListener('DOMContentLoaded', function () {

    // ✅ Get the form and feedback area
    const form = document.getElementById('registration-form');
    const feedbackDiv = document.getElementById('form-feedback');

    // ✅ When the form is submitted
    form.addEventListener('submit', function (event) {
        event.preventDefault(); // Stop the page from refreshing

        // ✅ Get input values (remove extra spaces)
        const username = document.getElementById('username').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();

        // ✅ Variables to track validation
        let isValid = true;
        let messages = [];

        // ✅ Username must have at least 3 characters
        if (username.length < 3) {
            isValid = false;
            messages.push("Username must be at least 3 characters long.");
        }

        // ✅ Email must have "@" and "."
        if (!email.includes('@') || !email.includes('.')) {
            isValid = false;
            messages.push("Please enter a valid email address.");
        }

        // ✅ Password must have at least 8 characters
        if (password.length < 8) {
            isValid = false;
            messages.push("Password must be at least 8 characters long.");
        }

        // ✅ Show the feedback message
        feedbackDiv.style.display = "block";
        if (isValid) {
            feedbackDiv.textContent = "Registration successful!";
            feedbackDiv.style.color = "#28a745"; // green for success
        } else {
            feedbackDiv.innerHTML = messages.join("<br>");
            feedbackDiv.style.color = "#dc3545"; // red for errors
        }
    });
});
