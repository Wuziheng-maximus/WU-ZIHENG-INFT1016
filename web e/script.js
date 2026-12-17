// Student: Maximus 525921
// Assignment 3 - Web Page JavaScript

// Run all initialisation when the page finishes loading
window.onload = function () {
    loadTheme();
    loadUserName();
};

// =============================================
// Theme toggle function with localStorage
// =============================================

/**
 * Toggle between light and dark theme
 * Save the user's choice to localStorage
 */
function toggleTheme() {
    // add or remove the darktheme class on the body
    document.body.classList.toggle("darktheme");

    // check current state and save to localStorage
    let isDarkMode = document.body.classList.contains("darktheme");
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
}

/**
 * Load saved theme from localStorage on page load
 */
function loadTheme() {
    let savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("darktheme");
    }
}

// =============================================
// Username function with localStorage
// =============================================

/**
 * Ask user for name and save it to localStorage
 * New name overrides the previous saved name
 */
function changeName() {
    let userName = prompt("Enter your name:");

    // only save if user enters a valid name
    if (userName && userName.trim() !== "") {
        userName = userName.trim();
        localStorage.setItem("user_name", userName);
        document.getElementById("greeting").textContent = "Hello, " + userName;
    }
}

/**
 * Load saved username from localStorage on page load
 * Show the name in a prominent heading
 */
function loadUserName() {
    let savedName = localStorage.getItem("user_name");
    if (savedName) {
        document.getElementById("greeting").textContent = "Hello, " + savedName;
    }
}

// =============================================
// Animal image switcher
// =============================================

/**
 * Show kangaroo image and update caption text
 * Uses the img element and p element in HTML
 */
function showKangaroo() {
    document.getElementById("animalImg").src = "assets/images.jpg";
    document.getElementById("animalImg").alt = "Kangaroo";
    document.getElementById("animalText").textContent = "This is a kangaroo";
}

/**
 * Show koala image and update caption text
 * Uses the img element and p element in HTML
 */
function showKoala() {
    document.getElementById("animalImg").src = "assets/Koala_climbing_tree.jpg";
    document.getElementById("animalImg").alt = "Koala";
    document.getElementById("animalText").textContent = "This is a koala";
}
