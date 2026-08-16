const openButton = document.getElementById("openButton");
const welcome = document.getElementById("welcome");
const birthday = document.getElementById("birthday");
const continueButton = document.getElementById("continueButton");
const game = document.getElementById("game");
const messageBox = document.getElementById("messageBox");
const typingText = document.getElementById("typingText");
const gifts = document.querySelectorAll(".gift");
const result = document.getElementById("result");
const bgMusic = document.getElementById("bgMusic");
const page2 = document.getElementById("page2");
const backToGame = document.getElementById("backToGame");
const openPhoto = document.getElementById("openPhoto");
const photoCover = document.getElementById("photoCover");
const birthdayPhoto = document.getElementById("birthdayPhoto");


// ====================
// OPEN
// ====================

openButton.addEventListener("click", function() {

    bgMusic.play();

    welcome.classList.add("fadeOut");

    setTimeout(function() {

        welcome.style.display = "none";

        birthday.style.display = "block";
        birthday.classList.add("fadeIn");

    }, 600);

});


// ====================
// CONTINUE
// ====================

continueButton.addEventListener("click", function() {

    birthday.classList.add("fadeOut");

    setTimeout(function() {

        birthday.style.display = "none";

        game.style.display = "block";
        game.classList.add("fadeIn");

    }, 600);

});

// ====================
// GIFT
// ====================

gifts.forEach(function(gift, index) {

    gift.addEventListener("click", function() {

        gift.classList.add("opening");

        setTimeout(function() {

            gift.textContent = "✨";

            if (index === 0) {

                game.classList.add("fadeOut");

                setTimeout(function() {

                    game.style.display = "none";

                    page2.style.display = "block";
                    page2.classList.add("fadeIn");

                }, 600);

            }

            if (index === 1) {

                messageBox.style.display = "flex";

                typeText(
                    "Shaa, selamat ulang tahun ya 🎁✨",
                    50
                );

            }

            if (index === 2) {

                messageBox.style.display = "flex";

                typeText(
                    "Semoga harimu menyenangkan! 🎁✨",
                    50
                );

            }

        }, 500);

    });

});


// ====================
// CONFETTI
// ====================

const colors = [
    "#ff4d6d",
    "#ffd166",
    "#06d6a0",
    "#4dabf7",
    "#c77dff"
];

const confettiContainer =
    document.getElementById("confetti-container");

for (let i = 0; i < 40; i++) {

    const confetti = document.createElement("div");

    confetti.classList.add("confetti");

    confetti.style.left =
        Math.random() * 100 + "%";

    confetti.style.backgroundColor =
        colors[Math.floor(Math.random() * colors.length)];

    confetti.style.animationDuration =
        (4 + Math.random() * 5) + "s";

    confetti.style.animationDelay =
        Math.random() * 5 + "s";

    confettiContainer.appendChild(confetti);
}
function typeText(text, speed) {

    typingText.textContent = "";

    let i = 0;

    function typing() {

        if (i < text.length) {

            typingText.textContent += text.charAt(i);

            i++;

            setTimeout(typing, speed);
        }

    }

    typing();
}
const messageContinue = document.getElementById("messageContinue");

messageContinue.addEventListener("click", function() {

    messageBox.style.display = "none";

});
backToGame.addEventListener("click", function() {

    page2.classList.add("fadeOut");

    setTimeout(function() {

        page2.style.display = "none";

        game.style.display = "block";
        game.classList.remove("fadeOut");
        game.classList.add("fadeIn");

    }, 600);

});
openPhoto.addEventListener("click", function() {

    photoCover.classList.add("hide");
    birthdayPhoto.classList.add("show");

});