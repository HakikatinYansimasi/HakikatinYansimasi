// =========================================================
// 1) MOBİL MENÜ
// Telefonda ☰ butonuna basınca menüyü aç/kapa.
// =========================================================
const menuButon = document.querySelector(".menu-buton");
const menu = document.querySelector(".menu");

if (menuButon && menu) {
  menuButon.addEventListener("click", function () {
    const acikMi = menu.classList.toggle("acik"); // toggle, yeni durumu döndürür
    menuButon.setAttribute("aria-expanded", acikMi);
    menuButon.textContent = acikMi ? "✕" : "☰";
  });

  // Menüden bir bağlantıya tıklanınca menüyü kapat
  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      menu.classList.remove("acik");
      menuButon.setAttribute("aria-expanded", false);
      menuButon.textContent = "☰";
    });
  });
}

// =========================================================
// 2) AKTİF SAYFAYI İŞARETLE
// Adres çubuğundaki dosya adına bakıp menüde o bağlantıyı
// vurgular. Tek kod, bütün sayfalarda çalışır.
// =========================================================
let suankiSayfa = window.location.pathname.split("/").pop();
if (suankiSayfa === "") {
  suankiSayfa = "index.html";
}

document.querySelectorAll(".menu a").forEach(function (link) {
  if (link.getAttribute("href") === suankiSayfa) {
    link.classList.add("aktif");
    link.setAttribute("aria-current", "page"); // ekran okuyucu "şu anki sayfa" der
  }
});

// =========================================================
// 3) AÇIK / KOYU TEMA DÜĞMESİ
// <html> etiketindeki data-tema="koyu" varsa koyu tema açık.
// Seçim localStorage'a kaydedilir. Neden: Ziyaretçi başka
// sayfaya geçince ya da siteye tekrar gelince seçimi kalsın.
// =========================================================
const temaButon = document.querySelector(".tema-buton");
const kok = document.documentElement; // <html> etiketi

// Simgeyi CSS değiştiriyor. JS sadece ekran okuyucunun
// okuyacağı etiketi güncelliyor (simge görmeyenler için).
function temaButonYazisiniGuncelle() {
  const koyuMu = kok.dataset.tema === "koyu";
  temaButon.setAttribute("aria-label", koyuMu ? "Açık moda geç" : "Koyu moda geç");
  temaButon.title = koyuMu ? "Açık moda geç" : "Koyu moda geç"; // fareyle üstüne gelince ipucu
}

if (temaButon) {
  temaButonYazisiniGuncelle();

  temaButon.addEventListener("click", function () {
    if (kok.dataset.tema === "koyu") {
      delete kok.dataset.tema;              // açık temaya dön
      localStorage.setItem("tema", "acik");
    } else {
      kok.dataset.tema = "koyu";
      localStorage.setItem("tema", "koyu");
    }
    temaButonYazisiniGuncelle();
  });
}

// =========================================================
// 4) AYNI ANDA TEK SES ÇALSIN
// Bir kayıt başlayınca sayfadaki diğerlerini durdur.
// =========================================================
const sesler = document.querySelectorAll("audio");

sesler.forEach(function (ses) {
  ses.addEventListener("play", function () {
    sesler.forEach(function (digerSes) {
      if (digerSes !== ses) {
        digerSes.pause();
      }
    });
  });
});

// =========================================================
// 5) ALT BİLGİDEKİ YIL
// =========================================================
const yilAlani = document.getElementById("yil");
if (yilAlani) {
  yilAlani.textContent = new Date().getFullYear();
}
