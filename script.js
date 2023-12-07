document.addEventListener('DOMContentLoaded', () => {

    // --- CONTROLE DA NAVBAR AO ROLAR A PÁGINA ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- ANIMAÇÃO DE 'SCROLL REVEAL' ---
    const revealElements = document.querySelectorAll(".section-reveal");

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target); // Anima apenas uma vez
            }
        });
    }, {
        threshold: 0.15 // Ativa quando 15% do elemento está visível
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
});