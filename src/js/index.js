// Main JavaScript file
console.log("Hello World");

// Utility functions
export function showAlert(message) {
  alert(message);
}

// DOM ready function
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM is ready!');
  
  // Add smooth scrolling to all links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });
});

// Example: Add a mobile menu toggle
export function initMobileMenu() {
  const menuButton = document.querySelector('[data-mobile-menu]');
  const mobileMenu = document.querySelector('[data-mobile-menu-items]');
  
  if (menuButton && mobileMenu) {
    menuButton.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }
}