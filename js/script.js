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

const intro = document.getElementById("intro");
const section = document.getElementById("bookSection");
const bookElement = document.getElementById("book");

const openButton = document.getElementById("openBook");
const closeButton = document.getElementById("closeBook");

const prevButton = document.getElementById("prevBtn");
const nextButton = document.getElementById("nextBtn");

const counter = document.getElementById("pageCounter");

let pageFlip = null;
let isInitialized = false;

// MEMBUAT HALAMAN KERTAS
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

// MEMBUAT SAMPUL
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

// UPDATE NOMOR HALAMAN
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

// MEMBUAT BUKU
function initializeBook() {
  if (isInitialized) return;

  if (!window.St || !St.PageFlip) {
    alert("Buku gagal dimuat. Periksa koneksi internet kamu.");
    return;
  }

  const pages = [];

  pages.push(createCover(false));

  stories.forEach((story, index) => {
    pages.push(createPaper(story, index + 1));
  });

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

// BUKA BUKU
openButton.addEventListener("click", () => {
  intro.classList.add("hidden");
  section.classList.remove("hidden");

  initializeBook();

  if (pageFlip) {
    setTimeout(() => {
      pageFlip.flipNext();
    }, 600);
  }
});

// HALAMAN SELANJUTNYA
nextButton.addEventListener("click", () => {
  if (pageFlip) {
    pageFlip.flipNext();
  }
});

// HALAMAN SEBELUMNYA
prevButton.addEventListener("click", () => {
  if (pageFlip) {
    pageFlip.flipPrev();
  }
});

// TUTUP BUKU
closeButton.addEventListener("click", () => {
  if (pageFlip) {
    pageFlip.flip(0);
  }

  section.classList.add("hidden");
  intro.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
