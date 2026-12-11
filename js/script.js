/* =====================================
   CERITA UNTUK ESTHER
===================================== */

const stories = [
  `Hai, kamu.

Sebelumnya, aku nggak tahu harus mulai dari mana. Ada banyak hal yang sebenarnya pengen aku ceritain ke kamu.

Mulai dari kenangan kita dulu, hal-hal kecil yang masih aku inget, sampai beberapa kesalahan yang pernah aku lakukan.

Mungkin buat kamu, sebagian dari cerita ini sudah lama berlalu. Tapi entah kenapa, terkadang aku masih suka kepikiran tentang masa-masa itu.

Aku cuma pengen kamu tahu kalau selama kita saling mengenal, ada banyak hal yang ternyata berarti buat aku.

Jadi, kalau kamu punya sedikit waktu, aku harap kamu mau membaca semuanya.`,

  `Kalau dipikir-pikir, kita sudah saling mengenal cukup lama, ya.

Dari kelas 7 SMP, lanjut kelas 8, sampai akhirnya kelas 9. Rasanya banyak banget cerita yang pernah kita lewati.

Dulu mungkin semuanya terasa biasa saja, karena kita menjalaninya setiap hari tanpa pernah berpikir kalau suatu saat nanti semua itu cuma akan menjadi kenangan.

Aku masih ingat masa-masa ketika kita bisa saling cerita, bercanda, dan menghabiskan waktu bersama.

Aku senang karena dulu pernah punya seseorang seperti kamu.`,

  `HAHAHA, aku masih ingat banget bagaimana senangnya aku setiap kali bisa call sama kamu.

Lucu kalau diingat sekarang. Kadang kamu malah nge-mute aku, sementara aku tetap asyik ngomong sendiri panjang lebar.

Entah kamu sebenarnya mendengarkan atau nggak, yang jelas aku tetap senang.

Bahkan terkadang aku nggak tahu mau membicarakan apa, tapi rasanya tetap pengen saja menghabiskan waktu lebih lama sama kamu.

Ternyata sesederhana itu dulu caraku merasa bahagia.`,

  `Selain call, aku juga masih ingat betapa senangnya aku setiap kali kamu ngajak fotbar.

Serius, mungkin kelihatannya sepele, tapi aku senang banget kalau diajak foto bareng kamu.

Sekarang foto-fotonya memang sudah nggak ada. Sayang banget, ya. Padahal kalau masih tersimpan, mungkin sesekali aku bisa melihatnya lagi sambil mengingat bagaimana kita dulu.

Tapi walaupun fotonya sudah nggak ada, bukan berarti semua momennya ikut hilang begitu saja.

Aku masih ingat perasaan senangnya.`,

  `Ada satu hal yang ingin aku sampaikan, yaitu terima kasih.

Terima kasih karena sudah menemani aku sejak kelas 7 sampai kelas 9 SMP.

Terima kasih karena sudah mau mendengarkan cerita-ceritaku, meluangkan waktu untukku, dan memberikan banyak dukungan selama kita saling mengenal.

Bahkan sekarang, ketika kita sudah sama-sama berada di jenjang SMK, kamu masih sempat memberikan dukungan buat aku.

Jujur, aku menghargai itu semua.`,

  `Di balik semua kenangan menyenangkan itu, ada satu hal yang sampai sekarang ingin aku akui.

Waktu kelas 9 SMP, aku pernah mengambil keputusan untuk memilih perempuan lain.

Aku sadar, keputusan itu mungkin membuat kamu kecewa dan menyakiti perasaan kamu.

Aku nggak mau mencari alasan untuk membenarkan apa yang pernah aku lakukan.

Kalau memang saat itu aku sudah membuat kamu merasa nggak dihargai, aku benar-benar minta maaf.

Maaf karena pernah membuat kamu kecewa.

Aku nggak bisa mengubah apa yang sudah terjadi. Tapi setidaknya aku ingin mengakui kesalahanku dan meminta maaf dengan sungguh-sungguh.`,

  `Sekarang semuanya sudah nggak seperti dulu lagi, ya.

Kita sudah punya kesibukan masing-masing, lingkungan yang berbeda, teman-teman baru, dan cerita kehidupan yang mungkin sudah nggak sama seperti waktu SMP.

Tapi satu hal yang ingin aku sampaikan, aku nggak pernah menganggap semua waktu yang pernah kita habiskan bersama sebagai sesuatu yang sia-sia.

Aku nggak menulis semua ini supaya kamu merasa kasihan atau merasa harus memberikan kesempatan lagi kepadaku.

Aku hanya ingin kamu tahu bahwa aku masih menghargai semua kebaikanmu.`,

  `Akhirnya sampai juga di halaman terakhir.

Aku nggak tahu setelah membaca semua ini kamu akan berpikir apa.

Tapi aku berharap setidaknya kamu tahu satu hal.

Aku pernah benar-benar senang bisa mengenal kamu.

Aku senang pernah call berjam-jam, senang ketika diajak fotbar, senang bisa berbagi cerita, dan senang karena dulu kita pernah punya banyak waktu untuk satu sama lain.

Terima kasih sudah menjadi bagian dari perjalanan hidupku.

Sekali lagi, aku minta maaf untuk keputusan dan kesalahan yang pernah aku lakukan.

Aku cuma berharap kamu selalu bahagia, selalu dikelilingi orang-orang baik, dan semoga semua hal yang sedang kamu perjuangkan bisa berjalan dengan lancar.

Jangan lupa jaga diri kamu, ya.

Terima kasih sudah pernah hadir.
Terima kasih untuk semua cerita.

Dari aku,
Fadhiil ♡`,
];

/* =====================================
   ELEMENT HTML
===================================== */

const intro = document.getElementById("intro");
const section = document.getElementById("bookSection");
const bookElement = document.getElementById("book");

const canvas = document.getElementById("animationCanvas");
const ctx = canvas.getContext("2d");

const openButton = document.getElementById("openBook");
const closeButton = document.getElementById("closeBook");

const prevButton = document.getElementById("prevBtn");
const nextButton = document.getElementById("nextBtn");

const counter = document.getElementById("pageCounter");

/* =====================================
   VARIABEL BUKU
===================================== */

let pageFlip = null;
let isInitialized = false;
let isOpening = false;

/* =====================================
   ANIMASI SAKURA DAN KEMBANG API
===================================== */

let width = 0;
let height = 0;

let animationId = null;
let lastFirework = 0;
let lastTime = 0;

const petals = [];
const stars = [];
const fireworks = [];

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

function random(min, max) {
  return Math.random() * (max - min) + min;
}

// Mengatur ukuran canvas

function resizeCanvas() {
  const rect = intro.getBoundingClientRect();

  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  width = rect.width;
  height = rect.height;

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  canvas.style.width = width + "px";
  canvas.style.height = height + "px";

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

// Membuat kelopak sakura

function createPetal() {
  return {
    x: random(0, width),
    y: random(-height, height),

    size: random(5, 10),

    speed: random(0.5, 1.4),
    sway: random(0.5, 1.8),

    rotation: random(0, Math.PI * 2),
    rotationSpeed: random(-0.025, 0.025),

    opacity: random(0.3, 0.8),

    color: Math.random() > 0.5 ? "#ffb7d5" : "#ffe1ed",
  };
}

// Membuat bintang

function createStars() {
  stars.length = 0;

  for (let i = 0; i < 45; i++) {
    stars.push({
      x: random(0, width),
      y: random(0, height),

      size: random(0.5, 1.8),

      opacity: random(0.2, 0.8),
      speed: random(0.01, 0.035),
    });
  }
}

// Menggambar kelopak

function drawPetal(p) {
  ctx.save();

  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);

  ctx.globalAlpha = p.opacity;
  ctx.fillStyle = p.color;

  ctx.beginPath();

  ctx.ellipse(0, 0, p.size * 0.55, p.size, 0, 0, Math.PI * 2);

  ctx.fill();
  ctx.restore();
}

// Menggambar dan menggerakkan kelopak

function updatePetals(delta) {
  const factor = delta / 16.67;

  petals.forEach((p, index) => {
    p.y += p.speed * factor;

    p.x += Math.sin(p.y * 0.012) * p.sway * factor;

    p.rotation += p.rotationSpeed * factor;

    if (p.y > height + 20) {
      petals[index] = createPetal();
      petals[index].y = -20;
    }

    drawPetal(p);
  });
}

// Membuat kembang api

function createFirework() {
  const x = random(width * 0.12, width * 0.88);
  const y = random(height * 0.1, height * 0.5);

  const colors = ["#ff9ecb", "#ffd6e7", "#ffe6a6", "#ffffff", "#e9b7ff"];

  const color = colors[Math.floor(Math.random() * colors.length)];

  const count = 42;

  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    const speed = random(0.8, 3);

    fireworks.push({
      x,
      y,

      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,

      life: 1,
      decay: random(0.012, 0.025),

      size: random(1, 2.5),
      color,
    });
  }
}

// Menggambar kembang api

function drawFireworks(delta) {
  const factor = delta / 16.67;

  for (let i = fireworks.length - 1; i >= 0; i--) {
    const p = fireworks[i];

    p.x += p.vx * factor;
    p.y += p.vy * factor;

    p.vx *= Math.pow(0.985, factor);
    p.vy *= Math.pow(0.985, factor);

    p.vy += 0.015 * factor;

    p.life -= p.decay * factor;

    if (p.life <= 0) {
      fireworks.splice(i, 1);
      continue;
    }

    ctx.globalAlpha = p.life;

    ctx.fillStyle = p.color;

    ctx.shadowBlur = 10;
    ctx.shadowColor = p.color;

    ctx.beginPath();

    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

    ctx.fill();
  }

  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
}

// Menggambar bintang berkelap-kelip

function drawStars(delta) {
  const factor = delta / 16.67;

  stars.forEach((star) => {
    star.opacity += star.speed * factor;

    if (star.opacity > 0.9 || star.opacity < 0.15) {
      star.speed *= -1;
    }

    ctx.globalAlpha = star.opacity;

    ctx.fillStyle = "#fff0f6";

    ctx.beginPath();

    ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);

    ctx.fill();
  });

  ctx.globalAlpha = 1;
}

// Loop animasi

function animate(time) {
  if (document.hidden || intro.classList.contains("intro-leaving")) {
    animationId = null;
    return;
  }

  const delta = Math.min(time - (lastTime || time), 32);

  lastTime = time;

  ctx.clearRect(0, 0, width, height);

  drawStars(delta);
  updatePetals(delta);
  drawFireworks(delta);

  // Kembang api muncul setiap beberapa detik

  if (time - lastFirework > random(1600, 3000)) {
    createFirework();
    lastFirework = time;
  }

  animationId = requestAnimationFrame(animate);
}

// Memulai animasi

function startAnimation() {
  if (reducedMotion || animationId !== null) return;

  lastTime = 0;
  animationId = requestAnimationFrame(animate);
}

// Menghentikan animasi

function stopAnimation() {
  if (animationId !== null) {
    cancelAnimationFrame(animationId);
    animationId = null;
  }
}

// Inisialisasi animasi

function initializeAnimation() {
  resizeCanvas();

  petals.length = 0;

  for (let i = 0; i < 32; i++) {
    petals.push(createPetal());
  }

  createStars();

  startAnimation();
}

window.addEventListener("resize", () => {
  resizeCanvas();
  createStars();
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopAnimation();
  } else if (!intro.classList.contains("intro-leaving")) {
    startAnimation();
  }
});

/* =====================================
   MEMBUAT HALAMAN KERTAS
===================================== */

function createPaper(content, number) {
  const page = document.createElement("div");

  page.className = "page";

  const paper = document.createElement("div");

  paper.className = "paper";

  const holes = document.createElement("div");

  holes.className = "holes";

  for (let i = 0; i < 5; i++) {
    const hole = document.createElement("span");

    holes.appendChild(hole);
  }

  const pageNumber = document.createElement("div");

  pageNumber.className = "page-number";

  pageNumber.textContent = `PAGE ${number}`;

  const text = document.createElement("div");

  text.className = "page-text";

  text.textContent = content;

  paper.appendChild(holes);
  paper.appendChild(pageNumber);
  paper.appendChild(text);

  page.appendChild(paper);

  return page;
}

/* =====================================
   MEMBUAT SAMPUL
===================================== */

function createCover(back = false) {
  const page = document.createElement("div");

  page.className = "page";
  page.dataset.density = "hard";

  const cover = document.createElement("div");

  cover.className = "cover";

  const inner = document.createElement("div");

  inner.className = "cover-inner";

  if (!back) {
    inner.innerHTML = `
            <div class="cover-small">A LITTLE STORY</div>

            <div class="cover-heart">♡</div>

            <div class="cover-name">Esther</div>

            <div class="cover-caption">
                SOME MEMORIES NEVER FADE
            </div>
        `;
  } else {
    inner.innerHTML = `
            <div class="back-cover-text">
                Terima kasih, Esther ♡
            </div>

            <div class="cover-caption">
                FROM FADHIIL
            </div>
        `;
  }

  cover.appendChild(inner);
  page.appendChild(cover);

  return page;
}

/* =====================================
   UPDATE NOMOR HALAMAN
===================================== */

function updateCounter() {
  if (!pageFlip) return;

  const current = pageFlip.getCurrentPageIndex();

  const last = stories.length + 1;

  if (current === 0) {
    counter.textContent = "Sampul depan";
  } else if (current === last) {
    counter.textContent = "Sampul belakang";
  } else {
    counter.textContent = `Halaman ${current} / ${stories.length}`;
  }

  prevButton.disabled = current === 0;
  nextButton.disabled = current === last;
}

/* =====================================
   MEMBUAT BUKU
===================================== */

function initializeBook() {
  if (isInitialized) return;

  if (!window.St || !window.St.PageFlip) {
    alert("Buku gagal dimuat. Periksa koneksi internet kamu.");
    return;
  }

  const pages = [];

  // Sampul depan

  pages.push(createCover(false));

  // Isi cerita

  stories.forEach((story, index) => {
    pages.push(createPaper(story, index + 1));
  });

  // Sampul belakang

  pages.push(createCover(true));

  bookElement.innerHTML = "";

  pages.forEach((page) => {
    bookElement.appendChild(page);
  });

  pageFlip = new St.PageFlip(bookElement, {
    width: 350,
    height: 520,

    size: "stretch",

    minWidth: 280,
    maxWidth: 900,

    minHeight: 400,
    maxHeight: 650,

    showCover: true,

    usePortrait: true,

    flippingTime: 1000,

    drawShadow: true,

    maxShadowOpacity: 0.5,

    showPageCorners: true,

    disableFlipByClick: false,

    mobileScrollSupport: false,

    startPage: 0,

    autoSize: true,
  });

  pageFlip.loadFromHTML(bookElement.querySelectorAll(".page"));

  pageFlip.on("flip", updateCounter);

  isInitialized = true;

  updateCounter();
}

/* =====================================
   BUKA BUKU
===================================== */

openButton.addEventListener("click", () => {
  if (isOpening) return;

  isOpening = true;

  stopAnimation();

  intro.classList.add("intro-leaving");

  setTimeout(() => {
    intro.classList.add("hidden");

    section.classList.remove("hidden");

    initializeBook();

    if (pageFlip) {
      setTimeout(() => {
        pageFlip.flipNext();
      }, 500);
    } else {
      isOpening = false;
    }

    isOpening = false;
  }, 850);
});

/* =====================================
   HALAMAN SELANJUTNYA
===================================== */

nextButton.addEventListener("click", () => {
  if (pageFlip) {
    pageFlip.flipNext();
  }
});

/* =====================================
   HALAMAN SEBELUMNYA
===================================== */

prevButton.addEventListener("click", () => {
  if (pageFlip) {
    pageFlip.flipPrev();
  }
});

/* =====================================
   TUTUP BUKU
===================================== */

closeButton.addEventListener("click", () => {
  if (pageFlip) {
    pageFlip.flip(0);
  }

  section.classList.add("hidden");

  intro.classList.remove("hidden");
  intro.classList.remove("intro-leaving");

  isOpening = false;

  startAnimation();

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

/* =====================================
   JALANKAN WEBSITE
===================================== */

initializeAnimation();
