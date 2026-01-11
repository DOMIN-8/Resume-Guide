document.addEventListener('DOMContentLoaded', () => {
    
    // Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Fade-in animation class injection
    const animatedElements = document.querySelectorAll('.card, .timeline-item, .verb-card, .advice-list li');
    
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        // Stagger delay slightly for grid items
        el.style.transitionDelay = `${(index % 3) * 0.1}s`;
        
        observer.observe(el);
    });

    // Add class to trigger animation when visible
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(styleSheet);


    // Glitch Effect Randomizer (Simple visual variance)
    const glitchText = document.querySelector('.glitch');
    if(glitchText) {
        setInterval(() => {
            const r1 = Math.random() * 10 - 5;
            const r2 = Math.random() * 10 - 5;
            glitchText.style.textShadow = `${r1}px 0 red, ${r2}px 0 blue`;
            
            setTimeout(() => {
                glitchText.style.textShadow = '0 0 20px rgba(255, 255, 255, 0.1)';
            }, 100);
        }, 3000);
    }

});
