
/* =========================================
   WEBSITE MÓN QUÀ GIÁNG SINH
========================================= */

const PASSWORD = "2801";
const TOTAL_PHOTOS = 8;

const screens = document.querySelectorAll(".screen");
const loginCard = document.querySelector(".login-card");

function showScreen(id) {
    screens.forEach(screen => screen.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

/* =========================================
   MẬT KHẨU
========================================= */

let enteredPassword = "";

const dots = document.querySelectorAll("#passwordDots span");
const errorText = document.getElementById("error");

function updatePassword() {
    dots.forEach((dot, index) => {
        dot.classList.toggle("filled", index < enteredPassword.length);
    });
}

function addNumber(number) {
    if (enteredPassword.length >= 4) return;

    enteredPassword += number;
    updatePassword();
    errorText.textContent = "";
}

function deleteNumber() {
    enteredPassword = enteredPassword.slice(0, -1);
    updatePassword();
}

function clearPassword() {
    enteredPassword = "";
    updatePassword();
    errorText.textContent = "";
}

document.querySelectorAll("[data-number]").forEach(button => {
    button.addEventListener("click", () => {
        addNumber(button.dataset.number);
    });
});

document.getElementById("clear").addEventListener("click", clearPassword);
document.getElementById("delete").addEventListener("click", deleteNumber);

document.addEventListener("keydown", event => {
    if (!document.getElementById("login").classList.contains("active")) return;

    if (/^[0-9]$/.test(event.key)) {
        addNumber(event.key);
    } else if (event.key === "Backspace") {
        deleteNumber();
    } else if (event.key === "Enter") {
        unlockGift();
    }
});

document.getElementById("unlock").addEventListener("click", unlockGift);

function unlockGift() {
    if (enteredPassword === PASSWORD) {
        errorText.textContent = "";
        startChristmas();
    } else {
        errorText.textContent = "Mật khẩu không chính xác, thử lại nhé!";
        loginCard.classList.remove("shake");
        void loginCard.offsetWidth;
        loginCard.classList.add("shake");
        clearPassword();
    }
}

/* =========================================
   TUYẾT RƠI
========================================= */

const backgroundCanvas = document.getElementById("background");
const bgCtx = backgroundCanvas.getContext("2d");

let snowflakes = [];
let bgWidth = 0;
let bgHeight = 0;

function resizeBackground() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    bgWidth = window.innerWidth;
    bgHeight = window.innerHeight;

    backgroundCanvas.width = bgWidth * dpr;
    backgroundCanvas.height = bgHeight * dpr;
    backgroundCanvas.style.width = bgWidth + "px";
    backgroundCanvas.style.height = bgHeight + "px";

    bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    snowflakes = Array.from({ length: 180 }, () => ({
        x: Math.random() * bgWidth,
        y: Math.random() * bgHeight,
        radius: Math.random() * 2.5 + .5,
        speed: Math.random() * 1.1 + .35,
        wind: Math.random() * .7 - .35,
        opacity: Math.random() * .65 + .2
    }));
}

function drawBackgroundSnow() {
    bgCtx.clearRect(0, 0, bgWidth, bgHeight);

    snowflakes.forEach(flake => {
        flake.y += flake.speed;
        flake.x += flake.wind + Math.sin(flake.y * .01) * .25;

        if (flake.y > bgHeight + 5) {
            flake.y = -5;
            flake.x = Math.random() * bgWidth;
        }

        if (flake.x > bgWidth) flake.x = 0;
        if (flake.x < 0) flake.x = bgWidth;

        bgCtx.beginPath();
        bgCtx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        bgCtx.fillStyle = `rgba(255,255,255,${flake.opacity})`;
        bgCtx.shadowBlur = 7;
        bgCtx.shadowColor = "#d9efff";
        bgCtx.fill();
    });

    requestAnimationFrame(drawBackgroundSnow);
}

resizeBackground();
drawBackgroundSnow();

/* =========================================
   CẢNH ÁNH SÁNG HỘI TỤ
========================================= */

const sceneCanvas = document.getElementById("sceneCanvas");
const sceneCtx = sceneCanvas.getContext("2d");

let sceneWidth = 0;
let sceneHeight = 0;
let particles = [];
let sceneStartTime = 0;
let sceneAnimationFrame = null;

function resizeScene() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    sceneWidth = window.innerWidth;
    sceneHeight = window.innerHeight;

    sceneCanvas.width = sceneWidth * dpr;
    sceneCanvas.height = sceneHeight * dpr;
    sceneCanvas.style.width = sceneWidth + "px";
    sceneCanvas.style.height = sceneHeight + "px";

    sceneCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function random(min, max) {
    return Math.random() * (max - min) + min;
}

function createParticle(x, y, color, size = 2) {
    const startX = random(0, sceneWidth);
    const startY = random(0, sceneHeight);

    particles.push({
        x: startX,
        y: startY,
        startX,
        startY,
        targetX: x,
        targetY: y,
        color,
        size: random(size * .55, size * 1.6),
        delay: random(0, 2300),
        twinkle: random(0, Math.PI * 2),
        spin: random(2, 7),
        alpha: 0
    });
}

function buildScene() {
    particles = [];

    const cx = sceneWidth / 2;
    const baseY = sceneHeight * .77;
    const treeHeight = Math.min(sceneHeight * .43, sceneWidth * .43);
    const treeWidth = treeHeight * .57;

    /* CÂY THÔNG */
    const treeColors = [
        "#e8c77b", "#fff0b9", "#80d8e8",
        "#bceaff", "#f5f1db", "#d5a94e"
    ];

    for (let i = 0; i < 1600; i++) {
        const t = Math.random();
        const y = baseY - t * treeHeight;
        const width = (1 - t) * treeWidth;
        const x = cx + random(-width, width);

        createParticle(
            x,
            y + random(-3, 3),
            treeColors[Math.floor(Math.random() * treeColors.length)],
            random(1, 2.8)
        );
    }

    /* NGÔI SAO TRÊN ĐỈNH */
    for (let i = 0; i < 100; i++) {
        const angle = Math.random() * Math.PI * 2;
        const radius = random(1, 20);

        createParticle(
            cx + Math.cos(angle) * radius,
            baseY - treeHeight - 22 + Math.sin(angle) * radius,
            "#fff1a8",
            random(2, 4)
        );
    }

    /* QUẢ CHÂU TRANG TRÍ */
    for (let i = 0; i < 120; i++) {
        const t = random(.1, .95);
        const y = baseY - t * treeHeight;
        const width = (1 - t) * treeWidth;

        createParticle(
            cx + random(-width, width),
            y,
            Math.random() > .5 ? "#ff6478" : "#ffe7a0",
            random(2, 4)
        );
    }

    /* NGÔI NHÀ */
    const houseX = cx + treeWidth * .95;
    const houseY = baseY - 50;
    const houseW = Math.min(105, sceneWidth * .16);
    const houseH = houseW * .65;

    for (let i = 0; i < 220; i++) {
        const edge = Math.floor(Math.random() * 4);
        let x, y;

        if (edge === 0 || edge === 2) {
            x = houseX + random(-houseW / 2, houseW / 2);
            y = houseY + (edge === 0 ? -houseH / 2 : houseH / 2);
        } else {
            x = houseX + (edge === 1 ? houseW / 2 : -houseW / 2);
            y = houseY + random(-houseH / 2, houseH / 2);
        }

        createParticle(x, y, "#f6d99b", 2);
    }

    /* MÁI NHÀ */
    for (let i = 0; i < 110; i++) {
        const t = Math.random();

        createParticle(
            houseX - houseW / 2 + t * houseW,
            houseY - houseH / 2 - Math.min(t, 1 - t) * houseH * .65,
            "#e8c77b",
            2
        );
    }

    /* CỬA SỔ */
    for (let i = 0; i < 50; i++) {
        createParticle(
            houseX + random(-houseW * .3, houseW * .3),
            houseY + random(-houseH * .15, houseH * .25),
            "#fff0a8",
            2.5
        );
    }

    /* NGƯỜI TUYẾT */
    const snowX = cx - treeWidth * 1.05;
    const snowY = baseY - 20;

    function makeCircle(x, y, radius, count, color) {
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const r = radius + random(-3, 3);

            createParticle(
                x + Math.cos(angle) * r,
                y + Math.sin(angle) * r,
                color,
                random(1.5, 3)
            );
        }
    }

    makeCircle(snowX, snowY - 25, 30, 130, "#e9f7ff");
    makeCircle(snowX, snowY + 25, 43, 180, "#d7efff");

    createParticle(snowX - 10, snowY - 30, "#26394d", 4);
    createParticle(snowX + 10, snowY - 30, "#26394d", 4);

    for (let i = 0; i < 12; i++) {
        createParticle(
            snowX + 14 + i,
            snowY - 23 + i * .3,
            "#e89a47",
            2
        );
    }

    /* KHĂN QUÀNG */
    for (let i = 0; i < 55; i++) {
        createParticle(
            snowX + random(-25, 25),
            snowY - 2,
            "#d84c60",
            2.5
        );
    }

    /* ÁNH SÁNG LẤP LÁNH XUNG QUANH */
    for (let i = 0; i < 260; i++) {
        createParticle(
            random(0, sceneWidth),
            random(sceneHeight * .2, sceneHeight * .85),
            Math.random() > .5 ? "#8edfff" : "#ffe6a0",
            random(.5, 1.5)
        );
    }
}

function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
}

function animateScene() {
    sceneCtx.clearRect(0, 0, sceneWidth, sceneHeight);

    const elapsed = performance.now() - sceneStartTime;

    particles.forEach(p => {
        const localTime = Math.max(0, elapsed - p.delay);
        const progress = Math.min(localTime / 3000, 1);
        const eased = easeOutCubic(progress);

        const dx = p.targetX - p.startX;
        const dy = p.targetY - p.startY;

        const angle = (1 - eased) * p.spin * Math.PI;
        const spiralRadius = (1 - eased) * 42;

        p.x = p.startX + dx * eased + Math.cos(angle) * spiralRadius;
        p.y = p.startY + dy * eased + Math.sin(angle) * spiralRadius;

        p.alpha = Math.min(1, progress * 1.6);

        const twinkle = .72 + Math.sin(elapsed * .004 + p.twinkle) * .28;

        sceneCtx.beginPath();
        sceneCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        sceneCtx.fillStyle = p.color;
        sceneCtx.globalAlpha = p.alpha * twinkle;
        sceneCtx.shadowBlur = p.size * 5;
        sceneCtx.shadowColor = p.color;
        sceneCtx.fill();
    });

    sceneCtx.globalAlpha = 1;
    sceneCtx.shadowBlur = 0;

    if (document.getElementById("christmas").classList.contains("active")) {
        sceneAnimationFrame = requestAnimationFrame(animateScene);
    }
}

function startChristmas() {
    showScreen("christmas");

    resizeScene();
    buildScene();

    sceneStartTime = performance.now();

    if (sceneAnimationFrame) {
        cancelAnimationFrame(sceneAnimationFrame);
    }

    animateScene();
}

/* =========================================
   CHUYỂN SANG LỜI CHÚC
========================================= */

document.getElementById("continue").addEventListener("click", () => {
    if (sceneAnimationFrame) {
        cancelAnimationFrame(sceneAnimationFrame);
    }

    showScreen("greeting");
});

/* =========================================
   ALBUM ẢNH
========================================= */

let currentPhoto = 0;
let slideshowTimer = null;

const mainPhoto = document.getElementById("mainPhoto");
const albumNumber = document.getElementById("albumNumber");
const gallery = document.getElementById("gallery");

function createGallery() {
    gallery.innerHTML = "";

    for (let i = 1; i <= TOTAL_PHOTOS; i++) {
        const img = document.createElement("img");

        img.src = `images/${i}.jpg`;
        img.alt = `Kỷ niệm ${i}`;

        img.addEventListener("click", () => {
            showPhoto(i - 1);
            restartSlideshow();
        });

        gallery.appendChild(img);
    }
}

function showPhoto(index) {
    currentPhoto = (index + TOTAL_PHOTOS) % TOTAL_PHOTOS;

    mainPhoto.style.opacity = "0";
    mainPhoto.style.transform = "scale(.96)";

    setTimeout(() => {
        mainPhoto.src = `images/${currentPhoto + 1}.jpg`;

        albumNumber.textContent =
            `${String(currentPhoto + 1).padStart(2, "0")} / 08`;

        mainPhoto.style.opacity = "1";
        mainPhoto.style.transform = "scale(1)";
    }, 200);

    [...gallery.children].forEach((img, i) => {
        img.classList.toggle("active", i === currentPhoto);
    });
}

mainPhoto.style.transition = "opacity .3s, transform .3s";

document.getElementById("prevPhoto").addEventListener("click", () => {
    showPhoto(currentPhoto - 1);
    restartSlideshow();
});

document.getElementById("nextPhoto").addEventListener("click", () => {
    showPhoto(currentPhoto + 1);
    restartSlideshow();
});

function startSlideshow() {
    clearInterval(slideshowTimer);

    slideshowTimer = setInterval(() => {
        if (document.getElementById("album").classList.contains("active")) {
            showPhoto(currentPhoto + 1);
        }
    }, 4500);
}

function restartSlideshow() {
    startSlideshow();
}

document.getElementById("openAlbum").addEventListener("click", () => {
    showScreen("album");
    createGallery();
    showPhoto(0);
    startSlideshow();
});

/* =========================================
   XEM LẠI TỪ ĐẦU
========================================= */

document.getElementById("replay").addEventListener("click", () => {
    clearInterval(slideshowTimer);

    if (sceneAnimationFrame) {
        cancelAnimationFrame(sceneAnimationFrame);
    }

    currentPhoto = 0;
    clearPassword();
    showScreen("login");
});

/* =========================================
   THAY ĐỔI KÍCH THƯỚC MÀN HÌNH
========================================= */

window.addEventListener("resize", () => {
    resizeBackground();
    resizeScene();

    if (document.getElementById("christmas").classList.contains("active")) {
        buildScene();
        sceneStartTime = performance.now();
    }
});
