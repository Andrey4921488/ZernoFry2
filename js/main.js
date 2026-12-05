(function () {
  "use strict";

  const TRANSLATIONS = window.ZERNOFRY_TRANSLATIONS || {};
  const MODAL_SPECS = window.ZERNOFRY_MODAL_SPECS || {};

  function safeGetLang() {
    try {
      const saved = localStorage.getItem("zernofry-lang");
      if (saved && TRANSLATIONS[saved]) return saved;
    } catch (_) {}
    return "en";
  }

  function safeSaveLang(lang) {
    try {
      localStorage.setItem("zernofry-lang", lang);
    } catch (_) {}
  }

  let currentLang = safeGetLang();
  let currentPackVariant = "frying";
  let currentModalType = null;

  const packagingFormats = [
    {
      volume: "810 ml",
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
      volume: "1 L",
      typeKey: "pack.type.pet",
      useKey: "pack.use.retail",
      height: 205,
      isCanister: false,
      imgs: {
        frying: "frying/frying%201l.png",
        sunflower: "sunflower/sunflower%201l.png",
        private: "private%20label/private%201l.png",
      },
    },
    {
      volume: "4 L",
      typeKey: "pack.type.pet",
      useKey: "pack.use.foodservice",
      height: 215,
      isCanister: false,
      imgs: {
        frying: "frying/frying%204l.png",
        sunflower: "sunflower/sunflower%204l.png",
        private: "private%20label/private%204l.png",
      },
    },
    {
      volume: "5 L",
      typeKey: "pack.type.pet",
      useKey: "pack.use.foodservice",
      height: 225,
      isCanister: false,
      imgs: {
        frying: "frying/frying%205l.png",
        sunflower: "sunflower/sunflower%205l.png",
        private: "private%20label/private%205l%20.png",
      },
    },
    {
      volume: "10 L",
      typeKey: "pack.type.pet",
      useKey: "pack.use.kitchens",
      height: 242,
      isCanister: false,
      imgs: {
        frying: "frying/frying%2010l.png",
        sunflower: "sunflower/sunflower%2010l.png",
        private: "private%20label/privale%2010%20l%20.png",
      },
    },
    {
      volume: "10 L",
      typeKey: "pack.type.canister",
      useKey: "pack.use.foodservice",
      height: 190,
      isCanister: true,
      imgs: {
        frying: "frying/frying%2010l%20can%20.png",
        sunflower: "sunflower/sunflower%2010l%20can.png",
        private: "private%20label/private%2010l%20can%20.png",
      },
    },
    {
      volume: "20 L",
      typeKey: "pack.type.canister",
      useKey: "pack.use.catering",
      height: 215,
      isCanister: true,
      imgs: {
        frying: "frying/frying%2020l.png",
        sunflower: "sunflower/sunflower%2020l.png",
        private: "private%20label/private%2020l.png",
      },
    },
    {
      volume: "20 L",
      typeKey: "pack.type.metal",
      useKey: "pack.use.industry",
      height: 220,
      isCanister: true,
      imgs: {
        frying: "frying/frying%2020l%20metal.png",
        sunflower: "sunflower/sunflower%2020l%20metal%20.png",
        private: "private%20label/private%2020l%20metal.png",
      },
    },
  ];

  function t(key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || key;
  }

  function renderPackaging(variant) {
    currentPackVariant = variant;
    const packageGrid = document.getElementById("packageGrid");
    const packagingSection = document.getElementById("packaging");
    if (!packageGrid || !packagingSection) return;

    packagingSection.dataset.variant = variant;
    packageGrid.innerHTML = packagingFormats
      .map((item, idx) => {
        const typeLabel = t(item.typeKey);
        const useLabel = t(item.useKey);
        const imgClass = item.isCanister
          ? "package-card__img package-card__img--canister"
          : "package-card__img";
        const sizeStyle = item.isCanister
          ? `height:${item.height}px`
          : `max-height:${item.height}px`;

        return `
          <article class="package-card">
            <div class="package-card__visual">
              <span class="package-card__index">${String(idx + 1).padStart(2, "0")}</span>
              <img
                class="${imgClass}"
                style="${sizeStyle}"
                src="${item.imgs[variant]}"
                alt="${item.volume} ${typeLabel}"
                loading="lazy"
              />
            </div>
            <h4>${item.volume}</h4>
            <p>${typeLabel}</p>
            <small>${useLabel}</small>
          </article>`;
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

  function populateModal(type) {
    const langSpecs = MODAL_SPECS[currentLang] || MODAL_SPECS.en;
    const data = langSpecs && langSpecs[type];
    if (!data) return;

    document.getElementById("modalEyebrow").textContent = data.eyebrow;
    document.getElementById("modalTitle").textContent = data.title;
    document.getElementById("modalDesc").textContent = data.desc;
    document.getElementById("modalImg").src = data.img;
    document
      .getElementById("modalVisual")
      .classList.toggle("is-sunflower", data.isSunflower);

    const dict = TRANSLATIONS[currentLang] || {};
    document.getElementById("modalPdfBtn").href = dict["pdf.url"]
      ? encodeURI(dict["pdf.url"])
      : "#";
    document.getElementById("modalSpecBody").innerHTML = data.rows
      .map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`)
      .join("");
  }

  function applyLanguage(lang) {
    currentLang = TRANSLATIONS[lang] ? lang : "en";
    safeSaveLang(currentLang);
    document.documentElement.lang = currentLang;

    const dict = TRANSLATIONS[currentLang] || {};

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === currentLang);
    });

    const pdfBtn = document.getElementById("modalPdfBtn");
    if (pdfBtn && dict["pdf.url"]) {
      pdfBtn.href = encodeURI(dict["pdf.url"]);
    }

    renderPackaging(currentPackVariant);
    if (currentModalType) {
      populateModal(currentModalType);
    }
  }

  function init() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
    });

    document.querySelectorAll("[data-pack-variant]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document
          .querySelectorAll("[data-pack-variant]")
          .forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderPackaging(btn.dataset.packVariant);
      });
    });

    const euList = [
      "Austria",
      "Belgium",
      "Bulgaria",
      "Croatia",
      "Cyprus",
      "Czechia",
      "Denmark",
      "Estonia",
      "Finland",
      "France",
      "Germany",
      "Greece",
      "Hungary",
      "Ireland",
      "Italy",
      "Latvia",
      "Lithuania",
      "Luxembourg",
      "Malta",
      "Netherlands",
      "Poland",
      "Portugal",
      "Romania",
      "Slovakia",
      "Slovenia",
      "Spain",
      "Sweden",
    ];
    const euContainer = document.getElementById("euCountries");
    if (euContainer) {
      euContainer.innerHTML = euList
        .map(
          (c, i) => `<span><i>${String(i + 1).padStart(2, "0")}</i>${c}</span>`,
        )
        .join("");
    }

    document.querySelectorAll(".accordion__trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const item = trigger.closest(".accordion__item");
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
      btn.addEventListener("click", () => openModal(btn.dataset.openModal));
    });
    document
      .getElementById("modalClose")
      ?.addEventListener("click", closeModal);
    document
      .getElementById("modalQuoteBtn")
      ?.addEventListener("click", closeModal);
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    const header = document.getElementById("header");
    const nav = document.getElementById("nav");
    const menuToggle = document.getElementById("menuToggle");

    window.addEventListener(
      "scroll",
      () => header?.classList.toggle("scrolled", window.scrollY > 24),
      { passive: true },
    );

    menuToggle?.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuToggle.classList.toggle("active", open);
    });

    nav?.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle?.classList.remove("active");
      });
    });

    const quoteForm = document.getElementById("quoteForm");
    const formSuccess = document.getElementById("formSuccess");
    if (quoteForm && formSuccess) {
      const formFields = quoteForm.querySelectorAll(
        ".field, .sample-check, .form-footer",
      );

      quoteForm.addEventListener("submit", (e) => {
        e.preventDefault();
        formFields.forEach((el) => (el.style.display = "none"));
        formSuccess.classList.add("visible");
      });

      document.getElementById("resetFormBtn")?.addEventListener("click", () => {
        quoteForm.reset();
        formSuccess.classList.remove("visible");
        formFields.forEach((el) => (el.style.display = ""));
      });
    }

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 },
      );
      document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    } else {
      document
        .querySelectorAll(".reveal")
        .forEach((el) => el.classList.add("in-view"));
    }

    applyLanguage(currentLang);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
