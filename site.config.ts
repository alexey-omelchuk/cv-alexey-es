// Only file that differs between the two deployments:
//   cv-alexey-es.calexia.es -> defaultLocale "es"
//   cv-alexey.calexia.es    -> defaultLocale "en"
export const siteConfig = {
  defaultLocale: "es" as "es" | "en",
  // CV PDF linked from the "Download CV" button of each language.
  cvPdf: {
    es: "/Alexey_Omelchuk_CV.pdf",
    en: "/Alexey_Omelchuk_CV_English.pdf",
  },
};
