document.addEventListener('DOMContentLoaded', function () {
    console.log('DOM fully loaded and parsed');

    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const themeToggle = document.getElementById('theme-toggle');
    const themeToggleIcon = document.getElementById('theme-toggle-icon');

    console.log('Theme toggle button:', themeToggle);
    console.log('Theme toggle icon:', themeToggleIcon);

    // Function to apply theme
    function applyTheme(theme) {
        console.log('Applying theme:', theme);
        const html = document.documentElement;
        if (theme === 'dark') {
            html.classList.add('dark');
            themeToggleIcon.classList.remove('fa-sun');
            themeToggleIcon.classList.add('fa-circle-half-stroke');
        } else {
            html.classList.remove('dark');
            themeToggleIcon.classList.remove('fa-circle-half-stroke');
            themeToggleIcon.classList.add('fa-sun');
        }
        localStorage.setItem('theme', theme);
        console.log('Theme applied. Current HTML classes:', html.className);
    }

    // Initialize theme on load
    const savedTheme = localStorage.getItem('theme') || 'dark'; // Default to dark if no preference
    console.log('Saved theme from localStorage:', savedTheme);
    applyTheme(savedTheme);

    // Toggle mobile menu
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // Theme toggle event listener
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            console.log('Theme toggle button clicked');
            const currentTheme = localStorage.getItem('theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            applyTheme(newTheme);
        });
    } else {
        console.error('Theme toggle button not found');
    }

    // ... (rest of the script)
});

// Style for the animations
const style = document.createElement('style');
style.innerHTML = `
    .animate-on-scroll {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.5s ease-out, transform 0.5s ease-out;
    }
    .is-visible {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);
