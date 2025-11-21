 // ===============================
// LOGIN VALIDATION (uses your existing HTML IDs)
// ===============================

function validateLogin() {
    event.preventDefault(); // stop form from submitting

    const username = document.getElementById("uname").value.trim();
    const password = document.getElementById("pwd").value.trim();

    // Your chosen login credentials:
    const validUser = "admin";
    const validPass = "admin";

    if (username === validUser && password === validPass) {
        // SUCCESS → go to index.html
        window.location.href = "index.html";
    } else {
        // WRONG LOGIN → show modal
        const modal = document.querySelector(".modal");
        modal.style.display = "block";
    }
}

// Close modal button
function dismissModal() {
    const modal = document.querySelector(".modal");
    modal.style.display = "none";
}



// ===============================
// SIDEBAR TOGGLE (uses your existing HTML structure)
// ===============================

let navOpen = false;

function toggleNav() {

    const sidebar = document.querySelector(".nav-sidebar");
    const toggleBtn = document.querySelector(".btn-toggle-nav");
    const links = sidebar.querySelectorAll("ul li a, ul li span");
    const sidebarList = sidebar.querySelector("ul");

    navOpen = !navOpen;

    if (navOpen) {
        // sidebar width
        sidebar.style.width = "272px";

        // rotate toggle button
        toggleBtn.style.transform = "rotate(90deg)";
        toggleBtn.style.transition = "0.3s";

        // show text links
        sidebarList.style.visibility = "visible";
        links.forEach(link => {
            link.style.opacity = "1";
            link.style.transition = "0.5s";
        });

    } else {
        // collapse sidebar
        sidebar.style.width = "50px";

        // reset rotation
        toggleBtn.style.transform = "rotate(0deg)";

        // hide text links
        sidebarList.style.visibility = "hidden";
        links.forEach(link => {
            link.style.opacity = "0";
        });
    }
}
