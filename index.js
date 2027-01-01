const PORTFOLIO_DATA = {
    personal: {
        name: "Muhammad Hammad",
        title: "Frontend Developer",
        email: "hammadlodhi745@gmail.com",
        whatsapp: "03142476885",
        phone: "03712324149",
        github: "https://github.com/hammadlodhi745-lang/Cars-Web",
        liveProjectUrl: "https://cars-web-phi.vercel.app"
    }
};

document.addEventListener("DOMContentLoaded", function () {
    if (window.lucide) {
        window.lucide.createIcons({
            attrs: {
                "stroke-width": 1.8
            }
        });
    }

    const revealTargets = document.querySelectorAll("section[id], .about-image-wrapper, .about-content, .skill-card, .service-card, .contact-card, .placeholder-card, .experience-card, .github-card, .form-container");
    revealTargets.forEach(function (element, index) {
        element.classList.add("reveal");
        if (index % 3 === 0) {
            element.classList.add("reveal-delay-1");
        } else if (index % 3 === 1) {
            element.classList.add("reveal-delay-2");
        } else {
            element.classList.add("reveal-delay-3");
        }
    });

    const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -8% 0px"
    });

    revealTargets.forEach(function (element) {
        revealObserver.observe(element);
    });

    const navbar = document.getElementById("mainNavbar");
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
    const navbarLinks = document.querySelectorAll("#mainNavbar a[href^='#']");
    const navbarCollapse = document.getElementById("navbarContent");
    const navToggle = document.querySelector(".navbar-toggler");
    const progressBar = document.querySelector(".scroll-progress-bar");
    const sectionTransition = document.getElementById("sectionTransition");
    const transitionMeta = document.getElementById("transitionMeta");
    const transitionTitle = document.getElementById("transitionTitle");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sectionDetails = {
        home: { number: "01", label: "HOME", title: "Home" },
        about: { number: "02", label: "ABOUT ME", title: "About Me" },
        skills: { number: "03", label: "SKILLS & TECHNOLOGIES", title: "Skills" },
        services: { number: "04", label: "SERVICES", title: "Services" },
        projects: { number: "05", label: "SELECTED PROJECTS", title: "Projects" },
        journey: { number: "06", label: "EXPERIENCE", title: "Experience" },
        contact: { number: "07", label: "CONTACT", title: "Contact" }
    };
    let transitionActive = false;
    let queuedSectionId = null;

    const setMobileMenuState = function (isOpen) {
        if (!navbarCollapse || !navToggle) return;

        navbarCollapse.classList.toggle("show", isOpen);
        navToggle.setAttribute("aria-expanded", String(isOpen));
        navToggle.classList.toggle("collapsed", !isOpen);
    };

    if (navToggle && navbarCollapse) {
        navToggle.addEventListener("click", function () {
            const isOpen = navToggle.getAttribute("aria-expanded") === "true";
            setMobileMenuState(!isOpen);
        });
    }

    const setScrollState = function () {
        const scrolled = window.scrollY > 20;
        navbar.classList.toggle("scrolled", scrolled);
    };

    const setActiveNavLink = function (sectionId) {
        navLinks.forEach(function (navLink) {
            navLink.classList.toggle("active", navLink.getAttribute("href") === `#${sectionId}`);
        });
    };

    const scrollToSection = function (section, behavior) {
        const offset = navbar ? navbar.offsetHeight + 26 : 0;
        const targetPosition = Math.max(
            window.scrollY + section.getBoundingClientRect().top - offset,
            0
        );

        if (behavior === "smooth") {
            const startPosition = window.scrollY;
            const distance = targetPosition - startPosition;
            const startTime = window.performance.now();
            const scrollDuration = 500;

            const previousScrollBehavior = document.documentElement.style.scrollBehavior;
            document.documentElement.style.scrollBehavior = "auto";

            const animateScroll = function (timestamp) {
                const progress = Math.min((timestamp - startTime) / scrollDuration, 1);
                const easedProgress = progress < 0.5
                    ? 4 * progress * progress * progress
                    : 1 - Math.pow(-2 * progress + 2, 3) / 2;

                window.scrollTo({
                    top: startPosition + distance * easedProgress,
                    behavior: "auto"
                });

                if (progress < 1) {
                    window.requestAnimationFrame(animateScroll);
                } else {
                    document.documentElement.style.scrollBehavior = previousScrollBehavior;
                }
            };

            window.requestAnimationFrame(animateScroll);
            return;
        }

        const previousScrollBehavior = document.documentElement.style.scrollBehavior;

        document.documentElement.style.scrollBehavior = "auto";
        window.scrollTo({ top: targetPosition, behavior: "auto" });
        document.documentElement.style.scrollBehavior = previousScrollBehavior;
    };

    const runSectionTransition = function (sectionId, updateHistory) {
        const section = document.getElementById(sectionId);
        const details = sectionDetails[sectionId];
        if (!section || !details) return;

        if (transitionActive) {
            if (!updateHistory) {
                queuedSectionId = sectionId;
            }
            return;
        }

        if (updateHistory && window.location.hash !== `#${sectionId}`) {
            window.history.pushState(null, "", `#${sectionId}`);
        }

        setActiveNavLink(sectionId);

        if (navbarCollapse && navbarCollapse.classList.contains("show")) {
            setMobileMenuState(false);
        }

        if (!sectionTransition || reducedMotion.matches) {
            scrollToSection(section);
            return;
        }

        transitionActive = true;
        transitionMeta.textContent = `${details.number} — ${details.label}`;
        transitionTitle.textContent = details.title;
        sectionTransition.setAttribute("aria-hidden", "false");
        sectionTransition.classList.add("is-active", "is-covering");
        document.body.classList.add("is-transitioning");

        window.setTimeout(function () {
            scrollToSection(section, "smooth");
            sectionTransition.classList.remove("is-covering");
            sectionTransition.classList.add("is-revealing");

            window.setTimeout(function () {
                sectionTransition.classList.remove("is-active", "is-revealing", "is-title-visible");
                sectionTransition.setAttribute("aria-hidden", "true");
                document.body.classList.remove("is-transitioning");
                transitionActive = false;

                if (queuedSectionId) {
                    const nextSectionId = queuedSectionId;
                    queuedSectionId = null;
                    runSectionTransition(nextSectionId, false);
                }
            }, 520);
        }, 400);

        window.requestAnimationFrame(function () {
            sectionTransition.classList.add("is-title-visible");
        });
    };

    const setDefaultHomeState = function () {
        navLinks.forEach(function (navLink) {
            navLink.classList.toggle("active", navLink.getAttribute("href") === "#home");
        });
    };

    setDefaultHomeState();

    const sections = document.querySelectorAll("main section[id], body > section[id]");

    const updateActiveSectionFromScroll = function () {
        if (window.scrollY < 80) {
            setDefaultHomeState();
            return;
        }

        let activeSection = null;
        let smallestDistance = Number.POSITIVE_INFINITY;

        sections.forEach(function (section) {
            const rect = section.getBoundingClientRect();
            const distance = Math.abs(rect.top - 120);

            if (rect.top <= 180 && rect.bottom > 140) {
                if (distance < smallestDistance) {
                    smallestDistance = distance;
                    activeSection = section;
                }
            }
        });

        if (activeSection) {
            setActiveNavLink(activeSection.id);
        }
    };

    const updateScrollProgress = function () {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
        if (progressBar) {
            progressBar.style.width = progress + "%";
        }
    };

    setScrollState();
    updateScrollProgress();
    updateActiveSectionFromScroll();

    window.addEventListener("scroll", function () {
        setScrollState();
        updateScrollProgress();
        updateActiveSectionFromScroll();

        if (window.scrollY <= 50) {
            setDefaultHomeState();
        }
    });

    navbarLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            const href = link.getAttribute("href");
            const sectionId = href && href.startsWith("#") ? href.slice(1) : "";

            if (!sectionId) return;

            const modifiedClick = event.button !== 0 || event.metaKey || event.ctrlKey ||
                event.shiftKey || event.altKey;
            if (modifiedClick) return;

            if (!document.getElementById(sectionId) || !sectionDetails[sectionId]) return;

            event.preventDefault();
            if (transitionActive) return;

            runSectionTransition(sectionId, true);
        });
    });

    window.addEventListener("popstate", function () {
        const sectionId = window.location.hash.slice(1) || "home";
        if (sectionId && sectionDetails[sectionId]) {
            runSectionTransition(sectionId, false);
        }
    });

    window.addEventListener("hashchange", function () {
        const sectionId = window.location.hash.slice(1) || "home";
        if (sectionId && sectionDetails[sectionId] && !transitionActive) {
            runSectionTransition(sectionId, false);
        }
    });

    if (window.location.hash) {
        const initialSection = document.getElementById(window.location.hash.slice(1));
        if (initialSection && sectionDetails[initialSection.id]) {
            const positionInitialSection = function () {
                window.requestAnimationFrame(function () {
                    scrollToSection(initialSection);
                    setActiveNavLink(initialSection.id);
                });
            };

            if (document.readyState === "complete") {
                positionInitialSection();
            } else {
                window.addEventListener("load", positionInitialSection, { once: true });
            }
        }
    }

    const liveDemoBtn = document.getElementById("liveDemoBtn");
    if (liveDemoBtn) {
        if (PORTFOLIO_DATA.personal.liveProjectUrl && PORTFOLIO_DATA.personal.liveProjectUrl.trim() !== "") {
            liveDemoBtn.href = PORTFOLIO_DATA.personal.liveProjectUrl;
            liveDemoBtn.classList.remove("disabled");
        } else {
            liveDemoBtn.setAttribute("title", "Live link will be available upon deployment");
        }
    }

    const contactForm = document.getElementById("contactForm");
    const formAlert = document.getElementById("formAlert");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();
            event.stopPropagation();

            if (contactForm.checkValidity()) {
                formAlert.classList.remove("d-none");
                contactForm.reset();
                contactForm.classList.remove("was-validated");

                setTimeout(function () {
                    formAlert.classList.add("d-none");
                }, 5000);
            } else {
                contactForm.classList.add("was-validated");
            }
        }, false);
    }
});