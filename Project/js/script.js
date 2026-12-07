// Navbar var
const header = document.getElementById("header");

// HTML header which is the navbar
header.innerHTML = `
    <nav>
        <a href="index.html">Retro Collection</a>

        <button id="menu-toggle" aria-label="Toggle navigation">
            ☰
        </button>
        <ul id="nav-menu">
        
            <li><a href="index.html">Home</a></li>
            <li><a href="about.html">About</a></li>
            <li><a href="shop.html">Shop</a></li>
            <li><a href="contact.html">Contact</a></li>
        </ul>
    </nav>
`;

// Global Footer ig
const footer = document.getElementById("footer");

// Simple, adds this to every page with id="footer"
footer.innerHTML = `
    <p>&copy; 2026 Retro Collection. All rights reserved.</p>
`;

// Menu toggle hamborgor thing for navbar
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", function() {

    // If the navmenu is open, close it. If it's closed, open it.
    if (navMenu.classList.contains("active")) {
        navMenu.classList.remove("active");
    } else {
        navMenu.classList.add("active");
    }

});