// main.js - Core UI Logic, Custom Cursor, and API Integration

document.addEventListener("DOMContentLoaded", () => {
    
    // --------------------------------------------------------
    // Custom Cursor tracking
    // --------------------------------------------------------
    const cursor = document.querySelector(".cursor");

    document.addEventListener("mousemove", (e) => {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
    });

    const hoverElements = document.querySelectorAll("a, button, .glitch-hover, input, textarea");
    hoverElements.forEach((el) => {
        el.addEventListener("mouseenter", () => cursor.classList.add("active"));
        el.addEventListener("mouseleave", () => cursor.classList.remove("active"));
    });

    // --------------------------------------------------------
    // Mobile Hamburger Menu
    // --------------------------------------------------------
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");

    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
    
    // Close nav on click
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });



    // --------------------------------------------------------
    // Handle Contact Form Submission
    // --------------------------------------------------------
    const contactForm = document.getElementById("contact-form");
    const statusDiv = document.getElementById("form-status");

    contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;
        
        statusDiv.innerHTML = '<span style="color:var(--secondary-neon)">Transmitting data...</span>';

        try {
            const response = await fetch("http://localhost:5000/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name, email, message })
            });

            if (!response.ok) {
                throw new Error("Transmission failed");
            }

            const data = await response.json();
            statusDiv.innerHTML = `<span style="color:var(--primary-neon)">> ${data.message}</span>`;
            contactForm.reset();

        } catch (error) {
            statusDiv.innerHTML = `<span style="color:red">> ERROR: Backend server unreachable. Transmission failed.</span>`;
        }
    });

});
