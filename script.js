
document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       AUTOMATIC COPYRIGHT YEAR
    ===================================== */

    const yearElements = document.querySelectorAll(".current-year");

    yearElements.forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });


    /* =====================================
       RESERVATION FORM
    ===================================== */

    const reservationForm = document.getElementById("reservation-form");
    const reservationMessage = document.getElementById("reservation-message");

    if (reservationForm && reservationMessage) {

        reservationForm.addEventListener("submit", function (event) {

            event.preventDefault();

            reservationMessage.textContent =
                "Thank you! This is a demonstration. Your reservation request has not been sent.";

            reservationForm.reset();

        });

    }


    /* =====================================
       GALLERY FILTERS
    ===================================== */

    const filterButtons = document.querySelectorAll(".olive-filter");
    const galleryCards = document.querySelectorAll(".olive-gallery-card");
    const emptyMessage = document.querySelector(".olive-gallery-empty");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory = button.dataset.filter;
            let visibleCount = 0;

            // Update selected button
            filterButtons.forEach(function (filterButton) {

                filterButton.classList.remove("active");
                filterButton.setAttribute("aria-pressed", "false");

            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");


            // Show or hide images
            galleryCards.forEach(function (card) {

                const category = card.dataset.category;

                if (
                    selectedCategory === "all" ||
                    selectedCategory === category
                ) {

                    card.hidden = false;
                    visibleCount++;

                } else {

                    card.hidden = true;

                }

            });


            // Show message if no images are available
            if (emptyMessage) {
                emptyMessage.hidden = visibleCount !== 0;
            }

        });

    });


    /* =====================================
       GALLERY IMAGE LIGHTBOX
    ===================================== */

    const lightbox = document.getElementById("olive-lightbox");
    const lightboxImage = document.getElementById("olive-lightbox-image");
    const lightboxCaption = document.getElementById("olive-lightbox-caption");

    const closeButton = document.querySelector(".olive-lightbox-close");
    const previousButton = document.querySelector(".olive-lightbox-prev");
    const nextButton = document.querySelector(".olive-lightbox-next");

    let visibleCards = [];
    let currentIndex = 0;


    function updateVisibleCards() {

        visibleCards = Array.from(galleryCards).filter(function (card) {
            return !card.hidden;
        });

    }


    function showLightboxImage(index) {

        if (visibleCards.length === 0) {
            return;
        }

        currentIndex =
            (index + visibleCards.length) % visibleCards.length;

        const selectedCard = visibleCards[currentIndex];

        const image = selectedCard.querySelector("img");
        const heading = selectedCard.querySelector("h3");

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        lightboxCaption.textContent = heading
            ? heading.textContent
            : image.alt;

    }


    function openLightbox(card) {

        updateVisibleCards();

        currentIndex = visibleCards.indexOf(card);

        if (currentIndex === -1) {
            return;
        }

        showLightboxImage(currentIndex);

        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

    }


    function closeLightbox() {

        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

    }


    // Open image when clicked
    galleryCards.forEach(function (card) {

        card.addEventListener("click", function () {
            openLightbox(card);
        });

    });


    // Close button
    if (closeButton) {

        closeButton.addEventListener("click", closeLightbox);

    }


    // Previous image
    if (previousButton) {

        previousButton.addEventListener("click", function () {
            showLightboxImage(currentIndex - 1);
        });

    }


    // Next image
    if (nextButton) {

        nextButton.addEventListener("click", function () {
            showLightboxImage(currentIndex + 1);
        });

    }


    // Close by clicking outside the image
    if (lightbox) {

        lightbox.addEventListener("click", function (event) {

            if (event.target === lightbox) {
                closeLightbox();
            }

        });


        // Keyboard controls
        document.addEventListener("keydown", function (event) {

            if (!lightbox.classList.contains("open")) {
                return;
            }

            if (event.key === "Escape") {
                closeLightbox();
            }

            if (event.key === "ArrowRight") {
                showLightboxImage(currentIndex + 1);
            }

            if (event.key === "ArrowLeft") {
                showLightboxImage(currentIndex - 1);
            }

        });

    }


    /* =====================================
       CHECK GALLERY IMAGE PATHS
    ===================================== */

    const galleryImages = document.querySelectorAll(
        ".olive-gallery-card img"
    );

    galleryImages.forEach(function (image) {

        image.addEventListener("error", function () {

            console.error(
                "Gallery image could not be loaded:",
                image.getAttribute("src")
            );

        });

    });

    /* =====================================
       SCROLL PROGRESS BAR
    ===================================== */

    const scrollProgress = document.getElementById("scrollProgress");

    if (scrollProgress) {
        window.addEventListener("scroll", function () {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

            if (docHeight > 0) {
                const scrollPercent = (scrollTop / docHeight) * 100;
                scrollProgress.style.width = scrollPercent + "%";
            }
        });
    }

});