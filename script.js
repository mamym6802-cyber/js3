/**
 * PORTFOLIO TACKO MBAYE - SCRIPT GLOBAL
 */

// 1. CONFIGURATION DE L'EFFET MACHINE À ÉCRIRE (TYPEWRITER)
const typewriterElement = document.querySelector(".typewriter-text");
const phrases = [
    "Designer Web", 
    "Développeur FullStack", 
    "Freelance", 
    "Passionné de Tech"
];

let phraseIndex = 0;
let characterIndex = 0;
let isDeleting = false;
let typeSpeed = 150;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        // Supprime un caractère
        typewriterElement.textContent = currentPhrase.substring(0, characterIndex - 1);
        characterIndex--;
        typeSpeed = 80; 
    } else {
        // Ajoute un caractère
        typewriterElement.textContent = currentPhrase.substring(0, characterIndex + 1);
        characterIndex++;
        typeSpeed = 150; 
    }

    // Gestion de la logique de pause et de changement de mot
    if (!isDeleting && characterIndex === currentPhrase.length) {
        isDeleting = true;
        typeSpeed = 2000; // Pause à la fin du mot
    } else if (isDeleting && characterIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500; // Petite pause avant de recommencer
    }

    setTimeout(typeEffect, typeSpeed);
}

// 2. GESTION DU MENU MOBILE
const dropdownMenu = document.querySelector(".dropdown");

function hamburg() {
    dropdownMenu.classList.add("active");
}

function cancel() {
    dropdownMenu.classList.remove("active");
}

// 3. DÉFILEMENT FLUIDE (SMOOTH SCROLL) ET AUTO-FERMETURE DU MENU
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        
        // Si c'est juste "#", on ne fait rien
        if (targetId === "#") return;

        e.preventDefault();
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            // Fermer le menu mobile si ouvert
            cancel();

            // Calculer la position avec un décalage pour le menu fixe (70px)
            const offsetTop = targetElement.offsetTop - 70;

            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// 4. INITIALISATION AU CHARGEMENT DE LA PAGE
document.addEventListener("DOMContentLoaded", () => {
    // Lancer l'effet machine à écrire
    if (typewriterElement) {
        typeEffect();
    }

    // Initialisation de AOS (Animations au scroll)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            easing: 'ease-in-out'
        });
    }
});

// 5. EFFET DE NAVIGATION (CHANGEMENT DE STYLE AU SCROLL)
window.addEventListener("scroll", () => {
    const nav = document.querySelector("nav");
    if (window.scrollY > 50) {
        nav.style.padding = "10px 8%";
        nav.style.background = "rgba(255, 255, 255, 0.98)";
        nav.style.boxShadow = "0 4px 20px rgba(0,0,0,0.1)";
    } else {
        nav.style.padding = "15px 8%";
        nav.style.background = "rgba(255, 255, 255, 0.95)";
        nav.style.boxShadow = "none";
    }
});