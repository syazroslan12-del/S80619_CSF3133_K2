// 1. AUTOMATIC SLIDESHOW FUNCTION
let slideIndex = 0;

function showSlides() {
    // Fixed class name from "slides" to "slide"
    let slides = document.getElementsByClassName("slide");
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }
    // Fixed array index (0-based)
    slides[slideIndex - 1].style.display = "block";
    // Fixed function reference (removed parentheses)
    setTimeout(showSlides, 3000);
}
showSlides();

// 2. VOLUNTEER PROGRESS BAR & RESET FUNCTION
let progress = 0;
const joinBtn = document.getElementById("join"); // Fixed ID casing
const resetBtn = document.getElementById("reset");
const bar = document.getElementById("bar");
const statusMsg = document.getElementById("status-msg");

joinBtn.addEventListener("click", function () {
    // Fixed condition so it stops at 100%
    if (progress < 100) {
        progress += 10;
        bar.style.width = progress + "%"; // Added '%' unit
        bar.textContent = progress + "%";  // Display percentage text
    }
    if (progress === 100) {
        statusMsg.textContent = "Registration full!";
        joinBtn.disabled = true; // Disable Join button
    }
});

resetBtn.addEventListener("click", function () {
    progress = 0;
    bar.style.width = "0%";
    bar.textContent = "0%";
    statusMsg.textContent = "";
    joinBtn.disabled = false; // Re-enable Join button
});

// 3. INDEPENDENT COLLAPSIBLE FAQ SECTIONS
const collapsibles = document.querySelectorAll(".collapsible"); // Fixed selector & used querySelectorAll

collapsibles.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const panel = this.nextElementSibling;
        // Fixed comparison operator (===)
        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});