let sliderIndex = 0;

function moveSlide(direction) {
    const track = document.getElementById("sliderTrack");
    const slides = document.querySelectorAll(".slide").length;

    sliderIndex += direction;

    if (sliderIndex < 0) sliderIndex = slides - 1;
    if (sliderIndex >= slides) sliderIndex = 0;

    track.style.transform = `translateX(${-sliderIndex * 100}%)`;
}
