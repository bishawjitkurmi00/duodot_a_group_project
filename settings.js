// DUODOT - SETTINGS

document.addEventListener("DOMContentLoaded", function () {

    const themeToggle = document.getElementById("themeToggle");
    const profileName = document.getElementById("profileName");
    const saveSettings = document.getElementById("saveSettings");

    // LOAD SAVED THEME
    const savedTheme = localStorage.getItem("adspirerTheme") || "light";

    document.body.classList.toggle(
        "dark-mode",
        savedTheme === "dark"
    );

    if (themeToggle) {
        themeToggle.checked = savedTheme === "dark";

        // CHANGE THEME
        themeToggle.addEventListener("change", function () {

            const isDark = themeToggle.checked;

            document.body.classList.toggle("dark-mode", isDark);

            localStorage.setItem(
                "adspirerTheme",
                isDark ? "dark" : "light"
            );

        });
    }

    // LOAD PROFILE NAME
    if (profileName) {
        profileName.value =
            localStorage.getItem("adspirerUserName") || "";
    }

    // SAVE PROFILE NAME
    if (saveSettings) {

        saveSettings.addEventListener("click", function () {

            if (!profileName) return;

            const name = profileName.value.trim();

            if (!name) {
                alert("Please enter your name.");
                return;
            }

            localStorage.setItem("adspirerUserName", name);

            alert("Settings saved successfully!");

        });
    }

});