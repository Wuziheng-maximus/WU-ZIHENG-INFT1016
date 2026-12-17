// Student: Maximus 525921
// Assignment 3 - JavaScript Functions
// All comments in this file are written in English.

// ==============================
// Run on page load
// ==============================
window.onload = function () {
    loadTheme();
    loadUsername();
    showDateTime();
    loadTodoList();
};

// ==============================
// Theme toggle with localStorage
// Uses the data-theme attribute on the <html> element
// ==============================

/**
 * Toggle between the light and dark theme.
 * The choice is saved in localStorage.
 */
function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";

    html.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
}

/**
 * Load the saved theme from localStorage on page load.
 */
function loadTheme() {
    const savedTheme = localStorage.getItem("theme");
    document.documentElement.setAttribute(
        "data-theme",
        savedTheme === "dark" ? "dark" : "light"
    );
}

// ==============================
// Username display and storage
// ==============================

/**
 * Read the username from the input, update the greeting heading,
 * and save the name in localStorage.
 */
function saveUsername() {
    const input = document.getElementById("usernameInput");
    const greeting = document.getElementById("greeting");
    if (!input || !greeting) return;

    const name = input.value.trim();
    if (name) {
        localStorage.setItem("user_name", name);
        greeting.textContent = "Hello, " + name + "!";
    }
}

/**
 * Load the saved username on page load, if one exists.
 */
function loadUsername() {
    const greeting = document.getElementById("greeting");
    const savedName = localStorage.getItem("user_name");

    if (greeting && savedName) {
        greeting.textContent = "Hello, " + savedName + "!";
    }
}

// ==============================
// Animal image switcher
// Updates the image, caption text and photo source link
// ==============================

/**
 * Shared helper: update the animal image, alt text,
 * caption and source link in one place.
 */
function showAnimal(imageSrc, altText, caption, sourceUrl, sourceText) {
    const img = document.getElementById("animalImg");
    const text = document.getElementById("animalText");
    const source = document.getElementById("animalSource");
    if (!img || !text || !source) return;

    img.src = imageSrc;
    img.alt = altText;
    text.textContent = caption;
    source.href = sourceUrl;
    source.textContent = sourceText;
}

/** Show the kangaroo image and information. */
function showKangaroo() {
    showAnimal(
        "assets/images.jpg",
        "Kangaroo in Australia",
        "This is a kangaroo, a marsupial native to Australia.",
        "https://www.pexels.com/photo/kangaroos-in-captivity-5840754/",
        "Kangaroo - Photo by Kaboompics"
    );
}

/** Show the koala image and information. */
function showKoala() {
    showAnimal(
        "assets/Koala_climbing_tree.jpg",
        "Koala climbing a tree",
        "This is a koala, an iconic Australian marsupial.",
        "https://www.pexels.com/photo/koala-on-tree-branch-34230/",
        "Koala - Photo from Pexels"
    );
}

// ==============================
// Current date and time
// ==============================

/** Show the current date and time in the page footer. */
function showDateTime() {
    const dateElement = document.getElementById("datetime");
    if (!dateElement) return;

    const now = new Date();
    dateElement.textContent = "Current date and time: " + now.toLocaleString();
}

// ==============================
// Todo list with password protection
// Note: this password check is for demonstration only.
// Real password protection must be done on a server.
// ==============================
const CORRECT_PASSWORD = "student123";

/**
 * Check the password and show the todo section if it is correct.
 */
function checkPassword() {
    const input = document.getElementById("passwordInput");
    const todoSection = document.getElementById("todoSection");
    if (!input || !todoSection) return;

    if (input.value === CORRECT_PASSWORD) {
        todoSection.style.display = "block";
        alert("Password correct. Welcome!");
        loadTodoList();
    } else {
        alert("Wrong password. Please try again.");
    }
}

/**
 * Create one todo list item with a Delete button.
 * Used by both addTodo() and loadTodoList().
 */
function createTodoItem(text) {
    const li = document.createElement("li");
    li.textContent = text;

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "delete-btn";
    delBtn.onclick = function () {
        li.remove();
    };

    li.appendChild(delBtn);
    return li;
}

/** Add a new item to the todo list. */
function addTodo() {
    const input = document.getElementById("todoInput");
    const list = document.getElementById("todoList");
    if (!input || !list) return;

    const text = input.value.trim();
    if (!text) return;

    list.appendChild(createTodoItem(text));
    input.value = "";
}

/** Save the todo list to localStorage as JSON. */
function saveTodoList() {
    const items = [];
    document.querySelectorAll("#todoList li").forEach(function (li) {
        items.push(li.firstChild.textContent.trim());
    });
    localStorage.setItem("todo_list", JSON.stringify(items));
    alert("List saved!");
}

/** Load the todo list from localStorage, if one was saved. */
function loadTodoList() {
    const list = document.getElementById("todoList");
    if (!list) return;

    const saved = localStorage.getItem("todo_list");
    if (!saved) return;

    const items = JSON.parse(saved);
    list.innerHTML = "";

    items.forEach(function (text) {
        list.appendChild(createTodoItem(text));
    });
}

