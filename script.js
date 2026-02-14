document.addEventListener("DOMContentLoaded", () => {
    // Elements
    const envelope = document.getElementById("envelope-container");
    const letter = document.getElementById("letter-container");
    const noBtn = document.getElementById("no-btn");
    const yesBtn = document.getElementById("yes-btn");
    const music = document.getElementById("bg-music");
    const catImg = document.getElementById("letter-cat");

    let yesScale = 1;
    let messageIndex = 0;
    const guiltMessages = ["No", "Are you sure?", "Really sure??", "Think again!", "Last chance...", "You're breaking my heart ;("];

    // 1. OPEN ENVELOPE & PLAY MUSIC
    envelope.addEventListener("click", () => {
        console.log("Envelope clicked!"); // This helps us debug
        
        // Music attempt
        if (music) {
            music.play().catch(err => console.log("Music play blocked: ", err));
        }

        envelope.style.display = "none";
        letter.style.display = "flex";

        setTimeout(() => {
            document.querySelector(".letter-window").classList.add("open");
        }, 50);

        setTimeout(() => {
            document.getElementById("initial-state").style.display = "none";
            document.getElementById("normal-state").style.display = "block";
        }, 2500);
    });

    // 2. NO BUTTON CHAOS
    noBtn.addEventListener("click", (e) => {
        document.body.classList.add("shake-screen");
        setTimeout(() => document.body.classList.remove("shake-screen"), 300);

        yesScale += 0.6;
        yesBtn.style.transform = `scale(${yesScale})`;
        
        messageIndex = (messageIndex + 1) % guiltMessages.length;
        noBtn.textContent = guiltMessages[messageIndex];
    });

    // 3. YES BUTTON (THE FINALE)
    yesBtn.addEventListener("click", () => {
        document.getElementById("letter-title").textContent = ":0:0 YIPEEEEE !";
        catImg.src = "cat_dance.png"; 
        
        document.querySelector(".letter-window").classList.add("final");
        document.getElementById("letter-buttons").style.display = "none";
        document.getElementById("final-text").style.display = "block";

        // Heart shower
        setInterval(createHeart, 150);

        // Timeline: Dance -> End -> Funny Pics
        setTimeout(() => {
            catImg.src = "cat_end.png";
            
            setTimeout(() => {
                catImg.style.display = "none";
                const carousel = document.getElementById("image-carousel");
                carousel.style.display = "block";
                startCarousel();
            }, 3000);
        }, 3000);
    });

    function createHeart() {
        const heart = document.createElement("div");
        heart.innerHTML = "❤️";
        heart.classList.add("heart-particle");
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = Math.random() * 2 + 3 + "s";
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 5000);
    }

    function startCarousel() {
        let currentImg = 0;
        const images = document.querySelectorAll(".carousel-img");
        if (images.length > 0) {
            images[0].classList.add("active");
            setInterval(() => {
                images[currentImg].classList.remove("active");
                currentImg = (currentImg + 1) % images.length;
                images[currentImg].classList.add("active");
            }, 2000);
        }
    }
});