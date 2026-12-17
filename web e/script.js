// Student: Maximus 525921

// Run on page load: load saved theme and saved username
window.onload = function () {
    loadTheme();
    loadUserName();
};

// Save and load theme with localStorage
function toggleTheme() {
    document.body.classList.toggle("darktheme");
    let isDark = document.body.classList.contains("darktheme");
    localStorage.setItem("theme", isDark ? "dark" : "light");
}

function loadTheme() {
    let savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("darktheme");
    }
}

// Save and load username with localStorage
function changeName() {
    let name = prompt("Enter your name:");
    if (name) {
        localStorage.setItem("user_name", name);
        document.getElementById("greeting").innerText = "Hello, " + name;
    }
}

function loadUserName() {
    let savedName = localStorage.getItem("user_name");
    if (savedName) {
        document.getElementById("greeting").innerText = "Hello, " + savedName;
    }
}

// Animal buttons — matched with your actual file names
function showKangaroo() {
    document.getElementById("animalImg").src = "assets/images.jpg";
    document.getElementById("animalText").innerText = "This is a kangaroo";
}

function showKoala() {
    document.getElementById("animalImg").src = "assets/Koala_climbing_tree.jpg";
    document.getElementById("animalText").innerText = "This is a koala";
}
