/* =========================================================
   MURTI MEDICARE
   NAVBAR JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const header = document.getElementById("mainHeader");
    const mobileMenu = document.getElementById("mobileMenu");
    const mainNav = document.getElementById("mainNav");

    const dropdown = document.querySelector(".nav-dropdown");
    const dropdownButton = document.querySelector(".dropdown-button");

    const navLinks = document.querySelectorAll(".nav-link");


    /* =====================================================
       NAVBAR SCROLL EFFECT
    ===================================================== */

    function navbarScroll() {

        if (window.scrollY > 30) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }

    window.addEventListener("scroll", navbarScroll);

    navbarScroll();



    /* =====================================================
       MOBILE MENU
    ===================================================== */

    mobileMenu.addEventListener("click", function (event) {

        event.stopPropagation();

        mobileMenu.classList.toggle("active");

        mainNav.classList.toggle("active");

    });



    /* =====================================================
       SERVICES DROPDOWN - MOBILE
    ===================================================== */

    dropdownButton.addEventListener("click", function (event) {

        if (window.innerWidth <= 950) {

            event.preventDefault();

            dropdown.classList.toggle("open");

        }

    });



    /* =====================================================
       ACTIVE NAVIGATION
    ===================================================== */

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.forEach(function (item) {

                item.classList.remove("active");

            });

            this.classList.add("active");


            // Close mobile menu
            mainNav.classList.remove("active");

            mobileMenu.classList.remove("active");

            dropdown.classList.remove("open");

        });

    });



    /* =====================================================
       DROPDOWN LINK CLICK
    ===================================================== */

    const dropdownLinks =
        document.querySelectorAll(".dropdown-menu a");


    dropdownLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            mainNav.classList.remove("active");

            mobileMenu.classList.remove("active");

            dropdown.classList.remove("open");

        });

    });



    /* =====================================================
       CLICK OUTSIDE
    ===================================================== */

    document.addEventListener("click", function (event) {

        if (!event.target.closest(".main-header")) {

            mainNav.classList.remove("active");

            mobileMenu.classList.remove("active");

            dropdown.classList.remove("open");

        }

    });



    /* =====================================================
       ESC KEY
    ===================================================== */

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            mainNav.classList.remove("active");

            mobileMenu.classList.remove("active");

            dropdown.classList.remove("open");

        }

    });



    /* =====================================================
       WINDOW RESIZE
    ===================================================== */

    window.addEventListener("resize", function () {

        if (window.innerWidth > 950) {

            mainNav.classList.remove("active");

            mobileMenu.classList.remove("active");

            dropdown.classList.remove("open");

        }

    });



    /* =====================================================
       SMOOTH SCROLL
    ===================================================== */

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target =
                document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                const headerHeight =
                    header.offsetHeight;

                const targetPosition =
                    target.getBoundingClientRect().top +
                    window.scrollY -
                    headerHeight;

                window.scrollTo({

                    top: targetPosition,

                    behavior: "smooth"

                });

            }

        });

    });

});


/* =====================================================
   HOME PAGE ANIMATIONS
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const animatedElements = document.querySelectorAll(
        ".hero-content, .hero-visual, .service-card, .trust-point"
    );


    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );


    animatedElements.forEach(function (element) {

        element.classList.add("home-animate");

        observer.observe(element);

    });

});

/* =====================================================
   STATS COUNTER ANIMATION
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const counters = document.querySelectorAll(".counter");

    counters.forEach(counter => {

        const target = Number(counter.dataset.target);

        let current = 0;

        const duration = 1800;
        const startTime = performance.now();

        function updateCounter(currentTime) {

            const elapsed = currentTime - startTime;

            const progress = Math.min(elapsed / duration, 1);

            /*
             * Smooth ease-out effect
             */
            const easedProgress =
                1 - Math.pow(1 - progress, 3);

            current = Math.floor(
                easedProgress * target
            );

            counter.textContent = current;

            if (progress < 1) {

                requestAnimationFrame(updateCounter);

            } else {

                counter.textContent = target;
            }
        }

        requestAnimationFrame(updateCounter);
    });

});



/* =====================================================
   PREMIUM GALLERY SLIDER
===================================================== */

const galleryTrack =
    document.getElementById("galleryTrack");

const gallerySlides =
    document.querySelectorAll(".gallery-slide");

const galleryNext =
    document.getElementById("galleryNext");

const galleryPrev =
    document.getElementById("galleryPrev");

const galleryDots =
    document.querySelectorAll(".gallery-dots button");


let galleryIndex = 0;

let galleryTimer;

const totalSlides = gallerySlides.length;


/* =====================================================
   GET NUMBER OF VISIBLE SLIDES
===================================================== */

function getVisibleSlides() {

    if (window.innerWidth <= 600) {
        return 1;
    }

    if (window.innerWidth <= 900) {
        return 2;
    }

    return 3;
}


/* =====================================================
   UPDATE SLIDER
===================================================== */

function updateGallery() {

    const visibleSlides =
        getVisibleSlides();

    const gap = 18;

    const slideWidth =
        gallerySlides[0].offsetWidth + gap;

    galleryTrack.style.transform =
        `translateX(-${galleryIndex * slideWidth}px)`;


    /* Dots */

    galleryDots.forEach(
        (dot, index) => {

            dot.classList.toggle(
                "active",
                index === galleryIndex
            );

        }
    );

}


/* =====================================================
   NEXT
===================================================== */

function nextGallery() {

    const visibleSlides =
        getVisibleSlides();

    const maxIndex =
        totalSlides - visibleSlides;


    if (galleryIndex >= maxIndex) {

        galleryIndex = 0;

    } else {

        galleryIndex++;

    }

    updateGallery();

}


/* =====================================================
   PREVIOUS
===================================================== */

function previousGallery() {

    const visibleSlides =
        getVisibleSlides();

    const maxIndex =
        totalSlides - visibleSlides;


    if (galleryIndex <= 0) {

        galleryIndex = maxIndex;

    } else {

        galleryIndex--;

    }

    updateGallery();

}


/* =====================================================
   BUTTONS
===================================================== */

galleryNext.addEventListener(
    "click",
    () => {

        nextGallery();

        restartGallery();

    }
);


galleryPrev.addEventListener(
    "click",
    () => {

        previousGallery();

        restartGallery();

    }
);


/* =====================================================
   AUTO SLIDE
===================================================== */

function startGallery() {

    galleryTimer =
        setInterval(
            nextGallery,
            3500
        );

}


function stopGallery() {

    clearInterval(
        galleryTimer
    );

}


function restartGallery() {

    stopGallery();

    startGallery();

}


/* =====================================================
   PAUSE ON HOVER
===================================================== */

const gallerySlider =
    document.querySelector(
        ".gallery-slider"
    );


gallerySlider.addEventListener(
    "mouseenter",
    stopGallery
);


gallerySlider.addEventListener(
    "mouseleave",
    startGallery
);


/* =====================================================
   DOT CLICK
===================================================== */

galleryDots.forEach(
    (dot, index) => {

        dot.addEventListener(
            "click",
            () => {

                galleryIndex = index;

                updateGallery();

                restartGallery();

            }
        );

    }
);


/* =====================================================
   RESIZE
===================================================== */

window.addEventListener(
    "resize",
    () => {

        const visibleSlides =
            getVisibleSlides();

        const maxIndex =
            totalSlides - visibleSlides;


        if (galleryIndex > maxIndex) {

            galleryIndex = 0;

        }

        updateGallery();

    }
);


/* =====================================================
   START
===================================================== */

updateGallery();

startGallery();

/* =====================================================
   CONTACT FORM
===================================================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const button =
            contactForm.querySelector(".contact-submit");

        const originalText = button.innerHTML;

        button.innerHTML = `
            <i class="fa-solid fa-check"></i>
            Enquiry Sent Successfully
        `;

        button.style.background = "#15945f";

        contactForm.reset();

        setTimeout(() => {

            button.innerHTML = originalText;

            button.style.background = "";

        }, 3000);

    });

}