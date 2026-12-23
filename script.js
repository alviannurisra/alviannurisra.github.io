document.addEventListener("DOMContentLoaded", () => {

    /* HERO TYPEWRITER ANIMATION */

    const heroTitle = document.getElementById("heroTitle");
    const motionToggle = document.querySelector(".hero-motion-toggle");

    if (heroTitle && motionToggle) {

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const walker = document.createTreeWalker(
            heroTitle,
            NodeFilter.SHOW_TEXT
        );

        const nodes = [];
        const characters = [];

        while (walker.nextNode()) {
            nodes.push(walker.currentNode);
        }

        nodes.forEach((node) => {

            const fragment = document.createDocumentFragment();

            Array.from(node.textContent).forEach((character) => {

                if (/\s/.test(character)) {

                    fragment.appendChild(
                        document.createTextNode(character)
                    );

                    return;
                }

                const span = document.createElement("span");

                span.className = "hero-type-char is-visible";
                span.textContent = character;
                span.setAttribute("aria-hidden", "true");

                fragment.appendChild(span);
                characters.push(span);

            });

            node.replaceWith(fragment);

        });

        let timer;
        let index = 0;
        let paused = reducedMotion.matches;

        function clearCursor() {
            const cursor = heroTitle.querySelector(".is-typing");

            if (cursor) {
                cursor.classList.remove("is-typing");
            }
        }

        function showFullTitle() {

            window.clearTimeout(timer);

            characters.forEach((character) => {
                character.classList.add("is-visible");
                character.classList.remove("is-typing");
            });

        }

        function schedule(callback, delay) {

            window.clearTimeout(timer);

            if (!paused && !document.hidden) {
                timer = window.setTimeout(callback, delay);
            }

        }

        function typeNext() {

            if (paused || document.hidden) return;

            clearCursor();

            if (index >= characters.length) {

                schedule(eraseNext, 7000);
                return;

            }

            characters[index].classList.add(
                "is-visible",
                "is-typing"
            );

            index++;

            schedule(typeNext, 45);

        }

        function eraseNext() {

            if (paused || document.hidden) return;

            clearCursor();

            if (index <= 0) {

                schedule(typeNext, 650);
                return;

            }

            index--;

            characters[index].classList.remove("is-visible");

            if (index > 0) {
                characters[index - 1].classList.add("is-typing");
            }

            schedule(eraseNext, 25);

        }

        function startAnimation() {

            window.clearTimeout(timer);

            if (paused || reducedMotion.matches || document.hidden) {
                showFullTitle();
                return;
            }

            index = 0;

            characters.forEach((character) => {

                character.classList.remove(
                    "is-visible",
                    "is-typing"
                );

            });

            schedule(typeNext, 350);

        }

        function updateMotionButton() {

            motionToggle.textContent = paused
                ? "Putar animasi"
                : "Jeda animasi";

            motionToggle.hidden = reducedMotion.matches;

        }

        motionToggle.addEventListener("click", () => {

            paused = !paused;

            updateMotionButton();

            if (paused) {
                showFullTitle();
            } else {
                startAnimation();
            }

        });

        reducedMotion.addEventListener("change", (event) => {

            paused = event.matches;

            updateMotionButton();

            if (paused) {
                showFullTitle();
            } else {
                startAnimation();
            }

        });

        document.addEventListener("visibilitychange", () => {

            if (document.hidden) {

                showFullTitle();

            } else if (!paused) {

                startAnimation();

            }

        });

        updateMotionButton();

        if (paused) {
            showFullTitle();
        } else {
            startAnimation();
        }

    }


    /* =====================================================
       MOBILE MENU
       ===================================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (menuToggle && navMenu) {
        function setMenu(open) {
            navMenu.classList.toggle("open", open);
            menuToggle.setAttribute("aria-expanded", String(open));
            menuToggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
        }
        window.addEventListener("resize", () => setMenu(false));

        menuToggle.addEventListener("click", () => {

            setMenu(!navMenu.classList.contains("open"));

        });


        navLinks.forEach((link) => {

            link.addEventListener("click", () => {

                setMenu(false);

            });

        });


        document.addEventListener("click", (event) => {

            const insideMenu =
                navMenu.contains(event.target);

            const insideButton =
                menuToggle.contains(event.target);

            if (
                !insideMenu &&
                !insideButton
            ) {

                setMenu(false);

            }

        });


        document.addEventListener("keydown", (event) => {

            if (
                event.key === "Escape"
            ) {

                setMenu(false);

            }

        });

    }


    /* =====================================================
       ACTIVE NAVIGATION
       ===================================================== */

    const sections =
        document.querySelectorAll(
            "section[id]"
        );


    const updateNavigation = () => {

        const position =
            window.scrollY + 180;

        let current = "home";


        sections.forEach((section) => {

            const top =
                section.offsetTop;

            const height =
                section.offsetHeight;


            if (
                position >= top &&
                position < top + height
            ) {

                current =
                    section.id;

            }

        });


        navLinks.forEach((link) => {

            link.classList.remove("active");
            link.removeAttribute("aria-current");


            if (
                link.getAttribute("href") ===
                `#${current}`
            ) {

                link.classList.add("active");
                link.setAttribute("aria-current", "location");

            }

        });

    };


    let navigationFrame = null;

    window.addEventListener("scroll", () => {

        if (navigationFrame !== null) return;

        navigationFrame = window.requestAnimationFrame(() => {
            updateNavigation();
            navigationFrame = null;
        });

    }, { passive: true });


    updateNavigation();


    /* =====================================================
       SCROLL REVEAL
       ===================================================== */

    const elements =
        document.querySelectorAll(
            ".reveal"
        );


    if (
        "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {

        document.documentElement.classList.add("reveal-enabled");
        const observer =
            new IntersectionObserver(
                (
                    entries,
                    observer
                ) => {

                    entries.forEach(
                        (entry) => {

                            if (
                                entry.isIntersecting
                            ) {

                                entry.target.classList.add(
                                    "visible"
                                );

                                observer.unobserve(
                                    entry.target
                                );

                            }

                        }
                    );

                },
                {
                    threshold: 0.08
                }
            );


        elements.forEach(
            (element) => {

                observer.observe(
                    element
                );

            }
        );

    } else {

        elements.forEach(
            (element) => {

                element.classList.add(
                    "visible"
                );

            }
        );

    }


    /* =====================================================
       CURRENT YEAR
       ===================================================== */

    const year =
        document.getElementById(
            "currentYear"
        );


    if (year) {

        year.textContent =
            new Date().getFullYear();

    }

});


(function () {
    const modal = document.getElementById('eismsPhoneModal');

    if (!modal) return;

    const closeButton = modal.querySelector('.eisms-phone-close');

    if (!closeButton) return;
    let previousFocus;
    let previousOverflow;

    function openPreview(event) {
        event.preventDefault();

        previousFocus = event.currentTarget;
        previousOverflow = document.body.style.overflow;

        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        closeButton.focus();
    }

    function closePreview() {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = previousOverflow || '';

        if (previousFocus) previousFocus.focus();
    }

    document.querySelectorAll('a.eisms-preview-mobile')
        .forEach(function (link) {
            link.addEventListener('click', openPreview);
        });

    document.querySelectorAll('[data-mobile-preview]').forEach(button => {
        button.addEventListener('click', openPreview);
    });
    closeButton.addEventListener('click', closePreview);

    modal.addEventListener('click', function (event) {
        if (event.target === modal) closePreview();
    });

    document.addEventListener('keydown', function (event) {
        if (!modal.classList.contains('is-open')) return;

        if (event.key === 'Escape') closePreview();

        if (event.key === 'Tab') {
            event.preventDefault();
            closeButton.focus();
        }
    });
})();
