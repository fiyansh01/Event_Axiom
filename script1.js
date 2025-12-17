script1.jsdocument.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('nav');
    const navToggle = document.querySelector('.mobile-nav-toggle');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            const visibility = nav.style.display === 'flex' ? 'none' : 'flex';
            nav.style.display = visibility;
            
            const isExpanded = navToggle.getAttribute('aria-expanded') === 'true' || false;
            navToggle.setAttribute('aria-expanded', !isExpanded);
        });
    }

    // Simple scroll interaction for header on larger screens
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.style.backgroundColor = 'rgba(31, 41, 51, 0.95)'; // Slightly lighter/transparent when scrolled
            } else {
                header.style.backgroundColor = 'var(--color-secondary)';
            }
        });
    }
});