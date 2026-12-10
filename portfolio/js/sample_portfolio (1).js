// Portfolio interactions
document.addEventListener("DOMContentLoaded", () => {
    // Automatically update the footer year if an element uses this ID.
    const year = document.getElementById("current-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }
});