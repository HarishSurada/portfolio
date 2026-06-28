/**
 * ==========================================================================
 * FUTURISTIC PORTFOLIO APPLICATION LOGIC ENGINE
 * Core architecture built using pure Vanilla JS and optimized GSAP layers.
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
    
    // 1. SYSTEM INITIALIZATION & PRELOADER DESTRUCTION
    const preloader = document.getElementById("preloader");
    window.addEventListener("load", () => {
        gsap.to(preloader, {
            opacity: 0,
            duration: 0.6,
            onComplete: () => {
                preloader.style.display = "none";
                triggerHeroAnimations();
            }
        });
    });

    // 2. INTERACTIVE CUSTOM CURSOR MOUSE ENGINE
    const cursor = document.querySelector(".custom-cursor");
    const cursorGlow = document.querySelector(".cursor-glow");

    document.addEventListener("mousemove", (e) => {
        gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.05 });
        gsap.to(cursorGlow, { x: e.clientX, y: e.clientY, duration: 0.2 });
    });

    // Ripple click structural execution mechanics
    document.addEventListener("click", (e) => {
        let ripple = document.createElement("div");
        ripple.className = "click-ripple";
        ripple.style.left = `${e.clientX}px`;
        ripple.style.top = `${e.clientY}px`;
        document.body.appendChild(ripple);
        
        // Match style dynamically inline to keep CSS clean
        ripple.style.position = "fixed";
        ripple.style.width = "2px";
        ripple.style.height = "2px";
        ripple.style.border = "2px solid var(--neon-accent)";
        ripple.style.borderRadius = "50%";
        ripple.style.pointerEvents = "none";
        ripple.style.transform = "translate(-50%, -50%)";
        ripple.style.zIndex = "10001";

        gsap.to(ripple, {
            width: 60,
            height: 60,
            opacity: 0,
            duration: 0.5,
            onComplete: () => ripple.remove()
        });
    });

    // 3. SCROLL SYSTEMS MANAGEMENT (NAVBAR STABILIZATION & PROGRESS VALUE)
    const navbar = document.getElementById("navbar");
    const backToTop = document.getElementById("back-to-top");
    const scrollProgress = document.getElementById("scroll-progress");

    window.addEventListener("scroll", () => {
        const totalScrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const currentScrollPosition = window.scrollY;
        
        // Progress display updating metric
        if (totalScrollHeight > 0) {
            const percentageScrolled = (currentScrollPosition / totalScrollHeight) * 100;
            scrollProgress.style.width = `${percentageScrolled}%`;
        }

        // Navbar scrolling modification threshold
        if (currentScrollPosition > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

        // Back-to-top trigger visualization parameters
        if (currentScrollPosition > 400) {
            backToTop.classList.add("visible");
        } else {
            backToTop.classList.remove("visible");
        }

        spyNavigationLinks();
    });

    // Navigation tracker active binding pipeline
    const navItems = document.querySelectorAll(".nav-item");
    const structuralSections = document.querySelectorAll("section");

    function spyNavigationLinks() {
        let currentActiveSectionId = "";
        structuralSections.forEach((section) => {
            const sectionOffsetTop = section.offsetTop - 120;
            if (window.scrollY >= sectionOffsetTop) {
                currentActiveSectionId = section.getAttribute("id");
            }
        });

        navItems.forEach((item) => {
            item.classList.remove("active");
            if (item.getAttribute("href") === `#${currentActiveSectionId}`) {
                item.classList.add("active");
            }
        });
    }

    // Mobile Navigation Drawer Switch Control
    const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
    const navLinksContainer = document.querySelector(".nav-links");

    mobileMenuBtn.addEventListener("click", () => {
        navLinksContainer.classList.toggle("mobile-open");
        const isClosed = mobileMenuBtn.innerHTML.includes("bars");
        mobileMenuBtn.innerHTML = isClosed ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });

    // Collapse mobile panel layout automatically upon link interaction
    document.querySelectorAll(".nav-item").forEach(link => {
        link.addEventListener("click", () => {
            navLinksContainer.classList.remove("mobile-open");
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });

    // 4. THEME CONTROLLER MODULE (DARK MODE TO LIGHT MODE SPEC)
    const themeToggleBtn = document.getElementById("theme-toggle");
    themeToggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("light-theme");
        const moonIcon = themeToggleBtn.querySelector("i");
        if (document.body.classList.contains("light-theme")) {
            moonIcon.className = "fas fa-sun";
        } else {
            moonIcon.className = "fas fa-moon";
        }
    });

    // 5. ANIMATED HERO SECTION TYPING ENGINE
    const typingSpanTarget = document.getElementById("typing-text");
    const titlesArray = ["Software Engineer Fresher", "Java Developer", "Full Stack Developer"];
    let titlesArrayIndex = 0;
    let charactersIndex = 0;
    let isDeletingSequence = false;

    function executeTypingPattern() {
        const fullCurrentString = titlesArray[titlesArrayIndex];
        
        if (isDeletingSequence) {
            typingSpanTarget.textContent = fullCurrentString.substring(0, charactersIndex - 1);
            charactersIndex--;
        } else {
            typingSpanTarget.textContent = fullCurrentString.substring(0, charactersIndex + 1);
            charactersIndex++;
        }

        let standardTypingDelaySpeed = isDeletingSequence ? 50 : 120;

        if (!isDeletingSequence && charactersIndex === fullCurrentString.length) {
            standardTypingDelaySpeed = 2000; // Pause at end of text word block
            isDeletingSequence = true;
        } else if (isDeletingSequence && charactersIndex === 0) {
            isDeletingSequence = false;
            titlesArrayIndex = (titlesArrayIndex + 1) % titlesArray.length;
            standardTypingDelaySpeed = 400; // Breath cycle duration index
        }

        setTimeout(executeTypingPattern, standardTypingDelaySpeed);
    }
    setTimeout(executeTypingPattern, 1000);

    // 6. UI INTERACTION MECHANICS: 3D MANUAL FLIP LOGIC BINDINGS
    // Flip Card Action for About Section
    const aboutCardElement = document.getElementById("about-card");
    aboutCardElement.addEventListener("click", () => {
        aboutCardElement.classList.toggle("is-flipped");
    });

    // Flip Card Action for Interactive Click Elements (Skills, Education, Projects, Certificates)
    const elementSelectorsList = [".skill-card-inner", ".timeline-inner-card", ".project-inner", ".cert-inner"];
    elementSelectorsList.forEach(selectorString => {
        document.querySelectorAll(selectorString).forEach(elementCard => {
            elementCard.addEventListener("click", (e) => {
                // Ignore flip operation logic if clicking target anchors explicitly
                if(e.target.tagName.toLowerCase() !== 'a' && e.target.parentElement.tagName.toLowerCase() !== 'a'){
                    elementCard.classList.toggle("is-flipped");
                }
            });
        });
    });

    // 7. ADVANCED CORE GSAP ENTERPRISE SCROLL REVEAL TRIGGERS
    function triggerHeroAnimations() {
        gsap.from(".hero-welcome", { opacity: 0, y: -20, duration: 0.6, ease: "power2.out" });
        gsap.from(".hero-name", { opacity: 0, x: -50, duration: 0.8, delay: 0.2, ease: "power3.out" });
        gsap.from(".hero-title", { opacity: 0, x: -30, duration: 0.7, delay: 0.4, ease: "power2.out" });
        gsap.from(".hero-intro", { opacity: 0, y: 20, duration: 0.7, delay: 0.6, ease: "power2.out" });
        gsap.from(".hero-buttons", { opacity: 0, y: 30, duration: 0.6, delay: 0.8, ease: "back.out(1.7)" });
        gsap.from(".hero-socials .social-icon", { opacity: 0, scale: 0.5, duration: 0.5, delay: 1, stagger: 0.15, ease: "back.out(2)" });
        gsap.from(".image-wrapper-glow", { opacity: 0, scale: 0.8, duration: 1, delay: 0.5, ease: "elastic.out(1, 0.5)" });
    }

    // Scroll Trigger Framework Bindings for Sections, Timelines, & Dynamic Elements
    if (typeof ScrollTrigger !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);

        // General Fade System for Standard Structural Headers
        document.querySelectorAll(".section-heading").forEach(headingElement => {
            gsap.from(headingElement, {
                scrollTrigger: {
                    trigger: headingElement,
                    start: "top 85%",
                    toggleActions: "play none none none"
                },
                opacity: 0,
                y: 40,
                duration: 0.8,
                ease: "power2.out"
            });
        });

        // Trigger Progression Visuals on Skills Section entry
        ScrollTrigger.create({
            trigger: "#skills",
            start: "top 75%",
            onEnter: () => {
                document.querySelectorAll(".progress-bar").forEach(barItem => {
                    const progressValue = barItem.getAttribute("data-progress");
                    barItem.style.width = progressValue;
                });
            }
        });

        // Trigger Counters Optimization on Timeline Entry Block
        ScrollTrigger.create({
            trigger: "#education",
            start: "top 70%",
            onEnter: () => {
                document.querySelectorAll(".counter").forEach(counterElement => {
                    const numericalTarget = parseInt(counterElement.getAttribute("data-target"), 10);
                    let counterCurrentTrackingValue = 0;
                    const durationTimeStep = Math.floor(1500 / numericalTarget);
                    
                    const intervalInstance = setInterval(() => {
                        counterCurrentTrackingValue++;
                        counterElement.textContent = counterCurrentTrackingValue;
                        if (counterCurrentTrackingValue >= numericalTarget) {
                            clearInterval(intervalInstance);
                        }
                    }, durationTimeStep);
                });
            }
        });

        // Grid Cards Sequential Slide Render Operations Matrix
        const functionalGridSelectors = [".skills-grid .skill-flip-card", ".projects-wrapper .project-flip-card", ".cert-grid .cert-card", ".achieve-item"];
        functionalGridSelectors.forEach(gridQueryString => {
            const structuralItems = document.querySelectorAll(gridQueryString);
            if(structuralItems.length > 0) {
                gsap.from(structuralItems, {
                    scrollTrigger: {
                        trigger: structuralItems[0],
                        start: "top 85%",
                    },
                    opacity: 0,
                    y: 50,
                    stagger: 0.15,
                    duration: 0.7,
                    ease: "power2.out"
                });
            }
        });
    }

    // 8. INTERACTIVE CONTACT FORM SUBMISSION HOOK
    const formElement = document.getElementById("portfolio-form");
    const submitBtn = document.getElementById("submit-btn");

    formElement.addEventListener("submit", (e) => {
        e.preventDefault();
        
        // Visual validation transition feedback loops
        const nativeLabelText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Processing Payload... <i class="fas fa-circle-notch fa-spin"></i></span>';

        setTimeout(() => {
            submitBtn.style.background = "linear-gradient(135deg, #10b981, #059669)";
            submitBtn.innerHTML = '<span>Message Successfully Sent <i class="fas fa-check-circle"></i></span>';
            formElement.reset();
            
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.style.background = "";
                submitBtn.innerHTML = nativeLabelText;
            }, 3000);
        }, 1500);
    });
});