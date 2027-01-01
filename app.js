// Daftar foto & caption romantis
const memories = [
  {
    src: "gambar/foto1.png",
    caption: "Dia nih orang paling favorit yang selalu aku bawa ke tahun baru.",
    location: "Pantai • Hari Cerah"
  },
  {
    src: "gambar/foto2.png",
    caption: "Peace dulu, semoga di 2027 kita makin kompak dan makin bahagia.",
    location: "Pantai • Momen Favorit"
  },
  {
    src: "gambar/foto3.png",
    caption: "Senderan paling nyaman buat nutup tahun kemarin dan mulai tahun baru.",
    location: "Pantai • Menunggu Senja"
  },
  {
    src: "gambar/foto4.png",
    caption: "Semoga hati kita selalu setenang sore itu di sepanjang 2027.",
    location: "Pantai • Sore Tenang"
  },
  {
    src: "gambar/foto5.png",
    caption: "Langitnya cantik banget, tapi tetap kamu alasan utamaku tersenyum.",
    location: "Pantai • Golden Hour"
  },
  {
    src: "gambar/foto6.png",
    caption: "Pegang terus tanganku ya, melewati semua musim di tahun 2027.",
    location: "Pantai • Siluet Sunset"
  },
  {
    src: "gambar/foto7.png",
    caption: "Foto bareng sunset, berharap semua mimpi indah kita segera tercapai.",
    location: "Pantai • Senja Merah"
  },
  {
    src: "gambar/foto8.png",
    caption: "Semoga langkah kita di tahun baru ini selalu bebas dan penuh tawa.",
    location: "Air Terjun • Petualangan"
  },
  {
    src: "gambar/foto9.png",
    caption: "Basah kuyup nggak masalah, asal kamu selalu ada di sampingku.",
    location: "Air Terjun • Bareng Kamu"
  },
  {
    src: "gambar/foto10.png",
    caption: "Happy New Year, Nadin! Terima kasih sudah jadi teman perjalanan terbaikku.",
    location: "Air Terjun • Awal yang Baru"
  }
];

let currentIndex = 0;

const mainPhoto = document.getElementById("mainPhoto");
const captionText = document.getElementById("captionText");
const locationTag = document.getElementById("locationTag");
const counter = document.getElementById("counter");
const polaroidCard = document.getElementById("polaroidCard");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const thumbsContainer = document.getElementById("thumbs");

// Buat thumbnail
memories.forEach((item, index) => {
  const img = document.createElement("img");
  img.src = item.src;
  img.alt = `Foto ${index + 1}`;
  img.className = "thumb";
  img.addEventListener("click", () => showPhoto(index));
  thumbsContainer.appendChild(img);
});

const thumbEls = document.querySelectorAll(".thumb");

function showPhoto(index) {
  currentIndex = (index + memories.length) % memories.length;

  mainPhoto.classList.add("fade");
  setTimeout(() => {
    mainPhoto.src = memories[currentIndex].src;
    captionText.textContent = memories[currentIndex].caption;
    locationTag.textContent = memories[currentIndex].location;
    counter.textContent = `${currentIndex + 1} / ${memories.length}`;

    thumbEls.forEach((el, i) => {
      el.classList.toggle("active", i === currentIndex);
    });

    const tilts = [-1.6, 1.2, -0.8, 1.5, -1.2];
    polaroidCard.style.transform = `rotate(${tilts[currentIndex % tilts.length]}deg)`;

    mainPhoto.classList.remove("fade");
  }, 220);
}

polaroidCard.addEventListener("click", () => showPhoto(currentIndex + 1));
nextBtn.addEventListener("click", () => showPhoto(currentIndex + 1));
prevBtn.addEventListener("click", () => showPhoto(currentIndex - 1));

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") showPhoto(currentIndex + 1);
  if (e.key === "ArrowLeft") showPhoto(currentIndex - 1);
});

showPhoto(0);

// Modal Surat Cinta
const letterModal = document.getElementById("letterModal");
document.getElementById("openLetterBtn").addEventListener("click", () => {
  letterModal.classList.add("open");
  launchFirework();
  setTimeout(launchFirework, 300);
});
document.getElementById("closeLetterBtn").addEventListener("click", () => {
  letterModal.classList.remove("open");
});
letterModal.addEventListener("click", (e) => {
  if (e.target === letterModal) letterModal.classList.remove("open");
});

// Fireworks Canvas Animation
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const colors = ["#f6d38b", "#ff9a9e", "#ffd1c1", "#ffffff", "#f3a683"];

function launchFirework(x, y) {
  const originX = x !== undefined ? x : Math.random() * canvas.width * 0.8 + canvas.width * 0.1;
  const originY = y !== undefined ? y : Math.random() * canvas.height * 0.45 + canvas.height * 0.08;
  const color = colors[Math.floor(Math.random() * colors.length)];
  const count = 36;

  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
    const speed = 1.8 + Math.random() * 3.8;
    particles.push({
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      color: Math.random() > 0.25 ? color : "#fff8f0",
      size: 1.5 + Math.random() * 2.2,
      decay: 0.012 + Math.random() * 0.012
    });
  }
}

function animateFireworks() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.035; // gravity
    p.alpha -= p.decay;

    if (p.alpha <= 0) {
      particles.splice(i, 1);
      continue;
    }

    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(animateFireworks);
}
animateFireworks();

// Gift Welcome Screen
const giftScreen = document.getElementById("giftScreen");
function openGift() {
  giftScreen.classList.add("hidden");
  launchFirework();
  setTimeout(launchFirework, 250);
  setTimeout(launchFirework, 550);
  setTimeout(launchFirework, 900);
}

document.getElementById("openGiftBtn").addEventListener("click", openGift);
document.getElementById("giftBox").addEventListener("click", openGift);

document.getElementById("burstBtn").addEventListener("click", () => {
  launchFirework();
  setTimeout(launchFirework, 200);
  setTimeout(launchFirework, 450);
});

// Kembang api sesekali muncul otomatis
setInterval(() => {
  if (giftScreen.classList.contains("hidden")) {
    launchFirework();
  }
}, 3200);
