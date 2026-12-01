/* ==========================================================
   HAPPY 11th MENSIVE — script.js
   ========================================================== */
"use strict";

/* ==========================================================
   ✏️  EDIT DI SINI — nama, tanggal, foto, pesan, dan lagu
   Ubah hanya tulisan di dalam tanda kutip.
   Teks bertanda [ ... ] adalah placeholder yang wajib diganti.
   ========================================================== */
const CONFIG = {
  specialDate: "1-1-2026",
  senderName: "Pacarmu yang paling cantikk",
  recipientName: "Mas Pacar yang Paling Ganteng",

  audio: {
    background: "background.mp3",
    ourSong: "awal dari selamanya.mp4"
  },

  /* ---------- 2. SURAT ---------- */
  letter: {
    greeting: "Happy 11th Mensive, Mas Sayangggg! ❤️",
    paragraphs: [
      "Tidak terasa ya, sudah sebelas bulan kita berjalan bersama, melewati banyak cerita, tawa, perbedaan, dan berbagai hal yang mungkin nggak selalu mudah.",
      "Aku bersyukur karena sampai hari ini kita masih punya kesempatan untuk saling mengenal lebih jauh, saling menemani, dan menciptakan banyak kenangan baru.",
      "Mungkin aku tidak selalu bisa mengungkapkan semuanya secara langsung, tapi aku ingin kamu tahu kalau kehadiranmu punya arti yang begitu besar dalam hari-hariku.",
      "Terima kasih sudah menjadi bagian dari cerita indah yang sedang kita jalani ini."
    ],
    closing: "Dengan penuh sayang,"
  },

  /* ---------- 3. CERITA ---------- */
  storyIntro: "Lucu kalau mengingat bagaimana semuanya bisa dimulai dari dua orang yang awalnya mungkin nggak pernah menyangka akan sampai sejauh ini. Dari pertemuan pertama, percakapan sederhana, mulai mengenal kebiasaan satu sama lain, sampai akhirnya kita memutuskan untuk berjalan bersama. Ada banyak hal kecil yang mungkin terlihat biasa saja bagi orang lain, tetapi justru menjadi bagian yang paling berharga dalam cerita kita.",
  story: [
    {
      date: "11 Desember 2025",
      title: "Pertama Kali Bertemu",
      photo: "foto awal bertemu 11 12 26.jpeg",
      text: "Aku tidak akan bisa lupa hari pertama kita bertemu. Rasanya gugup sekali waktu awal kita bertemu. Urban Skyview, ya tempat itu adalah tempat pertama kali kita bertemu. Sedikit ada rasa canggung dan malu dan ternyata selain bertemu dengan mas aku juga bertemu dengan teman-teman kantornya mas. Maaf untuk pertama kali kita bertemu aku merasa masih canggung"
    },
    {
      date: "14 Desember 2025",
      title: "Mulai Saling Mengenal",
      photo: "foto cfd sama mas mahes.jpeg",
      text: "Ini pertama kali kita main berdua, dan pertama kalinya aku ke cfd Simpang Lima sama mas sayanggg. Disini aku sangat sangat senang dan aku pertama kali keluarv sama cowo yang langsung di acc mamah. Aku gandeng tangan mas karena biar aku tidak merasa canggung dan agar merasa aman. Kita beli banyak jajan makanan dan minuman di waktu itu. Seru sekali bisa mendengarkan cerita mas sayanggg!!"
    },
    {
      date: "1 Januari 2026",
      title: "Tanggal Spesial Kita",
      photo: "ss chat jadian.jpeg",
      text: "Ini adalah chat waktu mas sayanggg mengaku cinta padaku. Aku merasa sangat bahagia dan takjub. Kita pun akhirnya resmi jadian dan mulai menjalin hubungan yang lebih serius."
    },
    {
      date: "2 Juni 2026",
      title: "Akhirnya, Kita",
      photo: "foto berdua di pak eko.jpeg",
      text: "Hari ketika kita memutuskan untuk berjalan bersama. Tidak perlu sesuatu yang mahal, yang penting adalah kehadiranmu. Cukup kita berdua dengan suasana yang hangat dan penuh cinta. Serta cerita-cerita yang tak terlupakan."
    },
    {
      date: "1 Desember 2026",
      title: "Mensive ke-11",
      photo: "photobox 281126 sama mas sayanggg.jpeg",
      text: "Sebelas bulan penuh cerita, tawa, dan belajar saling mengerti. Dan aku tetap memilih kamu menjadi pacarku dan teman hidupku."
    }
  ],

  /* ---------- 4. GALERI ---------- */
  memoryIntro: "Setiap foto yang tersimpan di sini punya ceritanya sendiri, mulai dari momen sederhana, kebersamaan yang menyenangkan, sampai hal-hal kecil yang mungkin sudah kita lupakan. Aku suka bagaimana setiap gambar bisa mengingatkan kita pada waktu, tempat, dan perasaan yang pernah kita lalui bersama.",
  memories: [
    { photo: "foto cfd sama mas mahes.jpeg", caption: "Foto Lucu Kita", date: "14 Desember 2025" },
    { photo: "foto berdua di pak eko.jpeg", caption: "Ngobrol hangat berdua", date: "21 Juni 2026" },
    { photo: "first time on Butterhub.jpeg", caption: "first time on Butterhub", date: "28 Desember 2025" },
    { photo: "wizzmie with you.jpeg", caption: "Wizzmie with you", date: "2 Januari 2026" },
    { photo: "bento di waktu bulan puasa.jpeg", caption: "Bento di bulan puasa", date: "16 Maret 2026" },
    { photo: "bukber pertama kita.jpeg", caption: "bukber pertama kita", date: "18 Maret 2026" },
    { photo: "main after acara perpisahan.jpeg", caption: "Main after acara perpisahan", date: "6 Mei 2026" },
    { photo: "first fresh flower.jpeg", caption: "first fresh flower", date: "10 Juni 2026" },
    { photo: "duo teknik gacor.jpeg", caption: "Duo teknik gacor", date: "19 Agustus 2026" },
    { photo: "marina with you.jpeg", caption: "Marina with you", date: "23 Agustus 2026" }
  ],

  /* ---------- 5. UCAPAN & DOA ---------- */
  wishes: [
    {
      label: "A · Gratitude",
      title: "Thank You, Mas Sayanggg",
      deco: "bow",
      text: "Mas sayanggg, terima kasih sudah hadir dan menjadi bagian dari kehidupanku selama ini. Terima kasih untuk setiap perhatian, waktu, usaha, kesabaran, kasih sayang, dukungan, dan hal-hal sederhana yang mungkin terkadang tidak sempat aku ucapkan terima kasihnya. Aku bersyukur bisa mengenal seseorang seperti mas dan menjalani banyak cerita bersama."
    },
    {
      label: "B · Prayers",
      title: "My Wishes for You",
      deco: "flower-red",
      text: "Aku berdoa semoga mas sayanggg selalu diberikan kesehatan, kebahagiaan, ketenangan, dan kekuatan dalam menghadapi setiap proses kehidupan. Semoga semua usaha yang sedang diperjuangkan mendapatkan hasil terbaik, setiap impian perlahan bisa terwujud, dan segala urusan mas sayanggg selalu diberikan kemudahan."
    },
    {
      label: "C · Hopes",
      title: "Our Future",
      deco: "envelope",
      text: "Untuk kita berdua, aku berharap semoga hubungan ini selalu punya ruang untuk bertumbuh. Semoga kita bisa terus belajar memahami satu sama lain, menjaga kepercayaan, memperbaiki kesalahan, dan saling mendukung dalam mengejar impian masing-masing. Semoga masih banyak cerita baik, tawa, dan kenangan indah yang bisa kita tulis bersama."
    }
  ],

  /* ---------- 6. HADIAH ---------- */
  gifts: [
    {
      name: "Red Heart",
      sub: "Pesan manis dari aku",
      icon: "heart",
      anim: "beat",
      message: "Kalau hatiku bisa ngomong, dia pasti bilang: \"Makasih ya, mas sayanggg, sudah bikin aku sering senyum sendiri.\""
    },
    {
      name: "Love Letter",
      sub: "Surat pendek rahasia",
      icon: "letter",
      anim: "float",
      message: "Rahasia kecil: aku sering diam-diam bersyukur punya mas sayanggg, bahkan di hari yang biasa-biasa saja."
    },
    {
      name: "Date Ticket",
      sub: "Kupon quality time",
      icon: "ticket",
      anim: "swing",
      message: "Selamat! Kamu dapat satu hari kencan berdua. Tempatnya boleh mas sayanggg yang pilih.",
      ticket: "🎟️ BERLAKU: SELAMANYA · TUKARKAN KE PACARMU"
    },
    {
      name: "Little Flower",
      sub: "Ucapan dan doa",
      icon: "flower",
      anim: "bloom",
      message: "Semoga hari-hari mas sayanggg selalu mekar, langkahmu dimudahkan, dan hatimu selalu tenang. Aamiin."
    },
    {
      name: "Our Song",
      sub: "Lagu spesial pilihan kita",
      icon: "song",
      anim: "spin",
      message: "[Awal Kisah Selamanya] — [Raisa]\nSetiap dengar lagu ini, aku ingat mas sayanggg.",
      song: true
    },
    {
      name: "Lucky Star",
      sub: "Harapan untuk kita",
      icon: "star",
      anim: "twinkle",
      message: "Semoga kita terus saling memilih, di bulan ke-12, ke-24, dan seterusnya."
    },
    {
      name: "Sweet Reminder",
      sub: "Pengingat lucu & romantis",
      icon: "reminder",
      anim: "wiggle",
      message: "Jangan lupa makan, minum air putih, istirahat, sholat, dan kangen aku. Yang terakhir itu wajib!"
    },
    {
      name: "Mystery Gift",
      sub: "Kejutan spesial lainnya",
      icon: "mystery",
      anim: "jump",
      message: "Ssst... masih ada satu kejutan lagi di dalamnya.",
      secret: "Voucher satu pelukan panjang + dimanja seharian.\nKlaim langsung ke aku ya! 🤍"
    }
  ],

  /* ---------- 7. PENUTUP ---------- */
  finaleClosing: "Sebelas bulan mungkin baru satu bagian kecil dari perjalanan panjang yang masih menunggu di depan, tetapi aku bersyukur bisa menjalaninya bersamamu. Aku berharap kita tetap punya alasan untuk saling memilih, saling mengusahakan, dan menciptakan lebih banyak kenangan indah. Terima kasih sudah menjadi bagian dari cerita yang begitu berarti."
};

/* ==========================================================
   Di bawah ini adalah logika website.
   ========================================================== */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
};
const image = (src, cls, alt = "") => {
  const node = el("img", cls);
  node.src = src;
  node.alt = alt;
  return node;
};
const rand = (min, max) => min + Math.random() * (max - min);
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const pages = $$(".page");
const state = { page: 0, loggedIn: false, visitorName: "", busy: false };

/* ---------- Dekorasi melayang ---------- */
function buildDecor() {
  $$(".decor").forEach(box => {
    const kinds = box.dataset.decor.split(",");
    const count = Number(box.dataset.count);
    for (let i = 0; i < count; i++) {
      const img = image(`${kinds[i % kinds.length]}.svg`);
      const edge = i % 3 !== 0;
      const x = edge ? (i % 2 ? rand(0, 14) : rand(82, 95)) : rand(8, 86);
      img.style.cssText = `--s:${rand(14, 46)}px;--x:${x}%;--y:${(i / count) * 94 + rand(0, 5)}%;` +
        `--o:${rand(.3, edge ? .85 : .4)};--d:${rand(3.5, 8)}s;--d2:${rand(12, 24)}s;--delay:${-rand(0, 20)}s`;
      box.append(img);
    }
  });
}

function sizeDecor(page) {
  $$(".decor", page).forEach(box => box.style.setProperty("--travel", `${box.offsetHeight}px`));
}

/* ---------- Audio ---------- */
const music = {
  bgm: new Audio("./background.mp3"),
  song: new Audio("./awal%20dari%20selamanya.mp4"),
  wanted: false,

  init() {
    const musicBtn = $("#musicBtn");
    const songBtn = $("#songBtn");

    this.bgm.loop = true;
    this.bgm.volume = 0.45;
    this.bgm.preload = "auto";

    this.song.loop = false;
    this.song.volume = 1;
    this.song.preload = "auto";

    musicBtn?.addEventListener("click", () => {
      this.toggle(!this.wanted);
    });

    songBtn?.addEventListener("click", () => {
      this.toggleSong(songBtn);
    });

    this.song.addEventListener("ended", () => {
      this.stopSong(true);
    });

    this.song.addEventListener("error", () => {
      console.error("Gagal memuat video/audio MP4:", this.song.currentSrc);
      console.error("Detail:", this.song.error);

      if (songBtn) {
        songBtn.textContent = "Gagal memuat lagu";
      }
    });

    this.bgm.addEventListener("error", () => {
      console.error("Gagal memuat background:", this.bgm.src);
    });
  },

  play() {
    if (!this.wanted || !this.song.paused) return;
    this.bgm.play().catch(console.error);
  },

  toggle(on) {
    this.wanted = on;

    if (on) {
      this.play();
    } else {
      this.bgm.pause();
    }

    const btn = $("#musicBtn");

    if (btn) {
      btn.setAttribute("aria-pressed", String(on));
      btn.setAttribute("aria-label", on ? "Matikan musik" : "Putar musik");

      const img = $("img", btn);

      if (img) {
        img.src = `music-${on ? "on" : "off"}.svg`;
      }
    }
  },

  async toggleSong(button) {
    if (!this.song.paused) {
      this.song.pause();
      button.textContent = "▶ Putar lagu kita";

      if (this.wanted) {
        this.play();
      }

      return;
    }

    this.bgm.pause();
    button.textContent = "Memuat lagu...";

    try {
      if (this.song.ended) {
        this.song.currentTime = 0;
      }

      await this.song.play();
      button.textContent = "⏸ Jeda lagu";

      console.log("Lagu Awal dari Selamanya berhasil diputar!");

    } catch (error) {
      console.error("Gagal memutar MP4:", error);
      button.textContent = "▶ Coba putar lagi";
    }
  },

  stopSong(resume = true) {
    this.song.pause();
    this.song.currentTime = 0;

    const button = $("#songBtn");

    if (button) {
      button.textContent = "▶ Putar lagu kita";
    }

    if (resume && this.wanted) {
      this.play();
    }
  }
};

/* ---------- Navigasi antarhalaman ---------- */
function buildNav() {
  pages.forEach((page, i) => {
    const li = el("li");
    const dot = el("button", "", "♥");
    dot.type = "button";
    dot.setAttribute("aria-label", `Halaman ${i + 1}: ${page.dataset.title}`);
    dot.addEventListener("click", () => goTo(i));
    li.append(dot);
    $("#dots").append(li);
  });
  $("#prevBtn").addEventListener("click", () => goTo(state.page - 1));
  $("#nextBtn").addEventListener("click", () => goTo(state.page === pages.length - 1 ? 0 : state.page + 1));
}

function updateNav() {
  const i = state.page, last = pages.length - 1;
  $("#nav").hidden = i === 0 && !state.loggedIn;
  $("#prevBtn").disabled = i === 0;
  const next = $("#nextBtn");
  next.children[0].textContent = i === last ? "Awal" : "Next";
  next.children[1].textContent = i === last ? "↺" : "›";
  next.classList.toggle("ready", i < last);
  $$("#dots button").forEach((dot, n) => {
    dot.classList.toggle("done", n < i);
    if (n === i) dot.setAttribute("aria-current", "step");
    else dot.removeAttribute("aria-current");
  });
  $("#progressLabel").textContent = `${i + 1}/${pages.length} · ${pages[i].dataset.title}`;
}

function goTo(index) {
  if (state.busy || index === state.page || index < 0 || index >= pages.length) return;
  if (!state.loggedIn && index > 0) return;
  state.busy = true;
  const curtain = $("#curtain");
  curtain.classList.add("on");
  setTimeout(() => {
    leavePage(state.page);
    pages[state.page].classList.remove("is-active");
    state.page = index;
    pages[index].classList.add("is-active");
    window.scrollTo(0, 0);
    updateNav();
    enterPage(index);
    curtain.classList.remove("on");
    state.busy = false;
  }, 450);
}

function leavePage(i) {
  if (i === 1) letter.pause();
  if (i === 5) music.stopSong();
  if (i === 6) finale.reset();
}

function enterPage(i) {
  sizeDecor(pages[i]);
  if (i === 1) letter.resume();
}

/* ---------- 1. Login ---------- */
function parseDate(value) {
  const text = value.trim();
  const m = text.match(/^(\d{1,2})\s*[-/. ]\s*(\d{1,2})\s*[-/. ]\s*(\d{4})$/) || text.match(/^(\d{2})(\d{2})(\d{4})$/);
  return m ? m.slice(1).map(Number).join("-") : null;
}

function initLogin() {
  const form = $("#loginForm"), name = $("#nameInput"), date = $("#dateInput"), msg = $("#loginMsg");
  const fail = (text, inputs) => {
    msg.className = "login-msg";
    msg.textContent = text;
    inputs.forEach(input => {
      input.classList.add("invalid");
      input.setAttribute("aria-invalid", "true");
    });
    const card = $(".login-card");
    card.classList.remove("shake");
    void card.offsetWidth;
    card.classList.add("shake");
    inputs[0].focus();
  };

  [name, date].forEach(input => input.addEventListener("input", () => {
    input.classList.remove("invalid");
    input.removeAttribute("aria-invalid");
    msg.textContent = "";
  }));

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (state.loggedIn) {
      goTo(1);
      return;
    }

    const who = name.value.trim(), when = date.value.trim();

    if (!who && !when) return fail("Isi nama dan tanggal spesial kita dulu, ya! 🥺", [name, date]);
    if (!who) return fail("Eits, isi namamu dulu ya sebelum masuk! 🙈", [name]);
    if (!when) return fail("Tanggal spesial kita belum diisi, lho! 💌", [date]);

    if (parseDate(when) !== parseDate(CONFIG.specialDate)) {
      return fail("Oops! That's not our special date. Try again, please! 🙊", [date]);
    }

    state.loggedIn = true;
    state.visitorName = who;
    msg.className = "login-msg ok";
    msg.textContent = "Yay! Welcome to our little world! 💖";
    $("#envelopeTo").textContent = `Untuk: ${who} (${CONFIG.recipientName}) ♥`;
    document.activeElement.blur();
    $("#musicBtn").hidden = false;
    music.toggle(true);
    heartBurst($(".login-card"));
    setTimeout(() => goTo(1), 1800);
  });
}

function heartBurst(host) {
  const burst = el("div", "burst");
  burst.style.cssText = "position:absolute;left:50%;top:50%";
  fillBurst(burst);
  host.append(burst);
  setTimeout(() => burst.remove(), 1600);
}

function fillBurst(target) {
  const colors = ["#E84A5F", "#B52B3A", "#FFFFFF", "#F8EDEF"];
  const reach = Math.min(window.innerWidth * .42, 220);
  target.textContent = "";

  for (let i = 0; i < 28; i++) {
    const s = el("span", "", i % 3 ? "♥" : "✦");
    const angle = (i / 28) * Math.PI * 2, dist = rand(reach * .5, reach);
    s.style.cssText = `--s:${rand(14, 32)}px;--c:${colors[i % 4]};--tx:${Math.cos(angle) * dist}px;` +
      `--ty:${Math.sin(angle) * dist}px;--rot:${rand(-90, 90)}deg`;
    target.append(s);
  }
}

/* ---------- 2. Surat ---------- */
const letter = {
  words: [], next: 0, timer: 0, opening: 0,

  init() {
    $("#letterGreet").textContent = CONFIG.letter.greeting.replace(/ (?=\S+$)/, "\u00a0");
    $("#signClosing").textContent = CONFIG.letter.closing;
    $("#signName").textContent = `${CONFIG.senderName} ♥`;

    CONFIG.letter.paragraphs.forEach(text => {
      const p = el("p");
      text.split(" ").forEach(word => {
        const span = el("span", "", word);
        this.words.push(span);
        p.append(span, " ");
      });
      $("#letterBody").append(p);
    });

    const orbit = $(".orbit");

    for (let i = 0; i < 14; i++) {
      const heart = el("span", "", "♥");
      const x = i % 2 ? rand(-1, 5) : rand(89, 94);
      heart.style.cssText = `--s:${rand(16, 34)}px;--x:${x}%;--y:${(i / 14) * 94}%;--d:${rand(4, 7)}s;--delay:${-rand(0, 6)}s`;
      orbit.append(heart);
    }

    $("#openLetterBtn").addEventListener("click", () => this.open());
    $("#skipLetterBtn").addEventListener("click", () => this.finish());
    $("#closeLetterBtn").addEventListener("click", () => this.close());
  },

  open() {
    const button = $("#openLetterBtn");
    button.disabled = true;
    $("#envelope").classList.add("open");
    this.opening = setTimeout(() => $("#envelopeStage").classList.add("leaving"), 2300);

    this.timer = setTimeout(() => {
      $("#envelopeStage").hidden = true;
      $("#letterTeaser").hidden = true;
      $("#letterWrap").hidden = false;
      $(".letter-paper").focus({ preventScroll: true });
      this.timer = setTimeout(() => this.type(), 900);
    }, 2900);
  },

  type() {
    if (this.next >= this.words.length) {
      this.finish();
      return;
    }

    this.words[this.next++].classList.add("on");
    this.timer = setTimeout(() => this.type(), reducedMotion ? 0 : 140);
  },

  finish() {
    clearTimeout(this.timer);
    this.words.forEach(word => word.classList.add("on"));
    this.next = this.words.length;
    $("#signature").classList.add("on");
    $("#skipLetterBtn").hidden = true;
  },

  close() {
    this.pause();
    this.next = 0;
    this.words.forEach(word => word.classList.remove("on"));
    $("#signature").classList.remove("on");
    $("#skipLetterBtn").hidden = false;
    $("#letterWrap").hidden = true;
    $("#letterTeaser").hidden = false;
    this.resetEnvelope();
    window.scrollTo(0, 0);
  },

  resetEnvelope() {
    $("#envelopeStage").hidden = false;
    $("#envelopeStage").classList.remove("leaving");
    $("#envelope").classList.remove("open");
    $("#openLetterBtn").disabled = false;
  },

  pause() {
    clearTimeout(this.timer);
    clearTimeout(this.opening);
  },

  resume() {
    if ($("#letterWrap").hidden) this.resetEnvelope();
    else if (this.next < this.words.length) this.type();
  }
};

/* ---------- 3 & 5. Cerita dan ucapan ---------- */
function initStory() {
  $("#storyIntro").textContent = CONFIG.storyIntro;

  const [d, m, y] = CONFIG.specialDate.split("-").map(Number);
  const now = new Date();
  const days = Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(y, m - 1, d)) / 864e5);

  if (days > 0) $("#dayCounter").textContent = `♥ Sudah ${days} hari sejak hari jadian kita ♥`;
  else $("#dayCounter").hidden = true;

  const stickers = ["heart", "flower-red", "star", "bow", "heart-deep"];

  CONFIG.story.forEach((item, i) => {
    const li = el("li", "moment reveal");
    const card = el("div", "scrap");
    card.style.setProperty("--r", `${i % 2 ? 1.6 : -1.6}deg`);
    const photo = image(item.photo, "photo", item.title);
    photo.loading = "lazy";

    card.append(
      image(`${stickers[i % stickers.length]}.svg`, "sticker"),
      photo,
      el("time", "", item.date),
      el("h3", "", item.title),
      el("p", "", item.text)
    );

    li.append(card);
    $("#timeline").append(li);
  });

  $("#memoryIntro").textContent = CONFIG.memoryIntro;
}

function initWishes() {
  CONFIG.wishes.forEach(item => {
    const card = el("article", "wish reveal");
    const words = el("p", "words");

    item.text.split(" ").forEach((word, i) => {
      const span = el("span", "", word);
      span.style.setProperty("--i", i);
      words.append(span, " ");
    });

    card.append(
      image(`${item.deco}.svg`, "deco"),
      el("p", "eyebrow", item.label),
      el("h3", "", item.title),
      words,
      image("heart.svg", "deco-low")
    );

    $("#journal").append(card);
  });
}

function initReveal() {
  const items = $$(".reveal");

  if (!("IntersectionObserver" in window)) {
    items.forEach(item => item.classList.add("shown"));
    return;
  }

  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("shown");
      observer.unobserve(entry.target);
    }
  }), { threshold: .12 });

  items.forEach(item => observer.observe(item));
}

/* ---------- 4. Galeri + lightbox ---------- */
const lightbox = {
  index: 0, opener: null, touchX: null,

  init() {
    const rotations = [-4, 3, -2, 5, -5, 2, -3, 4];
    const pins = ["tape", "bow", "heart", "tape", "flower"];

    CONFIG.memories.forEach((item, i) => {
      const slot = el("div", "polaroid-slot reveal");
      slot.style.setProperty("--w", 280);

      const button = el("button", "polaroid");
      button.type = "button";
      button.style.setProperty("--r", `${rotations[i % rotations.length]}deg`);
      button.setAttribute("aria-label", `Perbesar foto: ${item.caption}`);

      const photo = image(item.photo, "photo", item.caption);

      const fit = () => {
        const ratio = photo.naturalWidth / photo.naturalHeight;
        if (!ratio) return;

        const shape = ratio > 1.1 ? "landscape" : ratio < .9 ? "portrait" : "square";
        slot.dataset.shape = shape;
        slot.style.setProperty("--w", Math.round(Math.min(440, Math.max(180, 285 * Math.sqrt(ratio)))));
        photo.width = photo.naturalWidth;
        photo.height = photo.naturalHeight;
      };

      photo.addEventListener("load", fit);
      photo.addEventListener("error", () => {
        photo.alt = `Foto belum ditemukan: ${item.photo}`;
      });

      const pin = pins[i % pins.length];
      const deco = pin === "tape"
        ? el("span", "pin pin-tape")
        : image(`${pin}.svg`, `pin pin-${pin}`);

      button.append(photo, el("span", "cap", item.caption), el("small", "", item.date), deco);
      button.addEventListener("click", () => this.open(i, button));
      slot.append(button);
      $("#gallery").append(slot);
    });

    $("#lbClose").addEventListener("click", () => this.close());
    $("#lbPrev").addEventListener("click", () => this.step(-1));
    $("#lbNext").addEventListener("click", () => this.step(1));

    const box = $("#lightbox");

    box.addEventListener("click", e => {
      if (e.target === box) this.close();
    });

    box.addEventListener("touchstart", e => {
      this.touchX = e.touches.length === 1 ? e.touches[0].clientX : null;
    }, { passive: true });

    box.addEventListener("touchend", e => {
      if (this.touchX === null) return;
      const dx = e.changedTouches[0].clientX - this.touchX;
      if (Math.abs(dx) > 50) this.step(dx > 0 ? -1 : 1);
    }, { passive: true });
  },

  show() {
    const item = CONFIG.memories[this.index];
    $("#lbImg").src = item.photo;
    $("#lbImg").alt = item.caption;
    $("#lbCaption").textContent = item.caption;
    $("#lbDate").textContent = item.date;
  },

  open(i, opener) {
    this.index = i;
    this.opener = opener;
    this.show();
    $("#lightbox").hidden = false;
    document.body.classList.add("locked");
    $("#app").inert = true;
    $("#nav").inert = true;
    $("#lbClose").focus();
  },

  step(dir) {
    const total = CONFIG.memories.length;
    this.index = (this.index + dir + total) % total;
    this.show();
  },

  close() {
    $("#lightbox").hidden = true;
    document.body.classList.remove("locked");
    $("#app").inert = false;
    $("#nav").inert = false;

    if (this.opener) this.opener.focus({ preventScroll: true });
  }
};

/* ---------- 6. Kotak hadiah ---------- */
const gifts = {
  bag: [], last: -1, found: new Set(), opening: false,

  init() {
    CONFIG.gifts.forEach(g => {
      $("#collection").append(image(`gift-${g.icon}.svg`));
    });

    $("#openGiftBtn").addEventListener("click", () => this.open());
    $("#giftBox").addEventListener("click", () => this.open());
    this.count();
  },

  draw() {
    if (!this.bag.length) {
      this.bag = CONFIG.gifts.map((_, i) => i);

      for (let i = this.bag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [this.bag[i], this.bag[j]] = [this.bag[j], this.bag[i]];
      }

      const end = this.bag.length - 1;

      if (end > 0 && this.bag[end] === this.last) {
        [this.bag[0], this.bag[end]] = [this.bag[end], this.bag[0]];
      }
    }

    this.last = this.bag.pop();
    return this.last;
  },

  open() {
    if (this.opening) return;

    this.opening = true;
    const box = $("#giftBox"), card = $("#giftCard"), button = $("#openGiftBtn");

    button.disabled = true;
    music.stopSong();
    card.hidden = true;
    box.hidden = false;
    box.classList.remove("opened");
    void box.offsetWidth;
    box.classList.add("shaking");

    setTimeout(() => {
      box.classList.remove("shaking");
      box.classList.add("opened");
      fillBurst($("#burst"));
    }, 750);

    setTimeout(() => {
      const index = this.draw();
      this.render(CONFIG.gifts[index]);
      this.found.add(index);
      box.hidden = true;
      card.hidden = false;
      card.focus({ preventScroll: true });
      button.disabled = false;
      button.textContent = "Open Another Gift";
      this.opening = false;
      this.count();
    }, 1600);
  },

  render(gift) {
    $("#giftCard").dataset.anim = gift.anim;
    $("#giftImg").src = `gift-${gift.icon}.svg`;
    $("#giftImg").alt = gift.name;
    $("#giftSub").textContent = gift.sub;
    $("#giftTitle").textContent = gift.name;
    $("#giftMsg").textContent = gift.message;

    const extra = $("#giftExtra");
    extra.textContent = "";

    if (gift.ticket) extra.append(el("p", "ticket", gift.ticket));

    if (gift.song) {
      const play = el("button", "btn btn-primary", "▶ Putar lagu kita");
      play.type = "button";
      play.id = "songBtn";
      play.addEventListener("click", () => music.toggleSong(play));
      extra.append(play);
    }

    if (gift.secret) {
      const reveal = el("button", "btn btn-primary", "Buka rahasianya 🤫");
      reveal.type = "button";

      reveal.addEventListener("click", () => {
        reveal.replaceWith(el("p", "reveal-text hand", gift.secret));
        fillBurst($("#burst"));
      });

      extra.append(reveal);
    }
  },

  count() {
    const total = CONFIG.gifts.length, n = this.found.size;

    $("#giftCount").textContent = n === total
      ? `Semua ${total} hadiah sudah ditemukan! 🎉`
      : `${n} dari ${total} hadiah ditemukan`;

    $$("#collection img").forEach((img, i) => {
      img.classList.toggle("found", this.found.has(i));
    });
  }
};

/* ---------- 7. Grand Finale ---------- */
const TIMELINE = { dot: 2, burst: 4.5, heart: 7.5, photos: 11, gather: 17.5, message: 22.5 };

function heartPoint(t) {
  return {
    x: Math.sin(t) ** 3,
    y: -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16 - .15
  };
}

function evenHeartPoints(n) {
  const samples = Array.from({ length: 721 }, (_, i) => heartPoint((i / 720) * Math.PI * 2));
  const lengths = [0];

  for (let i = 1; i < samples.length; i++) {
    lengths.push(lengths[i - 1] + Math.hypot(samples[i].x - samples[i - 1].x, samples[i].y - samples[i - 1].y));
  }

  const total = lengths[lengths.length - 1];
  let k = 0;

  return Array.from({ length: n }, (_, i) => {
    while (lengths[k] < (i / n) * total) k++;
    return samples[k];
  });
}

const finale = {
  running: false, frame: 0, start: 0, last: 0, particles: [], tiles: [], flags: {}, timers: [], w: 0, h: 0,

  init() {
    this.canvas = $("#sky");
    this.ctx = this.canvas.getContext("2d");
    this.sprites = ["232,74,95", "255,255,255", "181,43,58", "248,237,239"].map(rgb => this.makeSprite(rgb));
    $("#finaleClosing").textContent = CONFIG.finaleClosing;
    $("#finaleSign").textContent = `— ${CONFIG.senderName} ♥`;
    $("#startFinaleBtn").addEventListener("click", () => this.play());
    $("#replayBtn").addEventListener("click", () => this.play());
    $("#skipFinaleBtn").addEventListener("click", () => {
      this.start = performance.now() - TIMELINE.message * 1000;
      this.skipped = true;
    });
    $("#restartBtn").addEventListener("click", () => goTo(0));
    $("#viewHeartBtn").addEventListener("click", () => this.showMessage(false));
    $("#backMessageBtn").addEventListener("click", () => this.showMessage(true));

    let resizeTimer;

    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);

      resizeTimer = setTimeout(() => {
        if (state.page !== 6) return;
        this.resize();

        if (this.flags.gather) this.gather();
        else if (this.flags.photos) this.scatter();
      }, 150);
    });
  },

  makeSprite(rgb) {
    const c = document.createElement("canvas");
    c.width = c.height = 32;
    const g = c.getContext("2d");
    const grad = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(.18, `rgba(${rgb},.95)`);
    grad.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = grad;
    g.fillRect(0, 0, 32, 32);
    return c;
  },

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = this.canvas.clientWidth;
    this.h = this.canvas.clientHeight;
    this.canvas.width = this.w * dpr;
    this.canvas.height = this.h * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  },

  geometry() {
    return {
      cx: this.w / 2,
      cy: (this.h - 100) / 2 + 8,
      r: Math.min(this.w * .40, (this.h - 200) / 1.84, 400)
    };
  },

  makeParticles() {
    const n = this.w < 600 ? 320 : 560;

    this.particles = Array.from({ length: n }, (_, i) => {
      const angle = rand(0, Math.PI * 2), spread = Math.sqrt(Math.random());

      return {
        x: this.w / 2, y: this.h / 2,
        sx: Math.cos(angle) * spread,
        sy: Math.sin(angle) * spread,
        t: (i / n) * Math.PI * 2,
        jitter: i % 5 === 0 ? rand(.55, .95) : rand(.96, 1.06),
        size: rand(5, 15),
        phase: rand(0, 6.28),
        speed: rand(1.2, 3.2),
        sprite: this.sprites[i % 4]
      };
    });
  },

  makeTiles() {
    const box = $("#photoHeart");
    box.textContent = "";
    const photos = CONFIG.memories.map(m => m.photo);

    if (!photos.length) {
      this.tiles = [];
      return;
    }

    const n = this.w < 600 ? 16 : 20;

    this.tiles = Array.from({ length: n }, (_, i) => {
      const tile = el("div", "tile");
      tile.append(image(photos[i % photos.length]));
      box.append(tile);
      return tile;
    });
  },

  place(tile, x, y, size, rotation, scale = 1) {
    tile.style.width = tile.style.height = `${size}px`;
    tile.style.transform = `translate(${x - size / 2}px, ${y - size / 2}px) rotate(${rotation}deg) scale(${scale})`;
  },

  scatter() {
    const cols = this.w < this.h ? 4 : 5, rows = Math.ceil(this.tiles.length / cols);
    const cw = this.w / cols, ch = (this.h - 140) / rows;
    const size = Math.min(cw, ch, 170) * .86;

    this.tiles.forEach((tile, i) => {
      const k = (i * 7) % this.tiles.length;
      this.place(tile, (k % cols + .5) * cw, 14 + (Math.floor(k / cols) + .5) * ch, size, ((i * 37) % 21) - 10);
    });
  },

  gather() {
    const { cx, cy, r } = this.geometry();
    const points = evenHeartPoints(this.tiles.length);

    const spacing = Math.min(...points.map((p, i) => {
      const q = points[(i + 1) % points.length];
      return Math.hypot(p.x - q.x, p.y - q.y);
    })) * r;

    const size = Math.max(34, Math.min(spacing * 1.12, 120));

    this.tiles.forEach((tile, i) => {
      this.place(tile, cx + points[i].x * r, cy + points[i].y * r, size, ((i * 29) % 13) - 6);
      tile.style.opacity = 1;
    });
  },

  play() {
    this.reset();
    this.running = true;
    this.resize();
    this.makeParticles();
    this.makeTiles();
    $("#finaleIntro").classList.add("gone");
    $("#skipFinaleBtn").hidden = false;

    if (!music.wanted) {
      $("#musicBtn").hidden = false;
      music.toggle(true);
    }

    this.start = this.last = performance.now();
    this.frame = requestAnimationFrame(now => this.tick(now));
  },

  once(name, t, action) {
    if (!this.flags[name] && t >= TIMELINE[name]) {
      this.flags[name] = true;
      action();
    }
  },

  caption(text) {
    $("#finaleCaption").textContent = text;
  },

  tick(now) {
    if (!this.running) return;

    if (now - this.last > 1000) this.start += now - this.last - 16;
    this.last = now;

    const t = (now - this.start) / 1000;

    this.once("dot", t, () => this.caption("Semuanya berawal dari satu titik kecil..."));
    this.once("burst", t, () => {
      $("#cinema").classList.add("lit");
      this.caption("...lalu tumbuh jadi banyak cerita...");
    });
    this.once("heart", t, () => this.caption("...yang pelan-pelan membentuk sesuatu."));

    this.once("photos", t, () => {
      this.caption("Ingat momen-momen ini?");
      this.scatter();

      this.tiles.forEach((tile, i) => {
        tile.style.transitionDelay = "0s";
        this.timers.push(setTimeout(() => {
          tile.style.opacity = 1;
        }, this.skipped ? 0 : i * 260));
      });
    });

    this.once("gather", t, () => {
      this.caption("Semuanya tentang kita.");
      this.gather();
    });

    this.once("message", t, () => {
      this.gather();
      this.caption("");
      $("#skipFinaleBtn").hidden = true;
      this.showMessage(true);
    });

    this.draw(t, now / 1000);
    this.frame = requestAnimationFrame(next => this.tick(next));
  },

  draw(t, clock) {
    const ctx = this.ctx, { cx, cy, r } = this.geometry();
    ctx.clearRect(0, 0, this.w, this.h);

    if (t < TIMELINE.dot) return;

    ctx.globalCompositeOperation = "lighter";

    if (t < TIMELINE.burst) {
      const grow = Math.min((t - TIMELINE.dot) / 1.6, 1);
      const size = 10 + grow * 60 + Math.sin(clock * 6) * 6;
      ctx.drawImage(this.sprites[1], this.w / 2 - size / 2, this.h / 2 - size / 2, size, size);
    } else {
      const forming = t >= TIMELINE.heart;
      const beat = t > TIMELINE.heart + 2
        ? 1 + Math.max(0, Math.sin(clock * 4.2)) ** 6 * .035
        : 1;
      const fade = t > TIMELINE.message ? .65 : 1;

      this.particles.forEach(p => {
        let tx, ty;

        if (forming) {
          const point = heartPoint(p.t);
          const k = r * p.jitter * beat * (t > TIMELINE.gather ? 1.14 : 1);
          tx = cx + point.x * k;
          ty = cy + point.y * k;
        } else {
          tx = this.w / 2 + p.sx * this.w * .52;
          ty = this.h / 2 + p.sy * this.h * .52;
        }

        const ease = forming ? .025 + p.speed * .008 : .022;
        p.x += (tx - p.x) * ease;
        p.y += (ty - p.y) * ease;

        const x = p.x + Math.sin(clock * p.speed + p.phase) * 3;
        const y = p.y + Math.cos(clock * p.speed + p.phase) * 3;
        const size = p.size * (.75 + .35 * Math.sin(clock * p.speed * 2 + p.phase));

        ctx.globalAlpha = fade;
        ctx.drawImage(p.sprite, x - size / 2, y - size / 2, size, size);
      });
    }

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  },

  showMessage(show) {
    $("#finaleMessage").hidden = !show;
    $("#cinema").classList.toggle("reading", show);
    $("#backMessageBtn").hidden = show;

    if (show) $(".message-inner").focus({ preventScroll: true });
  },

  reset() {
    this.running = false;
    this.skipped = false;
    cancelAnimationFrame(this.frame);
    this.timers.forEach(clearTimeout);
    this.timers = [];
    this.flags = {};
    this.tiles = [];
    $("#photoHeart").textContent = "";
    $("#cinema").classList.remove("lit", "reading");
    $("#finaleMessage").hidden = true;
    $("#finaleIntro").classList.remove("gone");
    $("#skipFinaleBtn").hidden = true;
    $("#backMessageBtn").hidden = true;
    this.caption("");

    if (this.ctx) this.ctx.clearRect(0, 0, this.w, this.h);
  }
};

/* ---------- Tombol keyboard ---------- */
document.addEventListener("keydown", e => {
  if (!$("#lightbox").hidden) {
    if (e.key === "Escape") lightbox.close();
    if (e.key === "ArrowLeft") lightbox.step(-1);
    if (e.key === "ArrowRight") lightbox.step(1);
    return;
  }

  if (e.target.matches("input")) return;
  if (e.key === "ArrowRight") goTo(state.page + 1);
  if (e.key === "ArrowLeft") goTo(state.page - 1);
});

/* ---------- Mulai ---------- */
buildDecor();
buildNav();
music.init();
initLogin();
letter.init();
initStory();
lightbox.init();
initWishes();
gifts.init();
finale.init();
initReveal();
updateNav();
sizeDecor(pages[0]);
