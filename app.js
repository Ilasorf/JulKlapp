const USERS = {
  // === GRUPPO CALENDARIO TURNI 2027 ===
  nurlan: {
    type: "calendar",
    name: "Nurlan",
    file: "nurlan.ics",
    title: "Yeni iliniz mübarək! / God Jul & Gott Nytt År!",
    subtitle: "2027-ci il iş cədvəliniz hazırdır.<br>Ditt arbetsschema för 2027 är klart.",
    btn: "📅 Təqvimi yüklə / Installera schema",
    info: "<strong>iPhone:</strong> Klikləyin və 'Hamısını əlavə et' seçin (ayrı təqvim yaradılır).<br><strong>Android:</strong> Faylı açın və yeni təqvim seçin. Zəngli saat: <strong>06:15</strong>."
  },
  fatou: {
    type: "calendar",
    name: "Fatou",
    file: "fatou.ics",
    title: "Joyeux Noël & Bonne Année ! / God Jul!",
    subtitle: "Ton planning de travail 2027 est prêt.<br>Ditt arbetsschema för 2027 är klart.",
    btn: "📅 Installer le calendrier / Installera",
    info: "<strong>iPhone :</strong> Appuie sur le bouton puis 'Tout ajouter' (crée un calendrier séparé).<br><strong>Android :</strong> Ouvre le fichier et choisis un nouveau calendrier. Alarme : <strong>06:15</strong>."
  },
  mazin: {
    type: "calendar",
    name: "Mazin",
    file: "mazin.ics",
    title: "جەژنت پیرۆز بێت! / God Jul & Gott Nytt År!",
    subtitle: "خشتەی کارەکانت بۆ ساڵی ٢٠٢٧ ئامادەیە.<br>Ditt arbetsschema för 2027 är klart.",
    btn: "📅 دابەزاندنی خشتە / Installera schema",
    info: "<strong>iPhone:</strong> کرتە بکە و 'Add All' هەڵبژێرە.<br><strong>Android:</strong> فایلەکە بکەرەوە و ڕۆژژمێرێکی نوێ هەڵبژێرە. زەنگ: <strong>06:15</strong>."
  },
  amar: {
    type: "calendar",
    name: "Amar",
    file: "amar.ics",
    title: "عيد ميلاد مجيد وسنة سعيدة! / God Jul!",
    subtitle: "جدول عملك لعام ٢٠٢٧ جاهز.<br>Ditt arbetsschema för 2027 är klart.",
    btn: "📅 تثبيت التقويم / Installera schema",
    info: "<strong>iPhone:</strong> اضغط على الزر ثم اختر 'إضافة الكل' (ينشئ تقويماً منفصلاً).<br><strong>Android:</strong> افتح الملف واختر تقويماً جديداً. المنبه: <strong>06:15</strong>."
  },
  yacoub: {
    type: "calendar",
    name: "Yacoub",
    file: "yacoub.ics",
    title: "عيد ميلاد مجيد وسنة سعيدة! / God Jul!",
    subtitle: "جدول عملك لعام ٢٠٢٧ جاهز.<br>Ditt arbetsschema för 2027 är klart.",
    btn: "📅 تثبيت التقويم / Installera schema",
    info: "<strong>iPhone:</strong> اضغط على الزر ثم اختر 'إضافة الكل' (ينشئ تقويماً منفصلاً).<br><strong>Android:</strong> افتح الملف واختر تقويماً جديداً. المنبه: <strong>06:15</strong>."
  },
  jens: {
    type: "calendar",
    name: "Jens",
    file: "jens.ics",
    title: "God Jul & Gott Nytt År!",
    subtitle: "Ditt arbetsschema för 2027 är klart.",
    btn: "📅 Installera schema 2027",
    info: "<strong>iPhone:</strong> Tryck på knappen och välj 'Lägg till alla' (skapar en egen kalender).<br><strong>Android:</strong> Öppna filen och importera till en ny kalender. Larm: <strong>06:15</strong>."
  },
  liselotte: {
    type: "calendar",
    name: "Liselotte",
    file: "liselotte.ics",
    title: "God Jul & Gott Nytt År!",
    subtitle: "Ditt arbetsschema för 2027 är klart.",
    btn: "📅 Installera schema 2027",
    info: "<strong>iPhone:</strong> Tryck på knappen och välj 'Lägg till alla' (skapar en egen kalender).<br><strong>Android:</strong> Öppna filen och importera till en ny kalender. Larm: <strong>06:15</strong>."
  },
  robbin: {
    type: "calendar",
    name: "Robbin",
    file: "robbin.ics",
    title: "God Jul & Gott Nytt År!",
    subtitle: "Ditt arbetsschema för 2027 är klart.",
    btn: "📅 Installera schema 2027",
    info: "<strong>iPhone:</strong> Tryck på knappen och välj 'Lägg till alla' (skapar en egen kalender).<br><strong>Android:</strong> Öppna filen och importera till en ny kalender. Larm: <strong>06:15</strong>."
  },

  // === GRUPPO SCRATCH CARD (A CHIAMATA / SENZA TURNI FISSI) ===
  patrik: {
    type: "scratch",
    name: "Patrik",
    title: "God Jul, Patrik! 🎄",
    subtitle: "Skrapa guldkortet för att se din julklapp!",
    hint: "👆 Dra med fingret över kortet",
    prizeTitle: "GOD JUL & GOTT NYTT ÅR!",
    prizeText: "Du har vunnit en riktig julöverraskning från Tomten över Västervik! 🎅✨"
  },
  annica: {
    type: "scratch",
    name: "Annica",
    title: "God Jul, Annica! 🎄",
    subtitle: "Skrapa guldkortet för att se din julklapp!",
    hint: "👆 Dra med fingret över kortet",
    prizeTitle: "GOD JUL & GOTT NYTT ÅR!",
    prizeText: "Du har vunnit en riktig julöverraskning från Tomten över Västervik! 🎅✨"
  },
  pia: {
    type: "scratch",
    name: "Pia",
    title: "God Jul, Pia! 🎄",
    subtitle: "Skrapa guldkortet för att se din julklapp!",
    hint: "👆 Dra med fingret över kortet",
    prizeTitle: "GOD JUL & GOTT NYTT ÅR!",
    prizeText: "Du har vunnit en riktig julöverraskning från Tomten över Västervik! 🎅✨"
  },
  astghik: {
    type: "scratch",
    name: "Astghik",
    title: "Շնորհավոր Ամանոր և Սուրբ Ծնունդ, Astghik! / God Jul! 🎄",
    subtitle: "Քերիր ոսկե քարտը քո նվերը տեսնելու համար։<br>Skrapa guldkortet för att se din julklapp!",
    hint: "👆 Մատով քերիր քարտը / Dra med fingret över kortet",
    prizeTitle: "ՇՆՈՐՀԱՎՈՐ ՍՈՒՐԲ ԾՆՈՒՆԴ / GOD JUL!",
    prizeText: "Դու շահել ես ամանորյա անակնկալ Վեստերվիկի Ձմեռ պապից։<br>Du har vunnit en julöverraskning från Tomten över Västervik! 🎅✨"
  },
  habiba: {
    type: "scratch",
    name: "Habiba",
    title: "سال نو و کرسمس مبارک، Habiba! / God Jul! 🎄",
    subtitle: "کارت طلایی را بتراشید تا تحفه خود را ببینید!<br>Skrapa guldkortet för att se din julklapp!",
    hint: "👆 با انگشت روی کارت بکشید / Dra med fingret över kortet",
    prizeTitle: "سال نو مبارک / GOD JUL!",
    prizeText: "شما یک سوپرایز کریسمس از بابانوئل بر فراز وسترویک برنده شدید!<br>Du har vunnit en julöverraskning från Tomten över Västervik! 🎅✨"
  }
};

function initApp() {
  const params = new URLSearchParams(window.location.search);
  const key = (params.get("u") || "patrik").toLowerCase().trim();
  const user = USERS[key] || USERS.patrik;
  const app = document.getElementById("app");

  if (user.type === "calendar") {
    app.innerHTML = `
      <div class="badge">Julklapp 2027 • ${user.name}</div>
      <h1>${user.title}</h1>
      <p class="subtitle">${user.subtitle}</p>
      <a class="btn-download" href="${user.file}" download="${user.file}">${user.btn}</a>
      <div class="instructions">${user.info}</div>
    `;
  } else {
    app.innerHTML = `
      <div class="badge">Julklapp 2027 • ${user.name}</div>
      <h1>${user.title}</h1>
      <p class="subtitle">${user.subtitle}</p>
      <div class="scratch-wrapper" id="scratchBox">
        <div class="scratch-under">
          <img src="santa.jpg" alt="Tomten över Västervik">
          <div class="prize-banner">
            <div class="prize-title">${user.prizeTitle}</div>
            <div class="prize-text">${user.prizeText}</div>
          </div>
        </div>
        <canvas id="scratchCanvas"></canvas>
      </div>
      <p class="hint">${user.hint}</p>
    `;
    setupScratchCanvas();
  }
}

function setupScratchCanvas() {
  const box = document.getElementById("scratchBox");
  const canvas = document.getElementById("scratchCanvas");
  const ctx = canvas.getContext("2d");

  function resize() {
    const rect = box.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, "#d4af37");
    grad.addColorStop(0.5, "#f9e076");
    grad.addColorStop(1, "#b8860b");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#5c3a00";
    ctx.font = "bold 22px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("✨ SKRAPA HÄR! ✨", canvas.width / 2, canvas.height / 2 - 10);
    ctx.font = "600 15px sans-serif";
    ctx.fillText("JULKLAPP 2027", canvas.width / 2, canvas.height / 2 + 20);
  }

  resize();

  let isDrawing = false;

  function scratch(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2);
    ctx.fill();
  }

  canvas.addEventListener("pointerdown", (e) => {
    isDrawing = true;
    scratch(e.clientX, e.clientY);
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!isDrawing) return;
    scratch(e.clientX, e.clientY);
  });

  window.addEventListener("pointerup", () => {
    isDrawing = false;
  });
}

document.addEventListener("DOMContentLoaded", initApp);
