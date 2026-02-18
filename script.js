document.addEventListener("DOMContentLoaded", () => {
    // === PHASES ===
    const phaseLock = document.getElementById("phase-lock");
    const phaseDecrypt = document.getElementById("phase-decrypt");
    const phaseIdentity = document.getElementById("phase-identity");
    const phaseMain = document.getElementById("phase-main");

    // === ELEMENTS ===
    const btnInitialize = document.getElementById("btn-initialize");
    const btnGrantAccess = document.getElementById("btn-grant-access");
    const progressBar = document.getElementById("progress-bar");
    const codeStream = document.getElementById("code-stream");
    const typewriterText = document.getElementById("typewriter-text");
    const slideImage = document.getElementById("slide-image");
    
    // === HELPER: TRANSITION ===
    function switchPhase(hidePhase, showPhase) {
        hidePhase.style.opacity = "0";
        setTimeout(() => {
            hidePhase.classList.remove("active");
            hidePhase.classList.add("hidden");
            hidePhase.style.display = "none"; // Hard hide

            showPhase.style.display = "flex"; // Flex for centering (except main)
            if(showPhase.id === "phase-main") showPhase.style.display = "block";
            
            showPhase.classList.remove("hidden");
            // Small delay to allow display:flex to apply before opacity transition
            setTimeout(() => {
                showPhase.classList.add("active");
                showPhase.style.opacity = "1";
            }, 50);
        }, 500);
    }

    // === STEP 1: INITIALIZE UNLOCK ===
    btnInitialize.addEventListener("click", () => {
        // Transition Lock -> Decrypt
        switchPhase(phaseLock, phaseDecrypt);
        startDecryption();
    });

    // === STEP 2: DECRYPTION LOGIC ===
    function startDecryption() {
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 2; // Speed
            if(progress > 100) progress = 100;
            
            progressBar.style.width = `${progress}%`;
            
            // Random code text
            const randomCode = Math.random().toString(36).substring(7).toUpperCase();
            codeStream.textContent = `> DECRYPTING_BLOCK_${Math.floor(Math.random()*999)}: ${randomCode}`;

            if(progress === 100) {
                clearInterval(interval);
                setTimeout(() => {
                    // Transition Decrypt -> Identity
                    switchPhase(phaseDecrypt, phaseIdentity);
                }, 500);
            }
        }, 50);
    }

    // === STEP 3: IDENTITY CONFIRMATION ===
    btnGrantAccess.addEventListener("click", () => {
        // Transition Identity -> Main
        switchPhase(phaseIdentity, phaseMain);
        
        // Trigger Final Effects
        setTimeout(() => {
            animateConfetti();
            resetInterval(); // Start slideshow
            typeWriter("HAPPY 14TH BIRTHDAY!", 0, function(){});
            
            // Stop confetti after 8s
            setTimeout(() => {
                cancelAnimationFrame(confettiId);
                const cCtx = confettiCanvas.getContext("2d");
                cCtx.clearRect(0, 0, cWidth, cHeight);
            }, 8000);
        }, 600);
    });


    // ==========================================
    // ===       BACKGROUND EFFECTS (KEPT)    ===
    // ==========================================

    // === MATRIX RAIN ===
    const matrixCanvas = document.getElementById("matrix-canvas");
    const mCtx = matrixCanvas.getContext("2d");
    let mWidth = window.innerWidth;
    let mHeight = window.innerHeight;
    matrixCanvas.width = mWidth;
    matrixCanvas.height = mHeight;

    const katakana = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリ0123456789';
    const letters = katakana.split('');
    const fontSize = 16;
    const columns = mWidth / fontSize;
    const drops = [];
    for (let x = 0; x < columns; x++) drops[x] = 1;

    function drawMatrix() {
        mCtx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        mCtx.fillRect(0, 0, mWidth, mHeight);
        mCtx.fillStyle = '#0F0';
        mCtx.font = fontSize + 'px monospace';
        for (let i = 0; i < drops.length; i++) {
            const text = letters[Math.floor(Math.random() * letters.length)];
            mCtx.fillText(text, i * fontSize, drops[i] * fontSize);
            if (drops[i] * fontSize > mHeight && Math.random() > 0.975) drops[i] = 0;
            drops[i]++;
        }
    }
    setInterval(drawMatrix, 33);

    // === CONFETTI ===
    const confettiCanvas = document.createElement("canvas");
    const cCtx = confettiCanvas.getContext("2d");
    confettiCanvas.style.position = "fixed";
    confettiCanvas.style.top = "0";
    confettiCanvas.style.left = "0";
    confettiCanvas.style.width = "100%";
    confettiCanvas.style.height = "100%";
    confettiCanvas.style.pointerEvents = "none";
    confettiCanvas.style.zIndex = "999"; 
    document.body.appendChild(confettiCanvas);

    let cWidth = window.innerWidth;
    let cHeight = window.innerHeight;
    confettiCanvas.width = cWidth;
    confettiCanvas.height = cHeight;

    const particles = [];
    for (let i = 0; i < 200; i++) {
        particles.push({
            x: Math.random() * cWidth,
            y: Math.random() * cHeight - cHeight,
            vx: Math.random() * 4 - 2,
            vy: Math.random() * 5 + 2,
            color: `hsl(${Math.random() * 360}, 100%, 60%)`,
            size: Math.random() * 6 + 3
        });
    }

    let confettiId;
    function animateConfetti() {
        cCtx.clearRect(0, 0, cWidth, cHeight);
        particles.forEach((p) => {
            p.x += p.vx;
            p.y += p.vy;
            if (p.y > cHeight) { p.y = -10; p.x = Math.random() * cWidth; }
            cCtx.fillStyle = p.color;
            cCtx.beginPath();
            cCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            cCtx.fill();
        });
        confettiId = requestAnimationFrame(animateConfetti);
    }

    // === SLIDESHOW ===
    const images = [
        "Image/WhatsApp Image 2026-02-18 at 12.05.04 PM (1).jpeg", "Image/WhatsApp Image 2026-02-18 at 12.05.04 PM.jpeg",
        "Image/WhatsApp Image 2026-02-18 at 12.05.05 PM (1).jpeg", "Image/WhatsApp Image 2026-02-18 at 12.05.05 PM.jpeg",
        "Image/WhatsApp Image 2026-02-18 at 12.05.06 PM (1).jpeg", "Image/WhatsApp Image 2026-02-18 at 12.05.06 PM.jpeg",
        "Image/WhatsApp Image 2026-02-18 at 12.05.07 PM (1).jpeg", "Image/WhatsApp Image 2026-02-18 at 12.05.10 PM.jpeg",
        "Image/WhatsApp Image 2026-02-18 at 12.05.12 PM (1).jpeg", "Image/WhatsApp Image 2026-02-18 at 12.05.13 PM.jpeg",
        "Image/WhatsApp Image 2026-02-18 at 12.05.14 PM.jpeg", "Image/WhatsApp Image 2026-02-18 at 12.05.15 PM (2).jpeg",
        "Image/WhatsApp Image 2026-02-18 at 12.05.17 PM (1).jpeg", "Image/WhatsApp Image 2026-02-18 at 12.05.17 PM (2).jpeg",
        "Image/WhatsApp Image 2026-02-18 at 12.05.28 PM.jpeg", "Image/WhatsApp Image 2026-02-18 at 12.05.36 PM.jpeg",
        "Image/WhatsApp Image 2026-02-18 at 12.05.40 PM (1).jpeg", "Image/WhatsApp Image 2026-02-18 at 12.05.42 PM (1).jpeg"
    ];

    const currentSlideSpan = document.getElementById("current-slide");
    const totalSlidesSpan = document.getElementById("total-slides");
    let currentIndex = 0;
    let slideInterval;
    let isPlaying = true;

    function showSlide(index) {
        if (index >= images.length) currentIndex = 0;
        else if (index < 0) currentIndex = images.length - 1;
        else currentIndex = index;

        slideImage.style.opacity = 0;
        setTimeout(() => {
            slideImage.src = images[currentIndex];
            slideImage.style.opacity = 1;
        }, 200);
        currentSlideSpan.textContent = currentIndex + 1;
    }
    
    function nextSlide() { showSlide(currentIndex + 1); }
    function prevSlide() { showSlide(currentIndex - 1); }
    function resetInterval() {
        if(isPlaying) { clearInterval(slideInterval); slideInterval = setInterval(nextSlide, 3000); }
    }

    // Slideshow Interaction
    document.getElementById("next-btn").addEventListener("click", () => { nextSlide(); resetInterval(); });
    document.getElementById("prev-btn").addEventListener("click", () => { prevSlide(); resetInterval(); });
    document.getElementById("pause-btn").addEventListener("click", () => {
        if(isPlaying) { clearInterval(slideInterval); document.getElementById("pause-btn").textContent = "PLAY"; }
        else { resetInterval(); document.getElementById("pause-btn").textContent = "PAUSE"; }
        isPlaying = !isPlaying;
    });
    totalSlidesSpan.textContent = images.length;
    showSlide(0);

    // 3D Tilt
    const slideshowFrame = document.querySelector(".slideshow-frame");
    slideshowFrame.addEventListener("mousemove", (e) => {
        const rect = slideshowFrame.getBoundingClientRect();
        const xRot = (0.5 - (e.clientY - rect.top) / rect.height) * 30;
        const yRot = ((e.clientX - rect.left) / rect.width - 0.5) * 30;
        slideImage.style.transform = `rotateX(${xRot}deg) rotateY(${yRot}deg) scale(1.05)`;
    });
    slideshowFrame.addEventListener("mouseleave", () => {
        slideImage.style.transform = `rotateX(0deg) rotateY(0deg) scale(1)`;
    });

    // Typewriter
    function typeWriter(text, i, fnCallback) {
        if (i < (text.length)) {
            typewriterText.innerHTML = text.substring(0, i+1) + '<span class="cursor" aria-hidden="true"></span>';
            setTimeout(function() { typeWriter(text, i + 1, fnCallback) }, 100);
        } else if (typeof fnCallback == 'function') setTimeout(fnCallback, 700);
    }
});
