const USERS = {
  // === GRUPPO CALENDARIO TURNI 2027 ===
  nurlan: {
    type: "calendar",
    name: "Nurlan",
    file: "nurlan.ics",
    title: "Yeni iliniz mübarək! / God Jul & Gott Nytt År!",
    subtitle: "2027-ci il iş cədvəliniz hazırdır.<br>Ditt arbetsschema för 2027 är klart.",
    btn: "📅 Təqvimi yüklə / Installera schema",
    info: "<strong>iPhone:</strong> Klikləyin və 'Hamısını əlavə et' seçin (ayrı təqvim yaradılır).<br><strong>Android:</strong> Faylı açın və yeni təqvim seçin. Zəngli saat: <strong>06:15</strong>.<br><br>🔕 <strong>Bildirişi söndürmək üçün / Stäng av larmet:</strong><br>• <em>iPhone:</em> Təqvim > Təqvimlər > (i) > 'Tədbir xəbərdarlıqları' söndürün.<br>• <em>Android:</em> Google Təqvim > Parametrlər > təqvimi seçin > bildirişləri silin."
  },
  fatou: {
    type: "calendar",
    name: "Fatou",
    file: "fatou.ics",
    title: "Joyeux Noël & Bonne Année ! / God Jul!",
    subtitle: "Ton planning de travail 2027 est prêt.<br>Ditt arbetsschema för 2027 är klart.",
    btn: "📅 Installer le calendrier / Installera",
    info: "<strong>iPhone :</strong> Appuie sur le bouton puis 'Tout ajouter' (crée un calendrier séparé).<br><strong>Android :</strong> Ouvre le fichier et choisis un nouveau calendrier. Alarme : <strong>06:15</strong>.<br><br>🔕 <strong>Désactiver l'alarme / Stäng av larmet :</strong><br>• <em>iPhone :</em> Calendrier > Calendriers > (i) > désactive 'Alertes d'événements'.<br>• <em>Android :</em> Google Agenda > Paramètres > choisis le calendrier > supprime les notifications."
  },
  mazin: {
    type: "calendar",
    name: "Mazin",
    file: "mazin.ics",
    title: "جەژنت پیرۆز بێت! / God Jul & Gott Nytt År!",
    subtitle: "خشتەی کارەکانت بۆ ساڵی ٢٠٢٧ ئامادەیە.<br>Ditt arbetsschema för 2027 är klart.",
    btn: "📅 دابەزاندنی خشتە / Installera schema",
    info: "<strong>iPhone:</strong> کرتە بکە و 'Add All' هەڵبژێرە.<br><strong>Android:</strong> فایلەکە بکەرەوە و ڕۆژژمێرێکی نوێ هەڵبژێرە. زەنگ: <strong>06:15</strong>.<br><br>🔕 <strong>بۆ کوژاندنەوەی زەنگەکە / Stäng av larmet:</strong><br>• <em>iPhone:</em> Calendar > Calendars > (i) > 'Event Alerts' بکوژێنەرەوە.<br>• <em>Android:</em> Google Calendar > Settings > ڕۆژژمێرەکە هەڵبژێرە > ئاگادارکردنەوەکان لاببە."
  },
  amar: {
    type: "calendar",
    name: "Amar",
    file: "amar.ics",
    title: "عيد ميلاد مجيد وسنة سعيدة! / God Jul!",
    subtitle: "جدول عملك لعام ٢٠٢٧ جاهز.<br>Ditt arbetsschema för 2027 är klart.",
    btn: "📅 تثبيت التقويم / Installera schema",
    info: "<strong>iPhone:</strong> اضغط على الزر ثم اختر 'إضافة الكل' (ينشئ تقويماً منفصلاً).<br><strong>Android:</strong> افتح الملف واختر تقويماً جديداً. المنبه: <strong>06:15</strong>.<br><br>🔕 <strong>لإيقاف التنبيه الصوتي / Stäng av larmet:</strong><br>• <em>iPhone:</em> التقويم > التقويمات > (i) > أوقف 'تنبيهات الأحداث'.<br>• <em>Android:</em> تقويم Google > الإعدادات > اختر التقويم > احذف الإشعارات."
  },
  yacoub: {
    type: "calendar",
    name: "Yacoub",
    file: "yacoub.ics",
    title: "عيد ميلاد مجيد وسنة سعيدة! / God Jul!",
    subtitle: "والله جدول عملك لعام ٢٠٢٧ جاهز!<br>Wallah, ditt arbetsschema för 2027 är klart!",
    btn: "📅 تثبيت التقويم / Installera schema",
    info: "<strong>iPhone:</strong> اضغط على الزر ثم اختر 'إضافة الكل' (ينشئ تقويماً منفصلاً).<br><strong>Android:</strong> افتح الملف واختر تقويماً جديداً. المنبه: <strong>06:15</strong>.<br><br>🔕 <strong>لإيقاف التنبيه الصوتي / Stäng av larmet:</strong><br>• <em>iPhone:</em> التقويم > التقويمات > (i) > أوقف 'تنبيهات الأحداث'.<br>• <em>Android:</em> تقويم Google > الإعدادات > اختر التقويم > احذف الإشعارات."
  },
  jens: {
    type: "calendar",
    name: "Jens",
    file: "jens.ics",
    title: "God Jul & Gott Nytt År!",
    subtitle: "Ditt arbetsschema för 2027 är klart.",
    btn: "📅 Installera schema 2027",
    info: "<strong>iPhone:</strong> Tryck på knappen och välj 'Lägg till alla' (skapar en egen kalender).<br><strong>Android:</strong> Öppna filen och importera till en ny kalender. Larm: <strong>06:15</strong>.<br><br>🔕 <strong>Stäng av larmet:</strong><br>• <em>iPhone:</em> Kalender > Kalendrar > (i) > stäng av 'Aktivitetspåminnelser'.<br>• <em>Android:</em> Google Kalender > Inställningar > välj kalendern > ta bort aviseringar."
  },
  liselotte: {
    type: "calendar",
    name: "Liselotte",
    file: "liselotte.ics",
    title: "God Jul & Gott Nytt År!",
    subtitle: "Ditt arbetsschema för 2027 är klart.",
    btn: "📅 Installera schema 2027",
    info: "<strong>iPhone:</strong> Tryck på knappen och välj 'Lägg till alla' (skapar en egen kalender).<br><strong>Android:</strong> Öppna filen och importera till en ny kalender. Larm: <strong>06:15</strong>.<br><br>🔕 <strong>Stäng av larmet:</strong><br>• <em>iPhone:</em> Kalender > Kalendrar > (i) > stäng av 'Aktivitetspåminnelser'.<br>• <em>Android:</em> Google Kalender > Inställningar > välj kalendern > ta bort aviseringar."
  },

  // === GRUPPO SCRATCH CARD (SOLO SVEDESE) ===
  patrik: {
    type: "scratch",
    name: "Patrik",
    scratchLabel: "SKRAPA HÄR",
    title: "God Jul, Patrik! 🎄",
    subtitle: "Skrapa guldkortet för att se din julklapp!",
    hint: "👆 Dra med fingret över kortet",
    tapHint: "🔍 Tryck på bilden för att förstora"
  },
  stefan: {
    type: "scratch",
    name: "Stefan",
    scratchLabel: "SKRAPA HÄR",
    title: "God Jul, Stefan! 🎄",
    subtitle: "Skrapa guldkortet för att se din julklapp!",
    hint: "👆 Dra med fingret över kortet",
    tapHint: "🔍 Tryck på bilden för att förstora"
  },
  annica: {
    type: "scratch",
    name: "Annica",
    scratchLabel: "SKRAPA HÄR",
    title: "God Jul, Annica! 🎄",
    subtitle: "Skrapa guldkortet för att se din julklapp!",
    hint: "👆 Dra med fingret över kortet",
    tapHint: "🔍 Tryck på bilden för att förstora"
  },
  pia: {
    type: "scratch",
    name: "Pia",
    scratchLabel: "SKRAPA HÄR",
    title: "God Jul, Pia! 🎄",
    subtitle: "Skrapa guldkortet för att se din julklapp!",
    hint: "👆 Dra med fingret över kortet",
    tapHint: "🔍 Tryck på bilden för att förstora"
  },
  astghik: {
    type: "scratch",
    name: "Astghik",
    scratchLabel: "SKRAPA HÄR",
    title: "God Jul, Astghik! 🎄",
    subtitle: "Skrapa guldkortet för att se din julklapp!",
    hint: "👆 Dra med fingret över kortet",
    tapHint: "🔍 Tryck på bilden för att förstora"
  },
  habiba: {
    type: "scratch",
    name: "Habiba",
    scratchLabel: "SKRAPA HÄR",
    title: "God Jul, Habiba! 🎄",
    subtitle: "Skrapa guldkortet för att se din julklapp!",
    hint: "👆 Dra med fingret över kortet",
    tapHint: "🔍 Tryck på bilden för att förstora"
  },

  // === ANTEPRIMA PRIVATA PER ANNA ===
  anna: {
    type: "scratch",
    name: "Anna",
    scratchLabel: "GRATTA QUI",
    title: "Buon Natale, Anna! 🎄",
    subtitle: "Gratta la patina dorata per scoprire il tuo regalo!",
    hint: "👆 Passa il dito sopra la carta",
    tapHint: "🔍 Tocca la foto per ingrandirla",
    overlayText: "Hai vinto esattamente quello che hanno vinto tutti gli altri:<br><strong>NIENTE!</strong><br>Ma BUON NATALE lo stesso!<br>/ Simone"
  }
};

function initApp() {
  const params = new URLSearchParams(window.location.search);
  const key = (params.get("u") || "patrik").toLowerCase().trim();
  const user = USERS[key] || USERS.patrik;
  const app = document.getElementById("app");

  if (user.type === "calendar") {
    app.innerHTML = `
      <div class="badge">Julklapp 2026 • ${user.name}</div>
      <h1>${user.title}</h1>
      <p class="subtitle">${user.subtitle}</p>
      <a class="btn-download" href="${user.file}" download="${user.file}">${user.btn}</a>
      <div class="instructions">${user.info}</div>
    `;
  } else {
    const overlayHtml = user.overlayText
      ? `<div class="prize-overlay">${user.overlayText}</div>`
      : "";
    app.innerHTML = `
      <div class="badge">Julklapp 2026 • ${user.name}</div>
      <h1>${user.title}</h1>
      <p class="subtitle">${user.subtitle}</p>
      <div class="scratch-wrapper" id="scratchBox">
        <div class="scratch-under" id="scratchUnder">
          <img src="santa.jpg" alt="Tomten över Västervik">
          ${overlayHtml}
        </div>
        <canvas id="scratchCanvas"></canvas>
      </div>
      <p class="hint" id="scratchHint">${user.hint}</p>
    `;
    setupScratchCanvas(user);
  }
}

function setupScratchCanvas(user) {
  const box = document.getElementById("scratchBox");
  const under = document.getElementById("scratchUnder");
  const canvas = document.getElementById("scratchCanvas");
  const hint = document.getElementById("scratchHint");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });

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
    ctx.font = "bold 18px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(user.scratchLabel || "SKRAPA HÄR", canvas.width / 2, canvas.height / 2);
  }

  resize();

  let isDrawing = false;
  let unlocked = false;
  let strokeCount = 0;

  function openFullscreenViewer() {
    const modal = document.createElement("div");
    modal.className = "jul-lightbox";
    modal.innerHTML = `
      <div class="jul-lightbox-inner">
        <img src="santa.jpg" alt="Tomten över Västervik">
        ${user.overlayText ? `<div class="prize-overlay">${user.overlayText}</div>` : ""}
      </div>
    `;
    modal.addEventListener("click", () => modal.remove());
    document.body.appendChild(modal);
  }

  function checkRevealProgress() {
    if (unlocked) return;
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparentPixels = 0;
    const totalSampled = Math.floor(imgData.length / 64);
    for (let i = 3; i < imgData.length; i += 64) {
      if (imgData[i] < 128) transparentPixels++;
    }
    if (transparentPixels / totalSampled > 0.88) {
      unlocked = true;
      canvas.style.transition = "opacity 0.4s ease";
      canvas.style.opacity = "0";
      setTimeout(() => {
        canvas.style.display = "none";
        if (hint && user.tapHint) hint.textContent = user.tapHint;
        under.style.cursor = "zoom-in";
        under.addEventListener("click", openFullscreenViewer);
      }, 400);
    }
  }

  function scratch(clientX, clientY) {
    if (unlocked) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2);
    ctx.fill();

    strokeCount++;
    if (strokeCount % 12 === 0) {
      checkRevealProgress();
    }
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
    if (isDrawing) {
      isDrawing = false;
      checkRevealProgress();
    }
  });
}

document.addEventListener("DOMContentLoaded", initApp);
