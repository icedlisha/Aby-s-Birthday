
// Elements
const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".btn[alt='Yes']");

const title = document.getElementById("letter-title");
const abyImg = document.getElementById("letter-aby");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");

// Click Envelope

envelope.addEventListener("click", () => {
    console.log("Envelope clicked"); // add this

    document.getElementById("envelope-container").style.display = "none";
    document.getElementById("letter-container").style.display = "flex";

    setTimeout(() => {
        document.querySelector(".letter-window").classList.add("open");
    }, 50);
});

// Logic to move the NO btn

noBtn.addEventListener("mouseover", () => {
    const min = 200;
    const max = 200;

    const distance = Math.random() * (max - min) + min;
    const angle = Math.random() * Math.PI * 2;

    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    noBtn.style.transition = "transform 0.3s ease";
    noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
});

// Logic to make YES btn to grow

// let yesScale = 1;

// yesBtn.style.position = "relative"
// yesBtn.style.transformOrigin = "center center";
// yesBtn.style.transition = "transform 0.3s ease";

// noBtn.addEventListener("click", () => {
//     yesScale += 2;

//     if (yesBtn.style.position !== "fixed") {
//         yesBtn.style.position = "fixed";
//         yesBtn.style.top = "50%";
//         yesBtn.style.left = "50%";
//         yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
//     }else{
//         yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
//     }
// });

// YES is clicked
yesBtn.addEventListener("click", () => {
    title.textContent = "HEHEHEHHE HAI BABYY";
    abyImg.src = "us.gif"; 
    document.querySelector(".letter-window").classList.add("final");
    buttons.style.display = "none";

    finalText.style.display = "block";

    const message = "Happy Birthday Sayangkuuu! To the most handsome, talented, smart, incredible man i know, I hope you achieve everything you've ever wanted and you receive so much love and happiness throughout the years. I love you so much baby.";
    
    typeText(finalText, message, 40); // speed here
});

function typeText(element, text, speed) {
    element.textContent = "";
    let i = 0;

    function typing() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;

            // tiny "tick" effect (optional vibe)
            // new Audio("type.mp3").play();

            setTimeout(typing, speed);
            typeText(finalText, message, 40);
        }
    }

    typing();
}