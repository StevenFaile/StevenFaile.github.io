// Main navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Mobile menu toggle (if you add one later)
    const mobileMenuButton = document.querySelector('.mobile-menu-button');
    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', function() {
            const nav = document.querySelector('nav ul');
            nav.classList.toggle('active');
        });
    }

    // Add active class to current navigation item
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav ul li a').forEach(link => {
        const linkPage = link.getAttribute('href').split('/').pop() || 'index.html';
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });

    // Top bar bubbles: mark the bubble for the section in view as selected
    const miniLinks = Array.from(document.querySelectorAll('.mini-circles a[href^="#"]'));
    const miniSections = miniLinks
        .map(link => ({ link: link, el: document.querySelector(link.getAttribute('href')) }))
        .filter(item => item.el);

    // After a bubble is clicked, keep that bubble selected until the smooth scroll ends,
    // so the scroll position is not used to pick a neighbouring section.
    let clickedLink = null;
    let clickLockTimer = null;
    function releaseClickLock() {
        clickedLink = null;
        clearTimeout(clickLockTimer);
    }
    miniSections.forEach(item => {
        item.link.addEventListener('click', () => {
            clickedLink = item.link;
            clearTimeout(clickLockTimer);
            clickLockTimer = setTimeout(releaseClickLock, 2000);
            setActiveBubble();
        });
    });
    window.addEventListener('scrollend', releaseClickLock);

    function setActiveBubble() {
        if (clickedLink) {
            miniLinks.forEach(link => link.classList.toggle('is-active', link === clickedLink));
            return;
        }
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        const lineY = window.scrollY + window.innerHeight * 0.15;
        let current = null;
        let bestTop = -Infinity;
        miniSections.forEach(item => {
            const top = item.el.getBoundingClientRect().top + window.scrollY;
            if (top <= lineY && top > bestTop) {
                bestTop = top;
                current = item;
            }
        });
        if (atBottom && miniSections.length) {
            current = miniSections[miniSections.length - 1];
        }
        miniLinks.forEach(link => link.classList.toggle('is-active', current !== null && link === current.link));
    }

    let bubbleFrame = null;
    function queueActiveBubble() {
        if (bubbleFrame === null) {
            bubbleFrame = requestAnimationFrame(() => {
                bubbleFrame = null;
                setActiveBubble();
            });
        }
    }
    window.addEventListener('scroll', queueActiveBubble, { passive: true });
    window.addEventListener('resize', queueActiveBubble);
    setActiveBubble();

    // Project page specific functionality
    if (window.location.pathname.includes('projects/')) {
        // Add any project-specific JavaScript here
        console.log('Project page loaded');
    }
});

// Function to handle Power BI dashboard embedding
function embedPowerBIDashboard() {
    // This would be replaced with actual Power BI embedding code
    console.log('Power BI dashboard embedded');
}

// Initialize any additional components
document.addEventListener('DOMContentLoaded', embedPowerBIDashboard);
