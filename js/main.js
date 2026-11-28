// Light scroll reveal animation using IntersectionObserver
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('[data-reveal]');
    if (!sections.length) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const showImmediately = (el) => {
        el.classList.remove('opacity-0', 'translate-y-4', 'transition', 'duration-700');
        el.classList.add('opacity-100', 'translate-y-0');
    };

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        sections.forEach(showImmediately);
        return;
    }

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.remove('opacity-0', 'translate-y-4');
                entry.target.classList.add('opacity-100', 'translate-y-0');
                obs.unobserve(entry.target);
            });
        },
        { threshold: 0.1 }
    );

    sections.forEach((section) => observer.observe(section));
});
