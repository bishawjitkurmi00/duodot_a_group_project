// DUODOT - LOGIN AND SIGNUP

document.addEventListener("DOMContentLoaded", function () {

    // SIGNUP FORM
    const signupForm = document.getElementById("signupForm");

    if (signupForm) {
        signupForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("signupName").value.trim();
            const email = document.getElementById("signupEmail").value.trim();

            const password = document.getElementById("signupPassword").value;
            const confirmPassword = document.getElementById("confirmPassword");

            if (!name || !email || !password) {
                alert("Please fill in all fields.");
                return;
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                alert("Please enter a valid email address.");
                return;
            }

            if (password.length < 6) {
                alert("Password must contain at least 6 characters.");
                return;
            }

            if (confirmPassword &&
                password !== confirmPassword.value) {
                alert("Passwords do not match.");
                return;
            }

            // Save demo profile only, not the password
            localStorage.setItem("adspirerUserName", name);
            localStorage.setItem("adspirerUserEmail", email);

            alert("Demo signup successful!");
            window.location.href = "login.html";
        });
    }

    // LOGIN FORM
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const email = document.getElementById("loginEmail").value.trim();
            const password = document.getElementById("loginPassword").value;

            const savedEmail = localStorage.getItem("adspirerUserEmail");

            if (!email || !password) {
                alert("Please enter your email and password.");
                return;
            }

            if (email !== savedEmail) {
                alert("Please sign up with this email first.");
                return;
            }

            // Demo-only login check; no real password authentication
            sessionStorage.setItem("adspirerLoggedIn", "true");

            alert("Demo login successful!");
            window.location.href = "dashboard.html";
        });
    }

});