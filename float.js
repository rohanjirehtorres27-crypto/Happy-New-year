
const container = document.querySelector(".floating-container");

function createFloating() {

    let element;

    if (Math.random() < 0.7) {

        element = document.createElement("div");
        element.textContent = "♥";
        element.classList.add("heart");

        element.style.fontSize =
            Math.random() * 30 + 20 + "px";

    } else if (Math.random() < 0.5) {

        element = document.createElement("img");
        element.src = "../snoopy(1).png";
        element.alt = "";
        element.classList.add("snoopy");

        // Smaller Snoopy
        element.style.width =
            Math.random() * 30 + 35 + "px";
    } else if (Math.random() < 0.5) {
        
        element = document.createElement("img");
        element.src = "../snoopy(2).png";
        element.alt = "";
        element.classList.add("snoopy");

        // Smaller Snoopy
        element.style.width =
            Math.random() * 30 + 20 + "px";

    } else{
        
        element = document.createElement("img");
        element.src = "../snoopy(3).png";
        element.alt = "";
        element.classList.add("snoopy");

        // Smaller Snoopy
        element.style.width =
            Math.random() * 30 + 20 + "px";
    }

    element.classList.add("floating");

    element.style.left = Math.random() * 100 + "%";

    // Slower animation
    const duration = Math.random() * 4 + 8;

    element.style.animationDuration = duration + "s";

    container.appendChild(element);

    setTimeout(() => {
        element.remove();
    }, duration * 1000);
}

setInterval(createFloating, 900);
