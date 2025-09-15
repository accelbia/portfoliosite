document.addEventListener("DOMContentLoaded", () => {
    const slides = document.querySelectorAll(".carousel-slide > div");
    const dots = document.querySelectorAll(".carousel-dot");
    let currentIndex = 0;

    function showSlide(index) {
        const offset = -index * 100; // Move the carousel
        slides[0].parentElement.style.transform = `translateX(${offset}%)`;

        // Update dots
        dots.forEach(dot => dot.classList.remove("opacity-100"));
        dots[index].classList.add("opacity-100");
    }

    // Auto-slide every 5 seconds
    setInterval(() => {
        currentIndex = (currentIndex + 1) % slides.length;
        showSlide(currentIndex);
    }, 5000);

    // Add dot click functionality
    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            currentIndex = index;
            showSlide(currentIndex);
        });
    });

    // Initialize first slide
    showSlide(0);

    // GSAP Animation for h1 elements
    gsap.registerPlugin(ScrollTrigger);

    // Animate each h1 individually
    document.querySelectorAll("h1").forEach((h1) => {
        gsap.from(h1, {
            opacity: 0,
            y: -50, // Slide up effect
            duration: 3,
            ease: "power2.out",
            scrollTrigger: {
                trigger: h1,
                start: "top 80%",
                toggleActions: "play none none none",
            },
        });
    });
});
