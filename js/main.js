document.addEventListener("DOMContentLoaded", () => {
  const languageButton = document.getElementById("languageToggle");
  const quoteForm = document.getElementById("quote");
  let currentLanguage = "ar";

  function setLanguage(language) {
    currentLanguage = language;
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-ar][data-en]").forEach((element) => {
      element.textContent = element.dataset[language];
    });

    document.querySelectorAll("[data-ar-placeholder][data-en-placeholder]").forEach((element) => {
      element.placeholder = element.dataset[language + "Placeholder"];
    });

    languageButton.textContent = language === "ar" ? "English" : "العربية";
    languageButton.setAttribute("aria-label", language === "ar" ? "Switch to English" : "التبديل إلى العربية");
    document.title = language === "ar"
      ? "م. محمد أشرف الشحات | مهندس مدني"
      : "Eng. Mohamed Ashraf El Shehat | Civil Engineer";
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.content = language === "ar"
        ? "م. محمد أشرف الشحات، مهندس مدني بخبرة 4 سنين. مشاريع وخدمات هندسية."
        : "Eng. Mohamed Ashraf El Shehat, a civil engineer with 4 years of experience. Projects and engineering services.";
    }
  }

  languageButton.addEventListener("click", () => {
    setLanguage(currentLanguage === "ar" ? "en" : "ar");
  });

  const fieldTranslations = {
    name: { ar: "اسمك", en: "Your name" },
    phone: { ar: "رقمك", en: "Your phone number" },
    details: { ar: "اكتب تفاصيل المشروع", en: "Describe your project" }
  };
  Object.entries(fieldTranslations).forEach(([id, values]) => {
    const field = document.getElementById(id);
    if (field) {
      field.dataset.arPlaceholder = values.ar;
      field.dataset.enPlaceholder = values.en;
    }
  });

  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = (id) => document.getElementById(id).value.trim() || "—";
    const labels = currentLanguage === "ar"
      ? { title: "طلب عرض سعر — م. محمد أشرف الشحات", name: "الاسم", phone: "الموبايل", kind: "نوع المشروع", details: "التفاصيل" }
      : { title: "Quote Request — Eng. Mohamed Ashraf El Shehat", name: "Name", phone: "Mobile", kind: "Project type", details: "Details" };
    const message = [
      labels.title,
      `${labels.name}: ${value("name")}`,
      `${labels.phone}: ${value("phone")}`,
      `${labels.kind}: ${value("kind")}`,
      `${labels.details}: ${value("details")}`
    ].join("\n");
    const whatsappUrl = "https://wa.me/201011384979?text=" + encodeURIComponent(message);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });

  setLanguage("ar");
});
