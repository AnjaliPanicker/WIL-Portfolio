// Contact Form Handler
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const message = formData.get("message").trim();
    
    // Basic validation
    if(name && email && message) {
        // Show success message
        formStatus.textContent = "Thank you! Your message has been sent successfully.";
        formStatus.style.color = "#2b8a3e";
        formStatus.style.backgroundColor = "#d3f9d8";
        formStatus.style.border = "1px solid #69db7c";
        
        // In a real application, you would send data to a server here
        console.log("Form submitted:", { name, email, message });
        
        // Reset form
        contactForm.reset();
        
        // Clear status message after 5 seconds
        setTimeout(() => {
            formStatus.textContent = "";
            formStatus.style.backgroundColor = "transparent";
            formStatus.style.border = "none";
        }, 5000);
    } else {
        // Show error message
        formStatus.textContent = "Please fill in all required fields.";
        formStatus.style.color = "#c92a2a";
        formStatus.style.backgroundColor = "#ffe3e3";
        formStatus.style.border = "1px solid #ff8787";
    }
});

// Timeline Card Animation
const timelineCards = document.querySelectorAll(".timeline-card");

const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add("visible");
            // Add staggered animation delay
            const index = Array.from(timelineCards).indexOf(entry.target);
            entry.target.style.animationDelay = `${index * 0.1}s`;
        }
    });
}, observerOptions);

// Observe each timeline card
timelineCards.forEach(card => {
    observer.observe(card);
});

// Add hover effect for cards
timelineCards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-8px)";
    });
    
    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0)";
    });
});

// Add smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Form input validation styling
const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');

formInputs.forEach(input => {
    // Add focus effect
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'translateY(-2px)';
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'translateY(0)';
        
        // Validate on blur
        if(this.value.trim() === '' && this.hasAttribute('required')) {
            this.style.borderColor = '#ff8787';
        } else {
            this.style.borderColor = '#4C6EF5';
        }
    });
});

// Initialize with some cards already visible
window.addEventListener('load', () => {
    // Make first few cards immediately visible
    const initialCards = Array.from(timelineCards).slice(0, 3);
    initialCards.forEach(card => {
        card.classList.add("visible");
    });
});