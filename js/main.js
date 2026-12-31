(function () {
  "use strict";

  const TRANSLATIONS = window.ZERNOFRY_TRANSLATIONS || {};
  const MODAL_SPECS = window.ZERNOFRY_MODAL_SPECS || {};
  const hasLang = (k) => Object.prototype.hasOwnProperty.call(TRANSLATIONS, k);

  function safeGetLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      let q = params.get("lang");
      if (q === "ua") q = "uk";
      if (q && hasLang(q)) return q;
    } catch (_) {}

    try {
      const saved = localStorage.getItem("zernofry-lang");
      if (saved && hasLang(saved)) return saved;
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

  const FRYING_FORMATS = [
    {
      amount: "5",
      unitKey: "pack.unit.l",
      typeKey: "pack.type.pet",
      useKey: "pack.use.foodservice",
      height: 180,
      isCanister: false,
      img: "frying/frying%205l.webp",
    },
    {
      amount: "10",
      unitKey: "pack.unit.l",
      typeKey: "pack.type.pet",
      useKey: "pack.use.kitchens",
      height: 210,
      isCanister: false,
      img: "frying/frying%2010l.webp",
    },
    {
      amount: "20",
      unitKey: "pack.unit.l",
      typeKey: "pack.type.pet",
      useKey: "pack.use.catering",
      height: 265,
      isCanister: true,
      img: "frying/frying%2020l%20.webp",
    },
    {
      amount: "10",
      unitKey: "pack.unit.l",
      typeKey: "pack.type.canister",
      useKey: "pack.use.foodservice",
      height: 155,
      isCanister: true,
      img: "frying/frying%2010l%20can%20.webp",
    },
    {
      amount: "20",
      unitKey: "pack.unit.l",
      typeKey: "pack.type.canister",
      useKey: "pack.use.catering",
      height: 185,
      isCanister: true,
      img: "frying/frying%2020l%20can.webp",
    },
    {
      amount: "10",
      unitKey: "pack.unit.l",
      typeKey: "pack.type.metal",
      useKey: "pack.use.industry",
      height: 170,
      isCanister: true,
      img: "frying/frying%2020l%20metal.webp",
    },
    {
      amount: "20",
      unitKey: "pack.unit.l",
      typeKey: "pack.type.metal",
      useKey: "pack.use.industry",
      height: 195,
      isCanister: true,
      img: "frying/frying%2020l%20metal.webp",
    },
  ];

  const STANDARD_FORMATS = [
    {
      amount: "810",
      unitKey: "pack.unit.ml",
      typeKey: "pack.type.pet",
      useKey: "pack.use.retail",
      height: 185,
      isCanister: false,
      imgs: {
        sunflower: "sunflower/sunflower%20810ml.webp",
        private: "private%20label/private%20810ml%20.webp",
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
        sunflower: "sunflower/sunflower%201l.webp",
        private: "private%20label/private%201l.webp",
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
        sunflower: "sunflower/sunflower%204l.webp",
        private: "private%20label/private%204l.webp",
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
        sunflower: "sunflower/sunflower%205l.webp",
        private: "private%20label/private%205l%20.webp",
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
        sunflower: "sunflower/sunflower%2010l.webp",
        private: "private%20label/privale%2010%20l%20.webp",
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
        sunflower: "sunflower/sunflower%2010l%20can.webp",
        private: "private%20label/private%2010l%20can.webp",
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
        sunflower: "sunflower/sunflower%2020l.webp",
        private: "private%20label/private%2020l.webp",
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
        sunflower: "sunflower/sunflower%2020l%20metal%20.webp",
        private: "private%20label/private%2020l%20metal.webp",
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

  function renderPackaging(variant, animate) {
    currentPackVariant = variant;
    const packageGrid = document.getElementById("packageGrid");
    const packagingSection = document.getElementById("packaging");
    if (!packageGrid || !packagingSection) return;

    const doRender = () => {
      packagingSection.dataset.variant = variant;
      const list = variant === "frying" ? FRYING_FORMATS : STANDARD_FORMATS;

      packageGrid.innerHTML = list
        .map((item, idx) => {
          const volLabel = formatVolume(item.amount, item.unitKey);
          const typeLabel = t(item.typeKey);
          const useLabel = t(item.useKey);
          const src = variant === "frying" ? item.img : item.imgs[variant];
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
            src +
            '" alt="' +
            volLabel +
            " " +
            typeLabel +
            '" loading="lazy" decoding="async" />' +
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

      packageGrid.classList.remove("is-fading");
    };

    if (animate) {
      packageGrid.classList.add("is-fading");
      setTimeout(doRender, 180);
    } else {
      doRender();
    }
  }

  function renderLogisticsTable() {
    const tbody = document.getElementById("logisticsBody");
    if (!tbody) return;

    const rows = [
      {
        vol: formatVolume("1", "pack.unit.l"),
        type: t("pack.type.pet"),
        perCarton: "15",
        cartonsPallet: "45",
        bottlesPallet: "675",
        featured: true,
      },
      {
        vol: formatVolume("5", "pack.unit.l"),
        type: t("pack.type.pet"),
        perCarton: "3",
        cartonsPallet: "36",
        bottlesPallet: "108",
        featured: false,
      },
      {
        vol: formatVolume("10", "pack.unit.l"),
        type: t("pack.type.pet"),
        perCarton: "2",
        cartonsPallet: "36",
        bottlesPallet: "72",
        featured: true,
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
          r.bottlesPallet +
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
    const modalImg = document.getElementById("modalImg");
    modalImg.src = data.img;
    modalImg.alt = data.title;
    document
      .getElementById("modalVisual")
      .classList.toggle("is-sunflower", Boolean(data.isSunflower));

    document.getElementById("modalSpecBody").innerHTML = data.rows
      .map((row) => "<tr><th>" + row[0] + "</th><td>" + row[1] + "</td></tr>")
      .join("");
  }

  function applyLanguage(lang) {
    currentLang = hasLang(lang) ? lang : "de";
    document.documentElement.lang = currentLang;

    const dict = TRANSLATIONS[currentLang] || {};

    if (dict["meta.title"]) {
      document.title = dict["meta.title"];
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict["meta.desc"]) {
      metaDesc.setAttribute("content", dict["meta.desc"]);
    }

    const year = String(new Date().getFullYear());
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key].replace("{year}", year);
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle(
        "active",
        btn.getAttribute("data-lang") === currentLang,
      );
    });

    renderPackaging(currentPackVariant, false);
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
        safeSaveLang(currentLang);
      });
    });

    document.querySelectorAll("[data-pack-variant]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-pack-variant]").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        renderPackaging(btn.getAttribute("data-pack-variant"), true);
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
            const btn = el.querySelector(".accordion__trigger");
            if (btn) btn.setAttribute("aria-expanded", "false");
            const icon = el.querySelector(".accordion__icon");
            if (icon) icon.textContent = "+";
          });
        if (!isOpen) {
          item.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
          const icon = trigger.querySelector(".accordion__icon");
          if (icon) icon.textContent = "−";
        }
      });
    });

    const modal = document.getElementById("productModal");
    let lastFocus = null;

    function openModal(type) {
      if (!modal) return;
      lastFocus = document.activeElement;
      currentModalType = type;
      populateModal(type);
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      const box = modal.querySelector(".modal__box");
      if (box) box.scrollTop = 0;
      const closeBtn = document.getElementById("modalClose");
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      if (!modal || !currentModalType) return;
      currentModalType = null;
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      if (lastFocus && typeof lastFocus.focus === "function") {
        lastFocus.focus({ preventScroll: true });
      }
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
      menuToggle.setAttribute("aria-expanded", "false");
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
        menuToggle.setAttribute("aria-expanded", String(open));
        document.body.classList.toggle("menu-open", open);
      });

      nav.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", closeMenu);
      });
    }

    window.matchMedia("(min-width: 961px)").addEventListener("change", (e) => {
      if (e.matches) closeMenu();
    });

    const aud = document.querySelector(".audiences");
    if (aud && "IntersectionObserver" in window) {
      new IntersectionObserver(
        ([entry], obs) => {
          if (entry.isIntersecting) {
            aud.classList.add("is-bg");
            obs.disconnect();
          }
        },
        { rootMargin: "600px" },
      ).observe(aud);
    } else if (aud) {
      aud.classList.add("is-bg");
    }

    applyLanguage(currentLang);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
