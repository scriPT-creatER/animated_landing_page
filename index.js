const slides = document.querySelectorAll(".sliding");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const videos = document.querySelectorAll(".demo-video");
const tabBtn = document.querySelectorAll(".tab-btn");

let currentVideo = 0;
let currentIndex = 0;

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove('active')
        if(i === index) slide.classList.add('active');
    });
}

showSlide(currentIndex);

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length;
    console.log("this is currentIndex", currentIndex);
    showSlide(currentIndex);
});

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex -1 + slides.length) % slides.length;
    console.log("this is prev currentIndex", currentIndex)
    showSlide(currentIndex);
});


setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
}, 5000);



function updateCarousel() {
    videos.forEach(v => {
        v.className = "demo-video";
        v.pause();
    });

    const center = currentVideo;
    const leftIndex = (currentVideo -1 + videos.length) % videos.length;
    const rightIndex = (currentVideo + 1) % videos.length;

    videos[center].classList.add("active");
    videos[leftIndex].classList.add("left");
    videos[rightIndex].classList.add("right");
}

updateCarousel();

setInterval(() => {
    currentVideo = (currentVideo + 1) % videos.length;
    updateCarousel();
}, 9000);

videos.forEach(video => {
    video.addEventListener("mouseenter", () => {
        video.play();
    });
    video.addEventListener("mouseleave", () => {
        video.pause();
    });
});

document.getElementById("year").textContent = new Date().getFullYear();

tabBtn.forEach(button => {
    button.addEventListener("click", () => {
        const targetId = button.getAttribute("data-target");
        const targetSection = document.getElementById(targetId)
        console.log(targetId);
        console.log(targetSection);

        if(targetSection) {
            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});