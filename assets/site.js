(() => {
  const stored = window.localStorage.getItem("bigoit-legal-language");
  const browserLanguage = navigator.language.toLowerCase().startsWith("ar")
    ? "ar"
    : "en";
  const initial = stored === "ar" || stored === "en" ? stored : browserLanguage;

  const applyLanguage = (language) => {
    const isArabic = language === "ar";
    document.body.dataset.lang = language;
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
    window.localStorage.setItem("bigoit-legal-language", language);

    document.querySelectorAll("[data-language-switch]").forEach((button) => {
      button.textContent = isArabic ? "English" : "العربية";
      button.setAttribute(
        "aria-label",
        isArabic ? "Switch to English" : "التبديل إلى العربية",
      );
    });

    const titles = document.body.dataset;
    document.title = isArabic ? titles.titleAr : titles.titleEn;
  };

  document.querySelectorAll("[data-language-switch]").forEach((button) => {
    button.addEventListener("click", () => {
      applyLanguage(document.body.dataset.lang === "ar" ? "en" : "ar");
    });
  });

  applyLanguage(initial);
})();
