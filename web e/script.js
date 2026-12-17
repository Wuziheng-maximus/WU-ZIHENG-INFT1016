// Student: Maximus 525921
// Assignment 3 - JavaScript Functions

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
// Uses data-theme attribute on <html>
// ==============================

/**
 * Toggle between light and dark theme
 * Save choice to localStorage
 */
function toggleTheme() {
    const html = document.documentElement;
    let currentTheme = html.getAttribute("data-theme");

    if (currentTheme === "dark") {
        html.setAttribute("data-theme", "light");
        localStorage.setItem("theme", "light");
    } else {
        html.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");
    }
}

/**
 * Load saved theme from localStorage on page load
 */
function loadTheme() {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
    } else {
        document.documentElement.setAttribute("data-theme", "light");
    }
}

// ==============================
// Username display and storage
// ==============================

/**
 * Get username from input and update heading
 * Save to localStorage
 */
function saveUsername() {
    const input = document.getElementById("usernameInput");
    const name = input.value.trim();
    const greeting = document.getElementById("greeting");

    if (name) {
        localStorage.setItem("user_name", name);
        greeting.textContent = "Hello, " + name + "!";
    }
}

/**
 * Load saved username on page load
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
// Matches local file names in assets folder
// Updates image, caption text and source link
// ==============================

function showKangaroo() {
    document.getElementById("animalImg").src = "assets/images.jpg";
    document.getElementById("animalImg").alt = "Kangaroo";
    document.getElementById("animalText").textContent = "This is a kangaroo, native to Australia.";
    document.getElementById("animalSource").href = "https://www.pexels.com/photo/kangaroos-in-captivity-5840754/";
    document.getElementById("animalSource").textContent = "Kangaroo - Photo by Kaboompics";
}

function showKoala() {
    document.getElementById("animalImg").src = "assets/Koala_climbing_tree.jpg";
    document.getElementById("animalImg").alt = "Koala";
    document.getElementById("animalText").textContent = "This is a koala, an iconic Australian marsupial.";
    document.getElementById("animalSource").href = "https://www.pexels.com/photo/koala-on-tree-branch-34230/";
    document.getElementById("animalSource").textContent = "Koala - Photo from Pexels";
}

// ==============================
// Current date and time
// ==============================

function showDateTime() {
    const dateElement = document.getElementById("datetime");
    if (!dateElement) return;

    const now = new Date();
    dateElement.textContent = "Current date and time: " + now.toLocaleString();
}

// ==============================
// Todo List with password protection
// ==============================
const CORRECT_PASSWORD = "student123";

/**
 * Check password and show todo section if correct
 */
function checkPassword() {
    const input = document.getElementById("passwordInput");
    const todoSection = document.getElementById("todoSection");

    if (input.value === CORRECT_PASSWORD) {
        todoSection.style.display = "block";
        alert("Password correct. Welcome!");
        loadTodoList();
    } else {
        alert("Wrong password. Please try again.");
    }
}

/**
 * Add a new item to the todo list
 */
function addTodo() {
    const input = document.getElementById("todoInput");
    const text = input.value.trim();
    if (!text) return;

    const list = document.getElementById("todoList");
    const li = document.createElement("li");
    li.textContent = text;

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "delete-btn";
    delBtn.onclick = function () {
        li.remove();
    };

    li.appendChild(delBtn);
    list.appendChild(li);
    input.value = "";
}

/**
 * Save todo list to localStorage
 */
function saveTodoList() {
    const items = [];
    document.querySelectorAll("#todoList li").forEach(function (li) {
        items.push(li.firstChild.textContent.trim());
    });
    localStorage.setItem("todo_list", JSON.stringify(items));
    alert("List saved!");
}

/**
 * Load todo list from localStorage
 */
function loadTodoList() {
    const list = document.getElementById("todoList");
    if (!list) return;

    const saved = localStorage.getItem("todo_list");
    if (!saved) return;

    const items = JSON.parse(saved);
    list.innerHTML = "";

    items.forEach(function (text) {
        const li = document.createElement("li");
        li.textContent = text;

        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.className = "delete-btn";
        delBtn.onclick = function () {
            li.remove();
        };

        li.appendChild(delBtn);
        list.appendChild(li);
    });
}
