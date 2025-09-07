// Mobile Navigation Toggle
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');
const navLinks = document.querySelectorAll('.nav-links li');

if (burger && nav) {
    burger.addEventListener('click', () => {
        // Toggle Navigation
        nav.classList.toggle('active');
        
        // Toggle Burger Animation
        burger.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
if (navLinks.length > 0) {
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            burger.classList.remove('active');
        });
    });
}

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Shopping Cart Functionality
let cartCount = 0;
const cartCountElement = document.querySelector('.cart-count');
const addToCartButtons = document.querySelectorAll('.add-to-cart');

addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        cartCount++;
        if (cartCountElement) {
            cartCountElement.textContent = cartCount;
        }
        
        // Add animation effect
        button.textContent = 'Добавлено!';
        button.style.backgroundColor = '#4CAF50';
        
        setTimeout(() => {
            button.textContent = 'В корзину';
            button.style.backgroundColor = '';
        }, 2000);
        
        // Show notification
        showNotification(`Товар "${button.dataset.product}" добавлен в корзину!`);
    });
});

// Show notification function
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.position = 'fixed';
    notification.style.bottom = '20px';
    notification.style.right = '20px';
    notification.style.backgroundColor = '#4CAF50';
    notification.style.color = 'white';
    notification.style.padding = '15px 20px';
    notification.style.borderRadius = '5px';
    notification.style.zIndex = '10000';
    notification.style.boxShadow = '0 5px 15px rgba(0,0,0,0.3)';
    notification.style.opacity = '0';
    notification.style.transition = 'opacity 0.3s ease';
    
    document.body.appendChild(notification);
    
    // Fade in
    setTimeout(() => {
        notification.style.opacity = '1';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Form Submission
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = contactForm.querySelector('input[type="text"]').value;
        const telegram = contactForm.querySelector('input[type="text"]:nth-child(2)').value;
        const product = contactForm.querySelector('select').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Show success message
        alert(`Спасибо, ${name}! Ваш запрос отправлен. Я свяжусь с вами через Telegram (@SNEKxEXCC24) в ближайшее время.`);
        
        // Reset form
        contactForm.reset();
    });
}

// Animate elements when they come into view
const animateElements = document.querySelectorAll('.animate-fade-in-up, .animate-fade-in-up-delay, .animate-fade-in-up-delay-2');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

animateElements.forEach(element => {
    element.style.animationPlayState = 'paused';
    observer.observe(element);
});

// Animate skill bars when skills section comes into view
const skillsSection = document.querySelector('.skills');
const skillBars = document.querySelectorAll('.progress-bar');

if (skillsSection && skillBars.length > 0) {
    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Skill bars are already animated with CSS, but we can ensure they trigger
                skillBars.forEach(bar => {
                    // Force reflow to restart animation
                    bar.style.animation = 'none';
                    setTimeout(() => {
                        bar.style.animation = '';
                    }, 10);
                });
                skillsObserver.unobserve(skillsSection);
            }
        });
    }, {
        threshold: 0.5
    });
    
    skillsObserver.observe(skillsSection);
}

// Add typing effect to code animation
const codeElement = document.querySelector('.code-animation code');
if (codeElement) {
    const codeText = codeElement.textContent;
    codeElement.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < codeText.length) {
            codeElement.textContent += codeText.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    };
    
    // Delay typing effect until element is visible
    const codeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(typeWriter, 1000);
                codeObserver.unobserve(codeElement);
            }
        });
    });
    
    codeObserver.observe(codeElement);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Set initial cart count
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
    }
});