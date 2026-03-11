const form = document.getElementById("contactForm");
const responseText = document.getElementById("response");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
        name: form[0].value,
        email: form[1].value,
        message: form[2].value
    };

    // Show loading state
    const submitBtn = form.querySelector('button');
    const originalText = submitBtn.innerText;
    submitBtn.innerText = "Sending...";
    submitBtn.disabled = true;

    try {
        const res = await fetch("http://localhost:5000/contact",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(data)
        });

        const result = await res.json();
        responseText.innerText = result.message;
        responseText.style.color = "#00d2ff"; // accent color
        form.reset();
    } catch (error) {
        console.error("Error submitting form:", error);
        responseText.innerText = "Error sending message. Please try again.";
        responseText.style.color = "#ff4d4d";
    } finally {
        submitBtn.innerText = originalText;
        submitBtn.disabled = false;
        
        // clear message after 5 seconds
        setTimeout(() => {
            responseText.innerText = "";
        }, 5000);
    }
});

// Scroll Reveal Animations
document.addEventListener("DOMContentLoaded", () => {
    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target); // only animate once
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));
});

// Theme Selector Logic
const themeSelector = document.getElementById('themeSelector');
const rootElement = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme) {
    if (savedTheme === 'dark') {
        rootElement.removeAttribute('data-theme');
    } else {
        rootElement.setAttribute('data-theme', savedTheme);
    }
    themeSelector.value = savedTheme;
}

// Handle theme change
themeSelector.addEventListener('change', (e) => {
    const selectedTheme = e.target.value;
    
    if (selectedTheme === 'dark') {
        rootElement.removeAttribute('data-theme'); // default theme is now dark
        localStorage.setItem('portfolio-theme', 'dark');
    } else {
        rootElement.setAttribute('data-theme', selectedTheme);
        localStorage.setItem('portfolio-theme', selectedTheme);
    }
});