/* =========================================================
   KRISH BIRTHDAY WEBSITE
   JAVASCRIPT
========================================================= */


/* =========================================================
   PASSWORD
========================================================= */

const PASSWORD = "August@16";


/* =========================================================
   MUSIC
========================================================= */

const bgMusic = document.getElementById("bgMusic");

let musicStarted = false;


function startMusic() {

    if (!bgMusic || musicStarted) {
        return;
    }

    bgMusic.volume = 0.35;

    bgMusic
        .play()
        .then(() => {

            musicStarted = true;

            const musicButton =
                document.getElementById("musicButton");

            if (musicButton) {
                musicButton.textContent = "🎵";
            }

        })
        .catch(() => {

            console.log(
                "Browser blocked autoplay. Music will start after interaction."
            );

        });
}


/*
    Start music after the visitor interacts
    with the website.
*/

document.addEventListener(
    "click",
    startMusic,
    {
        once: true
    }
);


/* =========================================================
   MUSIC BUTTON
========================================================= */

function toggleMusic() {

    if (!bgMusic) {
        return;
    }


    if (bgMusic.paused) {

        bgMusic.play();

        document
            .getElementById("musicButton")
            .textContent = "🎵";

    }

    else {

        bgMusic.pause();

        document
            .getElementById("musicButton")
            .textContent = "🔇";

    }
}


/* =========================================================
   SHOW SCREEN
========================================================= */

function showScreen(screenId) {

    const screens =
        document.querySelectorAll(".screen");


    screens.forEach(
        function(screen) {

            screen.classList.remove("active");

        }
    );


    const nextScreen =
        document.getElementById(screenId);


    if (nextScreen) {

        nextScreen.classList.add("active");

        window.scrollTo(
            {
                top: 0,
                behavior: "smooth"
            }
        );

    }


    /*
        Try to start music whenever
        the user moves to another screen.
    */

    startMusic();
}


/* =========================================================
   PASSWORD CHECK
========================================================= */

function checkPassword(
    inputId,
    errorId,
    currentScreen,
    nextScreen
) {

    startMusic();


    const input =
        document.getElementById(inputId);


    const error =
        document.getElementById(errorId);


    if (!input) {
        return;
    }


    const enteredPassword =
        input.value.trim();


    if (enteredPassword === PASSWORD) {

        if (error) {

            error.textContent = "";

        }


        input.value = "";


        showScreen(nextScreen);

    }

    else {

        if (error) {

            error.textContent =
                "That's not the password... try again 💙";

        }


        input.value = "";


        input.focus();


        /*
            Small shake animation
        */

        input.classList.remove("wrong-password");


        void input.offsetWidth;


        input.classList.add(
            "wrong-password"
        );

    }

}


/* =========================================================
   ENTER KEY FOR PASSWORD
========================================================= */

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key !== "Enter") {
            return;
        }


        const activeScreen =
            document.querySelector(
                ".screen.active"
            );


        if (!activeScreen) {
            return;
        }


        if (
            activeScreen.id === "screen1"
        ) {

            checkPassword(
                "password1",
                "error1",
                "screen1",
                "screen2"
            );

        }


        else if (
            activeScreen.id === "screen4"
        ) {

            checkPassword(
                "password4",
                "error4",
                "screen4",
                "screen5"
            );

        }


        else if (
            activeScreen.id === "screen6"
        ) {

            checkPassword(
                "password6",
                "error6",
                "screen6",
                "screen7"
            );

        }

    }
);


/* =========================================================
   GIFT BOX
========================================================= */

function openGiftBox() {

    startMusic();


    const giftBox =
        document.getElementById("giftBox");


    const balloonArea =
        document.getElementById("balloonArea");


    const boxHint =
        document.getElementById("boxHint");


    const continueButton =
        document.getElementById("boxContinue");


    if (!giftBox) {
        return;
    }


    /*
        Prevent clicking multiple times
    */

    if (
        giftBox.classList.contains(
            "opening"
        )
    ) {

        return;

    }


    giftBox.classList.add(
        "opening"
    );


    if (boxHint) {

        boxHint.style.opacity = "0";

    }


    /*
        Show balloon after
        gift-box animation.
    */

    setTimeout(
        function() {

            if (balloonArea) {

                balloonArea.classList.add(
                    "show"
                );

            }

        },
        850
    );

}


/* =========================================================
   BALLOON POP
========================================================= */

function popBalloon() {

    startMusic();


    const balloon =
        document.getElementById(
            "birthdayBalloon"
        );


    const continueButton =
        document.getElementById(
            "boxContinue"
        );


    if (!balloon) {
        return;
    }


    if (
        balloon.classList.contains(
            "pop"
        )
    ) {

        return;

    }


    balloon.classList.add(
        "pop"
    );


    /*
        After balloon blast,
        show continue button.
    */

    setTimeout(
        function() {

            if (continueButton) {

                continueButton.classList.remove(
                    "hidden"
                );

                continueButton.animate(
                    [
                        {
                            opacity: 0,
                            transform:
                                "translateY(20px)"
                        },

                        {
                            opacity: 1,
                            transform:
                                "translateY(0)"
                        }
                    ],
                    {
                        duration: 600,
                        easing: "ease-out",
                        fill: "forwards"
                    }
                );

            }

        },
        650
    );

}


/* =========================================================
   PHOTO REVEAL
========================================================= */

function revealPhoto(card) {

    startMusic();


    if (!card) {
        return;
    }


    card.classList.toggle(
        "revealed"
    );

}


/* =========================================================
   INITIAL SETUP
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        /*
            Make sure only screen 1
            is visible at the beginning.
        */

        const screens =
            document.querySelectorAll(
                ".screen"
            );


        screens.forEach(
            function(screen, index) {

                if (index === 0) {

                    screen.classList.add(
                        "active"
                    );

                }

                else {

                    screen.classList.remove(
                        "active"
                    );

                }

            }
        );


        /*
            Put cursor in password box.
        */

        const firstPassword =
            document.getElementById(
                "password1"
            );


        if (firstPassword) {

            setTimeout(
                function() {

                    firstPassword.focus();

                },
                500
            );

        }

    }
);