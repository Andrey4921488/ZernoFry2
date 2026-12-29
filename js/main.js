(function () {
  "use strict";

  const TRANSLATIONS = window.ZERNOFRY_TRANSLATIONS || {};
  const MODAL_SPECS = window.ZERNOFRY_MODAL_SPECS || {};

  function safeGetLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = params.get("lang");
      if (q && TRANSLATIONS[q]) return q;
    } catch (_) {}

    try {
      const saved = localStorage.getItem("zernofry-lang");
      if (saved && TRANSLATIONS[saved]) return saved;
    } catch (_) {}

    return "de";
  }

  function safeSaveLang(lang) {
    try {
      localStorage.setItem("zernofry-lang", lang);
    } catch (_) {}
    try {
      if (window.location.protocol.startsWith("http")) {
        const url = new URL(window.location.href);
        url.searchParams.set("lang", lang);
        window.history.replaceState({}, "", url.toString());
      }
    } catch (_) {}
  }

  let currentLang = safeGetLang();
  let currentPackVariant = "frying";
  let currentModalType = null;

  const packagingFormats = [
    {
      amount: "810",
      unitKey: "pack.unit.ml",
      typeKey: "pack.type.pet",
      useKey: "pack.use.retail",
      height: 185,
      isCanister: false,
      imgs: {
        frying: "frying/frying%20810ml%20.png",
        sunflower: "sunflower/sunflower%20810ml.png",
        private: "private%20label/private%20810ml%20.png",
      },
    },
    {
      amount: "1",
      unitKey: "pack.unit.l",
      typeKey: "pack.type.pet",
      useKey: "pack.use.retail",
      height: 202,
      isCanister: false,
      imgs: {
        frying: "frying/frying%201l.png",
        sunflower: "sunflower/sunflower%201l.png",
        private: "private%20label/private%201l.png",
      },
    },
    {
      amount: "4",
      unitKey: "pack.unit.l",
      typeKey: "pack.type.pet",
      useKey: "pack.use.foodservice",
      height: 214,
      isCanister: false,
      imgs: {
        frying: "frying/frying%204l.png",
        sunflower: "sunflower/sunflower%204l.png",
        private: "private%20label/private%204l.png",
      },
    },
    {
      amount: "5",
      unitKey: "pack.unit.l",
      typeKey: "pack.type.pet",
      useKey: "pack.use.foodservice",
      height: 222,
      isCanister: false,
      imgs: {
        frying: "frying/frying%205l.png",
        sunflower: "sunflower/sunflower%205l.png",
        private: "private%20label/private%205l%20.png",
      },
    },
    {
      amount: "10",
      unitKey: "pack.unit.l",
      typeKey: "pack.type.pet",
      useKey: "pack.use.kitchens",
      height: 240,
      isCanister: false,
      imgs: {
        frying: "frying/frying%2010l.png",
        sunflower: "sunflower/sunflower%2010l.png",
        private: "private%20label/privale%2010%20l%20.png",
      },
    },
    {
      amount: "10",
      unitKey: "pack.unit.l",
      typeKey: "pack.type.canister",
      useKey: "pack.use.foodservice",
      height: 155,
      isCanister: true,
      imgs: {
        frying: "frying/frying%2010l%20can%20.png",
        sunflower: "sunflower/sunflower%2010l%20can.png",
        private: "private%20label/private%2010l%20can%20.png",
      },
    },
    {
      amount: "20",
      unitKey: "pack.unit.l",
      typeKey: "pack.type.canister",
      useKey: "pack.use.catering",
      height: 185,
      isCanister: true,
      imgs: {
        frying: "frying/frying%2020l.png",
        sunflower: "sunflower/sunflower%2020l.png",
        private: "private%20label/private%2020l.png",
      },
    },
    {
      amount: "20",
      unitKey: "pack.unit.l",
      typeKey: "pack.type.metal",
      useKey: "pack.use.industry",
      height: 195,
      isCanister: true,
      imgs: {
        frying: "frying/frying%2020l%20metal.png",
        sunflower: "sunflower/sunflower%2020l%20metal%20.png",
        private: "private%20label/private%2020l%20metal.png",
      },
    },
  ];

  const ACTIVE_EU_COUNTRIES = {
    de: [
      "Deutschland",
      "Frankreich",
      "Belgien",
      "Niederlande",
      "Schweden",
      "Finnland",
    ],
    en: ["Germany", "France", "Belgium", "Netherlands", "Sweden", "Finland"],
    uk: [
      "Німеччина",
      "Франція",
      "Бельгія",
      "Нідерланди",
      "Швеція",
      "Фінляндія",
    ],
  };

  function t(key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || key;
  }

  function formatVolume(amount, unitKey) {
    return amount + " " + t(unitKey);
  }

  function renderPackaging(variant) {
    currentPackVariant = variant;
    const packageGrid = document.getElementById("packageGrid");
    const packagingSection = document.getElementById("packaging");
    if (!packageGrid || !packagingSection) return;

    packagingSection.dataset.variant = variant;
    packageGrid.innerHTML = packagingFormats
      .map((item, idx) => {
        const volLabel = formatVolume(item.amount, item.unitKey);
        const typeLabel = t(item.typeKey);
        const useLabel = t(item.useKey);
        const imgClass = item.isCanister
          ? "package-card__img package-card__img--canister"
          : "package-card__img";
        const sizeStyle = item.isCanister
          ? "height:" + item.height + "px"
          : "max-height:" + item.height + "px";

        return (
          '<article class="package-card">' +
          '<div class="package-card__visual">' +
          '<span class="package-card__index">' +
          String(idx + 1).padStart(2, "0") +
          "</span>" +
          '<img class="' +
          imgClass +
          '" style="' +
          sizeStyle +
          '" src="' +
          item.imgs[variant] +
          '" alt="' +
          volLabel +
          " " +
          typeLabel +
          '" loading="lazy" />' +
          "</div>" +
          "<h4>" +
          volLabel +
          "</h4>" +
          "<p>" +
          typeLabel +
          "</p>" +
          "<small>" +
          useLabel +
          "</small>" +
          "</article>"
        );
      })
      .join("");

    packageGrid.querySelectorAll("img").forEach((img) => {
      img.addEventListener("error", function () {
        if (this.dataset.retried) return;
        this.dataset.retried = "1";
        const src = this.getAttribute("src") || "";
        if (src.endsWith("%20.png")) {
          this.setAttribute("src", src.replace("%20.png", ".png"));
        } else if (src.endsWith(".png")) {
          this.setAttribute("src", src.replace(/\.png$/, "%20.png"));
        }
      });
    });
  }

  function renderLogisticsTable() {
    const tbody = document.getElementById("logisticsBody");
    if (!tbody) return;

    const req = t("log.onRequest");
    const eur = t("log.eurPallet");

    const unitText =
      {
        de: {
          btl1: "675 Fl. / 675 L",
          wt1: "ca. 650 kg · 163 cm",
          c1: "45 (9 × 5 Lagen)",
          btl10: "72 Fl. / 720 L",
          wt10: "ca. 690 kg · 145 cm",
          c10: "36 (12 × 3 Lagen)",
        },
        en: {
          btl1: "675 btls / 675 L",
          wt1: "approx. 650 kg · 163 cm",
          c1: "45 (9 × 5 layers)",
          btl10: "72 btls / 720 L",
          wt10: "approx. 690 kg · 145 cm",
          c10: "36 (12 × 3 layers)",
        },
        uk: {
          btl1: "675 шт. / 675 л",
          wt1: "бл. 650 кг · 163 см",
          c1: "45 (9 × 5 шарів)",
          btl10: "72 шт. / 720 л",
          wt10: "бл. 690 кг · 145 см",
          c10: "36 (12 × 3 шари)",
        },
      }[currentLang] || {};

    const rows = [
      {
        vol: formatVolume("810", "pack.unit.ml"),
        type: t("pack.type.pet"),
        perCarton: "15",
        cartonsPallet: req,
        unitsLitres: req,
        weightHeight: req,
        pallet: eur,
      },
      {
        vol: formatVolume("1", "pack.unit.l"),
        type: t("pack.type.pet"),
        perCarton: "15",
        cartonsPallet: unitText.c1,
        unitsLitres: unitText.btl1,
        weightHeight: unitText.wt1,
        pallet: eur,
        featured: true,
      },
      {
        vol: formatVolume("4", "pack.unit.l"),
        type: t("pack.type.pet"),
        perCarton: "3 / 4",
        cartonsPallet: req,
        unitsLitres: req,
        weightHeight: req,
        pallet: eur,
      },
      {
        vol: formatVolume("5", "pack.unit.l"),
        type: t("pack.type.pet"),
        perCarton: "3",
        cartonsPallet: req,
        unitsLitres: req,
        weightHeight: req,
        pallet: eur,
      },
      {
        vol: formatVolume("10", "pack.unit.l"),
        type: t("pack.type.pet"),
        perCarton: "2",
        cartonsPallet: unitText.c10,
        unitsLitres: unitText.btl10,
        weightHeight: unitText.wt10,
        pallet: eur,
        featured: true,
      },
      {
        vol: formatVolume("10", "pack.unit.l"),
        type: t("pack.type.canister"),
        perCarton: "1",
        cartonsPallet: req,
        unitsLitres: req,
        weightHeight: req,
        pallet: eur,
      },
      {
        vol: formatVolume("20", "pack.unit.l"),
        type: t("pack.type.canister"),
        perCarton: "1",
        cartonsPallet: req,
        unitsLitres: req,
        weightHeight: req,
        pallet: eur,
      },
      {
        vol: formatVolume("20", "pack.unit.l"),
        type: t("pack.type.metal"),
        perCarton: "1",
        cartonsPallet: req,
        unitsLitres: req,
        weightHeight: req,
        pallet: eur,
      },
    ];

    tbody.innerHTML = rows
      .map(
        (r) =>
          '<tr class="' +
          (r.featured ? "is-featured" : "") +
          '">' +
          "<td><strong>" +
          r.vol +
          "</strong><span>" +
          r.type +
          "</span></td>" +
          "<td>" +
          r.perCarton +
          "</td>" +
          "<td>" +
          r.cartonsPallet +
          "</td>" +
          "<td>" +
          r.unitsLitres +
          "</td>" +
          "<td>" +
          r.weightHeight +
          "</td>" +
          "<td>" +
          r.pallet +
          "</td>" +
          "</tr>",
      )
      .join("");
  }

  function renderEuCountries() {
    const euContainer = document.getElementById("euCountries");
    if (!euContainer) return;
    const list = ACTIVE_EU_COUNTRIES[currentLang] || ACTIVE_EU_COUNTRIES.de;
    euContainer.innerHTML = list
      .map(
        (c, i) =>
          "<span><i>" + String(i + 1).padStart(2, "0") + "</i>" + c + "</span>",
      )
      .join("");
  }

  function populateModal(type) {
    const langSpecs = MODAL_SPECS[currentLang] || MODAL_SPECS.de;
    const data = langSpecs && langSpecs[type];
    if (!data) return;

    document.getElementById("modalEyebrow").textContent = data.eyebrow;
    document.getElementById("modalTitle").textContent = data.title;
    document.getElementById("modalDesc").textContent = data.desc;
    document.getElementById("modalImg").src = data.img;
    document
      .getElementById("modalVisual")
      .classList.toggle("is-sunflower", Boolean(data.isSunflower));

    const dict = TRANSLATIONS[currentLang] || {};
    const pdfBtn = document.getElementById("modalPdfBtn");
    if (pdfBtn) {
      if (dict["pdf.url"]) {
        pdfBtn.href = encodeURI(dict["pdf.url"]);
        pdfBtn.style.display = "inline-flex";
      } else {
        pdfBtn.style.display = "none";
      }
    }

    document.getElementById("modalSpecBody").innerHTML = data.rows
      .map((row) => "<tr><th>" + row[0] + "</th><td>" + row[1] + "</td></tr>")
      .join("");
  }

  function applyLanguage(lang) {
    currentLang = TRANSLATIONS[lang] ? lang : "de";
    safeSaveLang(currentLang);
    document.documentElement.lang = currentLang;

    const dict = TRANSLATIONS[currentLang] || {};

    if (dict["meta.title"]) {
      document.title = dict["meta.title"];
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict["meta.desc"]) {
      metaDesc.setAttribute("content", dict["meta.desc"]);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle(
        "active",
        btn.getAttribute("data-lang") === currentLang,
      );
    });

    renderPackaging(currentPackVariant);
    renderLogisticsTable();
    renderEuCountries();

    if (currentModalType) {
      populateModal(currentModalType);
    }
  }

  function init() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.getAttribute("data-lang"));
      });
    });

    document.querySelectorAll("[data-pack-variant]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document
          .querySelectorAll("[data-pack-variant]")
          .forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderPackaging(btn.getAttribute("data-pack-variant"));
      });
    });

    const plAfterImg = document.querySelector(".pl-mockup-wrap img");
    if (plAfterImg) {
      const markCustomLoaded = () => {
        if (!plAfterImg.dataset.usedFallback) {
          const wrap = plAfterImg.closest(".pl-mockup-wrap");
          if (wrap) wrap.classList.add("has-custom-img");
        }
      };

      if (plAfterImg.complete && plAfterImg.naturalWidth > 0) {
        markCustomLoaded();
      } else {
        plAfterImg.addEventListener("load", markCustomLoaded);
      }

      plAfterImg.addEventListener("error", () => {
        if (plAfterImg.dataset.usedFallback) return;
        plAfterImg.dataset.usedFallback = "1";
        if (plAfterImg.dataset.fallback) {
          plAfterImg.src = plAfterImg.dataset.fallback;
        }
      });
    }

    document.querySelectorAll(".accordion__trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const item = trigger.closest(".accordion__item");
        if (!item) return;
        const isOpen = item.classList.contains("is-open");
        item.parentElement
          .querySelectorAll(".accordion__item")
          .forEach((el) => {
            el.classList.remove("is-open");
            const icon = el.querySelector(".accordion__icon");
            if (icon) icon.textContent = "+";
          });
        if (!isOpen) {
          item.classList.add("is-open");
          const icon = trigger.querySelector(".accordion__icon");
          if (icon) icon.textContent = "−";
        }
      });
    });

    const modal = document.getElementById("productModal");

    function openModal(type) {
      if (!modal) return;
      currentModalType = type;
      populateModal(type);
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
    }

    function closeModal() {
      if (!modal) return;
      currentModalType = null;
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
    }

    document.querySelectorAll("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", () =>
        openModal(btn.getAttribute("data-open-modal")),
      );
    });
    const modalClose = document.getElementById("modalClose");
    if (modalClose) modalClose.addEventListener("click", closeModal);
    const modalQuoteBtn = document.getElementById("modalQuoteBtn");
    if (modalQuoteBtn) modalQuoteBtn.addEventListener("click", closeModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
      });
    }

    const header = document.getElementById("header");
    const nav = document.getElementById("nav");
    const menuToggle = document.getElementById("menuToggle");

    function closeMenu() {
      if (!nav || !menuToggle) return;
      nav.classList.remove("open");
      menuToggle.classList.remove("active");
      document.body.classList.remove("menu-open");
    }

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal();
        closeMenu();
      }
    });

    window.addEventListener(
      "scroll",
      () => {
        if (header) header.classList.toggle("scrolled", window.scrollY > 24);
      },
      { passive: true },
    );

    if (menuToggle && nav) {
      menuToggle.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        menuToggle.classList.toggle("active", open);
        document.body.classList.toggle("menu-open", open);
      });

      nav.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", closeMenu);
      });
    }

    applyLanguage(currentLang);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
