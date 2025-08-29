// Hamburger Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    });
}

// Settings Page Interactions
const settingsMenuItems = document.querySelectorAll('.settings-menu li');
const settingsSections = document.querySelectorAll('.settings-section');

if (settingsMenuItems.length > 0) {
    settingsMenuItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            // Remove active class from all menu items
            settingsMenuItems.forEach(menuItem => menuItem.classList.remove('active'));
            
            // Add active class to clicked menu item
            item.classList.add('active');
            
            // Hide all sections
            settingsSections.forEach(section => section.style.display = 'none');
            
            // Show corresponding section
            if (settingsSections[index]) {
                settingsSections[index].style.display = 'block';
            }
        });
    });
}

// Theme Toggle
const themeButtons = document.querySelectorAll('.theme-btn');
if (themeButtons.length > 0) {
    themeButtons.forEach(button => {
        button.addEventListener('click', () => {
            themeButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Here you would typically implement the actual theme change
            if (button.classList.contains('dark-theme')) {
                document.body.classList.add('dark-mode');
            } else {
                document.body.classList.remove('dark-mode');
            }
        });
    });
}

// Form Submissions
const loginForm = document.querySelector('.login-form');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Here you would typically handle the login logic
        alert('Login functionality would be implemented here');
    });
}

// Social Login Buttons
const googleLogin = document.querySelector('.google-login');
const appleLogin = document.querySelector('.apple-login');

if (googleLogin) {
    googleLogin.addEventListener('click', () => {
        alert('Google login would be implemented here');
    });
}

if (appleLogin) {
    appleLogin.addEventListener('click', () => {
        alert('Apple login would be implemented here');
    });
}

// Search Functionality
const searchForm = document.querySelector('.search-bar');
if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const searchInput = searchForm.querySelector('input');
        if (searchInput.value.trim()) {
            // Here you would typically handle the search logic
            alert(`Search functionality would be implemented for: ${searchInput.value}`);
        }
    });
} 