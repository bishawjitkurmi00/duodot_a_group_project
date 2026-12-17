// DUODOT- MAIN JAVASCRIPT

document.addEventListener("DOMContentLoaded", function () {

    // 1. Highlight active navigation link
    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll("nav a, .sidebar a").forEach(link => {
        const href = link.getAttribute("href");

        if (href === currentPage) {
            link.classList.add("active");
        }
    });

    // 2. Display saved user name on dashboard
    const welcomeName = document.getElementById("welcomeName");
    const savedName = localStorage.getItem("adspirerUserName");

    if (welcomeName && savedName) {
        welcomeName.textContent = savedName;
    }

    // 3. Logout
    document.querySelectorAll("#logoutBtn, .logout-btn").forEach(button => {
        button.addEventListener("click", function () {
            sessionStorage.removeItem("adspirerLoggedIn");
            window.location.href = "login.html";
        });
    });

    // 4. FAQ expand/collapse
    document.querySelectorAll(".faq-question").forEach(question => {
        question.addEventListener("click", function () {
            const answer = this.nextElementSibling;

            if (answer) {
                answer.classList.toggle("show");
                this.classList.toggle("active");
            }
        });
    });

});