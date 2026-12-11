const phone = "+36707268393";

export const site = {
  name: "Molnár Systems",
  url: "https://www.molnarsystems.hu",
  email: "zoltan@molnarsystems.hu",
  phone,
  phoneDisplay: phone.replace(/^(\+36)(\d{2})(\d{3})(\d{4})$/, "$1 $2 $3 $4"),
  location:
    "Ságvár, Siófok és környéke • Somogy megye • Távolabb egyeztetéssel • Online országosan",
  tagline:
    "Egyedi szoftver, webfejlesztés és automatizálás KKV-knak és magánszemélyeknek.",
  metaDescription:
    "Egyedi szoftver, weboldal, Excel-automatizálás és kimutatások KKV-knak és magánszemélyeknek. Ságvár, Siófok és környéke, Somogy megye. Távolabbi kiszállás egyeztetéssel, online országszerte.",
};

export const flags = {
  comingSoon: false, //true,
  showPhone: true,
};
