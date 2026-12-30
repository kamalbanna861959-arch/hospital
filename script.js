// VIDEO K LIY JAVA SCRIPT


const slider = document.getElementById("reelSlider");
const track = document.getElementById("reelTrack");

let currentSlide = 0;

slider.addEventListener("click", function(e) {

    // Video controls ko normal kaam karne do
    if (e.target.closest("video")) return;

    const rect = slider.getBoundingClientRect();
    const clickX = e.clientX - rect.left;

    if (clickX > rect.width / 2) {
        currentSlide = 1;
    } else {
        currentSlide = 0;
    }

    track.style.transform =
        `translateX(-${currentSlide * 50}%)`;

});


// CARDS K LIY JAVASCRIPT

document.addEventListener("DOMContentLoaded", function () {

    const slider = document.querySelector(".award-slider");
    const track = document.querySelector(".award-crd");

    if (!slider || !track) {
        console.log("Award slider HTML not found!");
        return;
    }

    let isDragging = false;
    let startX = 0;
    let currentX = 0;
    let previousX = 0;

    function getLimit() {
        return Math.min(0, slider.clientWidth - track.scrollWidth);
    }

    slider.addEventListener("mousedown", function (e) {

        isDragging = true;
        startX = e.clientX;
        previousX = currentX;

        slider.style.cursor = "grabbing";
        e.preventDefault();

    });

    window.addEventListener("mousemove", function (e) {

        if (!isDragging) return;

        let distance = e.clientX - startX;

        let newPosition = previousX + distance;

        currentX = Math.max(
            getLimit(),
            Math.min(0, newPosition)
        );

        track.style.transform = "translateX(" + currentX + "px)";

    });

    window.addEventListener("mouseup", function () {

        isDragging = false;
        slider.style.cursor = "grab";

    });

    window.addEventListener("resize", function () {

        currentX = Math.max(
            getLimit(),
            Math.min(0, currentX)
        );

        track.style.transform = "translateX(" + currentX + "px)";

    });

});