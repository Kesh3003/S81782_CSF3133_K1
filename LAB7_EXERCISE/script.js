document.addEventListener("DOMContentLoaded", () => {
    let slideIndex = 0;
    let slideTimer;

    function showSlides(n) {
        const slides = document.getElementsByClassName("slide");
        const dots = document.getElementsByClassName("dot");

        if (n !== undefined) {
            slideIndex = n;
        } else {
            slideIndex++;
        }

        if (slideIndex > slides.length) { slideIndex = 1; }
        if (slideIndex < 1) { slideIndex = slides.length; }

        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }
        for (let i = 0; i < dots.length; i++) {
            dots[i].classList.remove("active-dot");
        }

        slides[slideIndex - 1].style.display = "block";
        dots[slideIndex - 1].classList.add("active-dot");

        clearTimeout(slideTimer);
        slideTimer = setTimeout(() => showSlides(), 4000);
    }

    window.currentSlide = function(n) {
        showSlides(n);
    };

    showSlides();

    const progressFills = document.querySelectorAll(".progress-fill");
    const animateBtn = document.getElementById("animateProgressBtn");

    function animateProgressBars() {
        progressFills.forEach(bar => {
            bar.style.width = "0"; 
            setTimeout(() => {
                bar.style.width = bar.getAttribute("data-target");
            }, 150);
        });
    }

    animateProgressBars();
    animateBtn.addEventListener("click", animateProgressBars);

    const collapsibles = document.getElementsByClassName("collapsible");

    for (let i = 0; i < collapsibles.length; i++) {
        collapsibles[i].addEventListener("click", function() {
            this.classList.toggle("active-acc");
            const content = this.nextElementSibling;

            if (content.style.maxHeight) {
                content.style.maxHeight = null;
            } else {
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    }

    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
        link.addEventListener("click", function() {
            navLinks.forEach(item => item.classList.remove("active"));
            this.classList.add("active");
        });
    });

    const loginForm = document.getElementById("loginForm");
    const formFeedback = document.getElementById("formFeedback");

    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("email").value;
        formFeedback.textContent = `Welcome back, ${email}! Redirecting to dashboard...`;
        loginForm.reset();
    });
});