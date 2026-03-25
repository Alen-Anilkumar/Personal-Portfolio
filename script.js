// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Loading Screen
window.addEventListener("load", () => {
    const tl = gsap.timeline();
    
    // Cinematic slow scale/fade
    gsap.fromTo(".logo-text", 
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1.05, duration: 2.8, ease: "power2.out" }
    );

    tl.to(".loader", {
        opacity: 0,
        yPercent: -5, // subtle drift upwards
        duration: 1.2,
        ease: "power3.inOut",
        delay: 2.5, // wait for load bar
        onComplete: () => {
            document.querySelector(".loader").style.display = "none";
        }
    })
    .fromTo(".hero-left .fade-up", {
        y: 50, opacity: 0
    }, {
        y: 0, opacity: 1,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out"
    }, "-=0.2")
    .fromTo(".hero-right .image-wrapper", {
        scale: 0.8, opacity: 0
    }, {
        scale: 1, opacity: 1,
        duration: 1.2,
        ease: "power3.out"
    }, "-=0.6")
    .fromTo(".floating-nav", {
        y: 100, opacity: 0
    }, {
        y: 0, opacity: 1,
        duration: 0.8,
        ease: "power3.out"
    }, "-=0.5");
});

// Custom Cursor
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

if (window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.1,
            ease: "power2.out"
        });
        gsap.to(cursorFollower, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.3,
            ease: "power2.out"
        });
    });

    // Hover effect on interactable elements
    const hoverElements = document.querySelectorAll('a, button, .glass-card, .btn, .hobby-item, .tool-badge, .timeline-item');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('hovering');
        });
        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('hovering');
        });
    });
}

// Parallax Hero Image
gsap.to(".hero-right", {
    y: 80,
    ease: "none",
    scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top",
        scrub: 1.5 // Added inertia scrub to mitigate scrolling lag
    }
});

// Scroll Animations for Section Titles
const revealText = document.querySelectorAll('.reveal-text');
revealText.forEach((text) => {
    gsap.fromTo(text, 
        { y: 30, opacity: 0 },
        {
            y: 0, opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
                trigger: text,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        }
    );
});

// Scroll Animations for Cards
const revealCards = document.querySelectorAll('.reveal-card');
revealCards.forEach((card) => {
    gsap.fromTo(card, 
        { y: 50, opacity: 0 },
        {
            y: 0, opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        }
    );
});

// Skill Bar Animation
const skillBars = document.querySelectorAll('.progress-fill');
skillBars.forEach(bar => {
    const widthSrc = bar.getAttribute('data-width');
    gsap.to(bar, {
        width: widthSrc,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
            trigger: bar.closest('.skills-card'),
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });
});

// Navigation Active State Tracking
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.floating-nav a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});
