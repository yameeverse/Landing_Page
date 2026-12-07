
const background = document.querySelector(".background");
const prev = document.getElementById("prev");
const next = document.getElementById("next");

const slides = Array.from(background.children);

const first = slides[0].cloneNode(true);
const last = slides[slides.length - 1].cloneNode(true);

background.appendChild(first);
background.insertBefore(last, slides[0]);

let i = 1;
let moving = false;

background.style.transition = "none";
background.style.transform = "translateX(-100%)";

background.offsetHeight;

background.style.transition = "transform 0.6s ease-in-out";


next.addEventListener("click", function() {

    if (moving) {
        return;
    }

    moving = true;
    i++;

    prev.disabled = true;
    next.disabled = true;

    background.style.transform =
        "translateX(-" + (i * 100) + "%)";

});


prev.addEventListener("click", function() {

    if (moving) {
        return;
    }

    moving = true;
    i--;

    prev.disabled = true;
    next.disabled = true;

    background.style.transform =
        "translateX(-" + (i * 100) + "%)";

});


background.addEventListener("transitionend", function() {

    if (i === slides.length + 1) {

        background.style.transition = "none";

        i = 1;

        background.style.transform = "translateX(-100%)";

    }

    if (i === 0) {

        background.style.transition = "none";

        i = slides.length;

        background.style.transform =
            "translateX(-" + (i * 100) + "%)";

    }

    background.offsetHeight;

    background.style.transition =
        "transform 0.6s ease-in-out";

    moving = false;

    prev.disabled = false;
    next.disabled = false;

});
