document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Navigation Scroll
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        nav.classList.toggle('scrolled', window.scrollY > 50);
    });

    // 2. Reveal Elements on Scroll (Intersection Observer)
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                
                // If it's a stat box, trigger the underline animation [cite: 102]
                if (entry.target.classList.contains('stat-box')) {
                    entry.target.classList.add('active');
                }
            }
        });
    }, revealOptions);

    // Apply to cards and tech items
    document.querySelectorAll('.card, .tech-item, .stat-box').forEach(el => {
        observer.observe(el);
    });

    // 3. Smooth Counter Animation for Carbon Impact [cite: 72]
    window.calculateImpact = function() {
        const km = document.getElementById('kmInput').value;
        const targetCO2 = (km / 100) * 120;
        const targetCredits = targetCO2 * 25;

        animateValue("co2Val", 0, targetCO2, 1000);
        animateValue("creditsVal", 0, targetCredits, 1000, "$");
    };

    function animateValue(id, start, end, duration, prefix = "") {
        const obj = document.getElementById(id);
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const current = Math.floor(progress * (end - start) + start);
            obj.innerHTML = prefix + current.toLocaleString();
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
});

// Add a subtle effect when the user finishes typing in the textarea
document.getElementById('projectNotes').addEventListener('blur', function() {
    if(this.value.length > 0) {
        this.style.borderColor = 'var(--lumina-yellow)';
        this.style.background = 'rgba(255, 238, 0, 0.02)';
    }
});