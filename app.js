
(function () {
  var D = window.FD;
  var state = { lang: "yi", tab: "tree", branch: "all", sibs: {}, town: "buczacz", gfilter: "all", dfilter: "all", lb: -1 };
  try { var sl = localStorage.getItem("fh-lang"); if (sl === "en" || sl === "yi") state.lang = sl; } catch (e) {}

  function yi() { return state.lang === "yi"; }
  function t(b) { return b ? (yi() ? b.yi : b.en) : ""; }
  // Everyday English names (English mode only; Yiddish keeps the formal names).
  var EN_EVERYDAY = {};
  function enName(id) { return (!yi() && id && EN_EVERYDAY[id]) ? EN_EVERYDAY[id] : null; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function el(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstElementChild; }

  var SIDE_BRANCH = { shia: "shared", hollender: "hollender", zafir: "zafir" };
  var COLORS = { hollender: "#8E4A45", weiss: "#96702F", zafir: "#3C6759", eimer: "#47637A", shared: "#8A6E45", gold: "#8A6E45" };

  // Extra archival photos with captions documented in the family research notes.
  var EXTRA = [
    { id: "x15", kind: "matzeivos", src: "./photos/matzeiva-chaya-sarah-zafir-784.jpg", title: { yi: "מצבה: באבא חיה שרה זאפיר ע\"ה", en: "Matzeiva: Baba Chaya Sarah Zafir a\"h" }, caption: { yi: "כ\"ח כסלו תשמ\"ד, קרית יואל #784", en: "28 Kislev 5744, Kiryas Yoel #784" }, branch: { yi: "זאפיר", en: "Zafir" } },
    { id: "x19", kind: "portraits", src: "./photos/hollender-vintage-wedding.jpg", ratio: "900/1122", title: { yi: "חתונה בילד, ר' יעקב זלמן האללענדער", en: "Wedding photo, R' Yaakov Zalman Hollender" }, caption: { yi: "אלטע חתונה בילד פון ר' יעקב זלמן האללענדער", en: "Vintage wedding photo of R' Yaakov Zalman Hollender" }, branch: { yi: "האללענדער", en: "Hollender" } },
    { id: "x20", kind: "portraits", src: "./photos/hollender-vintage-family.jpg", ratio: "880/1444", title: { yi: "אלטע משפחה בילד, ר' געציל און שרה האללענדער", en: "Vintage family photo, R' Getzil & Sarah Hollender" }, caption: { yi: "ר' געציל און שרה האללענדער מיט זייערע זין (ר' יעקב זלמן ערשטער פון רעכטס)", en: "R' Getzil & Sarah Hollender with their sons (R' Yaakov Zalman first from right)" }, branch: { yi: "האללענדער", en: "Hollender" } },
    { id: "x77", kind: "portraits", src: "./photos/sarah-hollender-friedman-portrait.jpg", ratio: "700/824", people: ["sarah-hollender"], title: { yi: "שרה האללענדער (פריעדמאן) ע\"ה", en: "Sarah Hollender (Friedman) a\"h" }, caption: { yi: "עלטער-באבע (פריעדמאן)", en: "Great-grandmother (Friedman)" }, branch: { yi: "האללענדער", en: "Hollender" } },
    { id: "x25", kind: "matzeivos", src: "./photos/matzeiva-getzil-hollender.jpg", ratio: "1206/2580", title: { yi: "מצבה: ר' אליקים צבי (געציל) האללענדער ז\"ל", en: "Matzeiva: R' Elyakim Tzvi (Getzil) Hollender z\"l" }, caption: { yi: "בן ר' ישראל משה הי\"ד, כ\"א כסלו תשמ\"ח, קרית יואל #1732", en: "Son of R' Yisrael Moshe הי\"ד, 21 Kislev 5748, Kiryas Yoel #1732" }, branch: { yi: "האללענדער", en: "Hollender" } },
    { id: "x27", kind: "matzeivos", src: "./photos/eimer-bnei-brak-matzeivos.jpg", people: ["shia-eimer", "esther-yenta-eimer", "z5a", "z5b", "z6a", "z6a2", "z6b", "z6b2"], title: { yi: "מצבות אין בני ברק: ר' יהושע און אסתר יענטא איימער", en: "Bnei Brak Matzeivos: R' Shia & Esther Yenta Eimer" }, caption: { yi: "זכרון יעקב (פאנעוועזש) בית החיים, בני ברק", en: "Zichron Yaakov (Ponevezh) Cemetery, Bnei Brak" }, branch: { yi: "איימער", en: "Eimer" } },
    { id: "x49", kind: "portraits", src: "./photos/mordechai-hersh-weiss-portrait.jpg", ratio: "912/792", people: ["mordechai-hersh-weiss"], title: { yi: "ר' מרדכי צבי (הערש) הכהן ווייס ז\"ל", en: "R' Mordechai Tzvi (Hersh) HaKohen Weiss z\"l" }, caption: { yi: "עלטער-זיידע (ווייס), אין זיין שטריימל", en: "Great-grandfather (Weiss), wearing his shtreimel" }, branch: { yi: "ווייס", en: "Weiss" } },
    { id: "x53", kind: "portraits", src: "./photos/mordechai-breindel-weiss-family-vintage.jpg", ratio: "1200/845", people: ["mordechai-hersh-weiss", "breindel-leah-weiss"], title: { yi: "ר' מרדכי הערש ז\"ל און בריינדל לאה ווייס ע\"ה מיט זייערע קינדער", en: "R' Mordechai Hersh z\"l & Breindel Leah Weiss a\"h with Their Children" }, caption: { yi: "אלטע פאמיליע בילד מיט דריי פון זייערע קליינע קינדער", en: "Vintage family photograph with three of their young children" }, branch: { yi: "ווייס", en: "Weiss" } },
    { id: "x54", kind: "portraits", src: "./photos/yosef-chaim-faiga-weiss-passport-family.jpg", ratio: "1410/1080", people: ["h4b", "h5b-hn", "mordechai-hersh-weiss"], title: { yi: "פארמלחמה'דיגע פאספארט בילד: די משפחה פון פייגא ווייס (האניג)", en: "Pre-war Passport Photo: The Family of Faiga Weiss (Honig)" }, caption: { yi: "פון דעם אלטן משפחה ביכל, אונטערגעשריבן: די משפחה בילד פונעם פאספארט", en: "From the old family notebook, captioned: the family picture from the passport" }, branch: { yi: "ווייס", en: "Weiss" } },
    { id: "x50", kind: "portraits", src: "./photos/mordechai-weiss-shabbos-table.jpg", ratio: "864/648", people: ["mordechai-hersh-weiss"], title: { yi: "ר' מרדכי הערש ווייס ז\"ל ביים שבת טיש", en: "R' Mordechai Hersh Weiss z\"l at the Shabbos Table" }, caption: { yi: "ר' מרדכי הערש ווייס ז\"ל אין שטריימל ביים שבת טיש מיט א קליינעם אייניקל", en: "R' Mordechai Hersh Weiss z\"l in his shtreimel at the Shabbos table with a young grandchild" }, branch: { yi: "ווייס", en: "Weiss" } },
    { id: "x51", kind: "documents", src: "./photos/doc-mordechai-weiss-romania-1962.jpg", ratio: "737/921", people: ["mordechai-hersh-weiss"], title: { yi: "רומענישער רייזע-דאקומענט (1962): ר' מרדכי הערש ווייס", en: "Romanian Travel Certificate (1962): R' Mordechai Hersh Weiss" }, caption: { yi: "Certificat de Calatorie פאר Weisz Maximilian, געבוירן 17 אפריל 1910, ארויסגעגעבן 24 אפריל 1962 אין סאטמאר צו פארן קיין בעלגיע", en: "Certificat de Calatorie for Weisz Maximilian, born April 17, 1910, issued April 24, 1962 in Satu Mare for travel to Belgium" }, branch: { yi: "ווייס", en: "Weiss" } },
    { id: "x52", kind: "documents", src: "./photos/doc-breindel-leah-weiss-permit-1966.jpg", ratio: "768/860", people: ["breindel-leah-weiss"], title: { yi: "אמעריקאנער אימיגראציע פערמיט (1966): בריינדל לאה (סערענא) ווייס", en: "U.S. INS Re-entry Permit (1966): Breindel Leah (Serena) Weiss" }, caption: { yi: "ארויסגעגעבן 23 מאי 1966 אין ניו יארק פאר Serena Weisz, 119 Rutledge St., Brooklyn (געבורטס דאטום אויפן פערמיט: 2 סעפטעמבער 1918)", en: "Issued May 23, 1966 in NYC for Serena Weisz, 119 Rutledge St., Brooklyn (permit birth date: Sept 2, 1918)" }, branch: { yi: "ווייס", en: "Weiss" } },
    // Yiddish newspaper hesped and Yad Vashem scans
    {"id": "x53", "kind": "documents", "src": "./photos/doc-obit-mordechai-hersh-weiss-1.jpg", "ratio": "1556/656", "people": ["mordechai-hersh-weiss", "h4b"], "title": {"yi": "הספד אין דער אידישער צייטונג: ר' מרדכי הערש ווייס ז\"ל (אנהייב)", "en": "Yiddish Newspaper Hesped: R' Mordechai Hersh Weiss z\"l (beginning)"}, "caption": {"yi": "דער אנהייב פונעם הספד, מיטן קעפל \"הרה\"ח ר' מרדכי הערש ווייס ז\"ל\"", "en": "The beginning of the hesped, with the headline \"הרה\"ח ר' מרדכי הערש ווייס ז\"ל\""}, "branch": {"yi": "ווייס", "en": "Weiss"}},
    {"id": "x54", "kind": "documents", "src": "./photos/doc-obit-mordechai-hersh-weiss-2.jpg", "ratio": "1112/1800", "people": ["mordechai-hersh-weiss", "h4b"], "title": {"yi": "הספד אין דער אידישער צייטונג: ר' מרדכי הערש ווייס ז\"ל (המשך)", "en": "Yiddish Newspaper Hesped: R' Mordechai Hersh Weiss z\"l (continued)"}, "caption": {"yi": "דער המשך פונעם הספד, מיטן קעפל \"הרה\"ח ר' מרדכי הערש ווייס ז\"ל\"", "en": "The continuation of the hesped, with the headline \"הרה\"ח ר' מרדכי הערש ווייס ז\"ל\""}, "branch": {"yi": "ווייס", "en": "Weiss"}},
    {"id": "x55", "kind": "documents", "src": "./photos/yv-pot-ilonka-libe-friedmann.jpg", "ratio": "1273/1800", "people": ["mordechai-hersh-weiss", "h4b"], "title": {"yi": "יד ושם דף עד: אילאנקא ליבע פריעדמאן (ווייס) הי\"ד", "en": "Yad Vashem Page of Testimony: Ilonka Libe Friedmann (Weisz) הי\"ד"}, "caption": {"yi": "טאטע: יוסף חיים ווייס, מאן: זאלטאן פריעדמאן, געוואוינט אין בערצו, סאטמאר", "en": "Father: Yosef Chaim Weisz, husband: Zoltan Friedmann, lived in Bercu, Szatmar"}, "branch": {"yi": "ווייס", "en": "Weiss"}},
    {"id": "x56", "kind": "documents", "src": "./photos/yv-pot-agi-friedmann.jpg", "ratio": "1273/1800", "people": ["mordechai-hersh-weiss", "h4b"], "title": {"yi": "יד ושם דף עד: אגי פריעדמאן הי\"ד", "en": "Yad Vashem Page of Testimony: Agi Friedmann הי\"ד"}, "caption": {"yi": "טאכטער פון זאלטאן פריעדמאן, געבוירן 1936 אין בערצו, סאטמאר", "en": "Daughter of Zoltan Friedmann, born 1936 in Bercu, Szatmar"}, "branch": {"yi": "ווייס", "en": "Weiss"}},
    {"id": "x57", "kind": "documents", "src": "./photos/yv-pot-jenoke-friedmann.jpg", "ratio": "1273/1800", "people": ["mordechai-hersh-weiss", "h4b"], "title": {"yi": "יד ושם דף עד: יענאקע פריעדמאן הי\"ד", "en": "Yad Vashem Page of Testimony: Jenoke Friedmann הי\"ד"}, "caption": {"yi": "זון פון זאלטאן פריעדמאן, געבוירן 1937 אין בערצו, סאטמאר", "en": "Son of Zoltan Friedmann, born 1937 in Bercu, Szatmar"}, "branch": {"yi": "ווייס", "en": "Weiss"}},
    {"id": "x58", "kind": "documents", "src": "./photos/yv-pot-zsuzsika-friedmann.jpg", "ratio": "1273/1800", "people": ["mordechai-hersh-weiss", "h4b"], "title": {"yi": "יד ושם דף עד: זשוזשיקא פריעדמאן הי\"ד", "en": "Yad Vashem Page of Testimony: Zsuzsika Friedmann הי\"ד"}, "caption": {"yi": "טאכטער פון זאלטאן פריעדמאן, געבוירן 1940 אין בערצו, סאטמאר", "en": "Daughter of Zoltan Friedmann, born 1940 in Bercu, Szatmar"}, "branch": {"yi": "ווייס", "en": "Weiss"}},
    {"id": "x59", "kind": "documents", "src": "./photos/yv-pot-jozsika-friedmann.jpg", "ratio": "1273/1800", "people": ["mordechai-hersh-weiss", "h4b"], "title": {"yi": "יד ושם דף עד: יאזשיקא פריעדמאן הי\"ד", "en": "Yad Vashem Page of Testimony: Jozsika Friedmann הי\"ד"}, "caption": {"yi": "זון פון זאלטאן פריעדמאן, געבוירן 1942 אין בערצו, סאטמאר", "en": "Son of Zoltan Friedmann, born 1942 in Bercu, Szatmar"}, "branch": {"yi": "ווייס", "en": "Weiss"}},
    {"id": "x60", "kind": "documents", "src": "./photos/yv-pot-adolf-avraham-tzvi-steinberger.jpg", "ratio": "1273/1800", "people": ["z5b", "z6b", "esther-yenta-eimer"], "title": {"yi": "יד ושם דף עד: אברהם צבי (אדאלף) שטיינבערגער הי\"ד", "en": "Yad Vashem Page of Testimony: Avraham Tzvi (Adolf) Steinberger הי\"ד"}, "caption": {"yi": "געבוירן 1877 אין נירבאטאר, איינגעגעבן דורך זיין זון ישראל משה", "en": "Born 1877 in Nyirbator, submitted by his son Yisrael Moshe"}, "branch": {"yi": "שטיינבערגער", "en": "Steinberger"}},
    {"id": "x61", "kind": "documents", "src": "./photos/yv-sefer-avraham-tzvi-steinberger.jpg", "ratio": "1800/1350", "people": ["z5b", "z6b", "esther-yenta-eimer"], "title": {"yi": "יד ושם, א ספר זייט: ר' אברהם צבי ב\"ר ישראל משה און מרת רבקה ב\"ר זאב דוב הי\"ד", "en": "Yad Vashem, sefer page: R' Avraham Tzvi b\"r Yisrael Moshe and Mrs. Rivkah b\"r Zev Dov הי\"ד"}, "caption": {"yi": "א זכרון זייט אינעם ספר, איינגעגעבן דורך ה\"ר שלמה שטיינבערגער", "en": "A memorial page in the sefer, dedicated by R' Shlomo Steinberger"}, "branch": {"yi": "שטיינבערגער", "en": "Steinberger"}},
    {"id": "x62", "kind": "documents", "src": "./photos/yv-pot-rivka-schwartz-steinberger-1.jpg", "ratio": "1273/1800", "people": ["z5b", "z6b2", "esther-yenta-eimer"], "title": {"yi": "יד ושם דף עד: רבקה (שווארץ) שטיינבערגער הי\"ד", "en": "Yad Vashem Page of Testimony: Rivka (Schwartz) Steinberger הי\"ד"}, "caption": {"yi": "דף עד נומער 1 פאר רבקה שטיינבערגער", "en": "Page of Testimony no. 1 for Rivka Steinberger"}, "branch": {"yi": "שטיינבערגער", "en": "Steinberger"}},
    {"id": "x63", "kind": "documents", "src": "./photos/yv-pot-rivka-schwartz-steinberger-2.jpg", "ratio": "1273/1800", "people": ["z5b", "z6b2", "esther-yenta-eimer"], "title": {"yi": "יד ושם דף עד: רבקה (שווארץ) שטיינבערגער הי\"ד (צווייטער דף)", "en": "Yad Vashem Page of Testimony: Rivka (Schwartz) Steinberger הי\"ד (second page)"}, "caption": {"yi": "דף עד נומער 2 פאר רבקה שטיינבערגער", "en": "Page of Testimony no. 2 for Rivka Steinberger"}, "branch": {"yi": "שטיינבערגער", "en": "Steinberger"}},
    {"id": "x64", "kind": "documents", "src": "./photos/yv-pot-wolf-zeev-steinberger.jpg", "ratio": "1273/1800", "people": ["z5b", "z6b", "esther-yenta-eimer"], "title": {"yi": "יד ושם דף עד: זאב (וואלף) שטיינבערגער הי\"ד", "en": "Yad Vashem Page of Testimony: Wolf Zeev Steinberger הי\"ד"}, "caption": {"yi": "א ברודער פון ר' אברהם צבי שטיינבערגער", "en": "A brother of R' Avraham Tzvi Steinberger"}, "branch": {"yi": "שטיינבערגער", "en": "Steinberger"}},
    {"id": "x65", "kind": "documents", "src": "./photos/yv-pot-schlomo-steinberger.jpg", "ratio": "1273/1800", "people": ["z5b", "z6b", "esther-yenta-eimer"], "title": {"yi": "יד ושם דף עד: שלמה שטיינבערגער הי\"ד", "en": "Yad Vashem Page of Testimony: Schlomo Steinberger הי\"ד"}, "caption": {"yi": "א ברודער פון ר' אברהם צבי שטיינבערגער", "en": "A brother of R' Avraham Tzvi Steinberger"}, "branch": {"yi": "שטיינבערגער", "en": "Steinberger"}},
    {"id": "x66", "kind": "documents", "src": "./photos/yv-pot-bencijon-steinberger.jpg", "ratio": "1273/1800", "people": ["z5b", "esther-yenta-eimer"], "title": {"yi": "יד ושם דף עד: בן ציון שטיינבערגער הי\"ד", "en": "Yad Vashem Page of Testimony: Bencijon Steinberger הי\"ד"}, "caption": {"yi": "געבוירן 1925 אין נירבאטאר", "en": "Born 1925 in Nyirbator"}, "branch": {"yi": "שטיינבערגער", "en": "Steinberger"}},
    {"id": "x67", "kind": "documents", "src": "./photos/yv-pot-samu-shmuel-tzvi-schwarz.jpg", "ratio": "1273/1800", "people": ["z5b", "z6b2", "esther-yenta-eimer"], "title": {"yi": "יד ושם דף עד: שמואל צבי (שאמו) שווארץ הי\"ד", "en": "Yad Vashem Page of Testimony: Samu Shmuel Tzvi Schwarz הי\"ד"}, "caption": {"yi": "א ברודער פון רבקה (שווארץ) שטיינבערגער", "en": "A brother of Rivkah (Schwartz) Steinberger"}, "branch": {"yi": "שטיינבערגער", "en": "Steinberger"}},
    {"id": "x68", "kind": "documents", "src": "./photos/yv-pot-serena-schwarz.jpg", "ratio": "1273/1800", "people": ["z5b", "z6b2", "esther-yenta-eimer"], "title": {"yi": "יד ושם דף עד: סערענא שווארץ הי\"ד", "en": "Yad Vashem Page of Testimony: Serena Schwarz הי\"ד"}, "caption": {"yi": "די ווייב פון שמואל צבי (שאמו) שווארץ, געבוירן 1892 אין נירבאטאר", "en": "Wife of Samu Shmuel Tzvi Schwarz, born 1892 in Nyirbator"}, "branch": {"yi": "שטיינבערגער", "en": "Steinberger"}},
    {"id": "x69", "kind": "documents", "src": "./photos/yv-pot-chaim-schwarz.jpg", "ratio": "1273/1800", "people": ["z5b", "z6b2", "esther-yenta-eimer"], "title": {"yi": "יד ושם דף עד: חיים שווארץ הי\"ד", "en": "Yad Vashem Page of Testimony: Chaim Schwarz הי\"ד"}, "caption": {"yi": "פון דער שווארץ משפחה אין נירבאטאר", "en": "Of the Schwarz family of Nyirbator"}, "branch": {"yi": "שטיינבערגער", "en": "Steinberger"}},
    {"id": "x70", "kind": "documents", "src": "./photos/yv-pot-aizik-leib-schwarz.jpg", "ratio": "1273/1800", "people": ["z5b", "z6b2", "esther-yenta-eimer"], "title": {"yi": "יד ושם דף עד: אייזיק לייב שווארץ הי\"ד", "en": "Yad Vashem Page of Testimony: Aizik Leib Schwarz הי\"ד"}, "caption": {"yi": "פון דער שווארץ משפחה אין נירבאטאר", "en": "Of the Schwarz family of Nyirbator"}, "branch": {"yi": "שטיינבערגער", "en": "Steinberger"}},
    {"id": "x71", "kind": "documents", "src": "./photos/yv-pot-lipa-schwarz.jpg", "ratio": "1301/1800", "people": ["z5b", "z6b2", "esther-yenta-eimer"], "title": {"yi": "יד ושם דף עד: ליפא שווארץ הי\"ד", "en": "Yad Vashem Page of Testimony: Lipa Schwarz הי\"ד"}, "caption": {"yi": "פון דער שווארץ משפחה אין נירבאטאר", "en": "Of the Schwarz family of Nyirbator"}, "branch": {"yi": "שטיינבערגער", "en": "Steinberger"}},
    {"id": "x72", "kind": "documents", "src": "./photos/yv-pot-frieda-schwarz.jpg", "ratio": "1273/1800", "people": ["z5b", "z6b2", "esther-yenta-eimer"], "title": {"yi": "יד ושם דף עד: פרידא שווארץ הי\"ד", "en": "Yad Vashem Page of Testimony: Frieda Schwarz הי\"ד"}, "caption": {"yi": "פון דער שווארץ משפחה אין נירבאטאר", "en": "Of the Schwarz family of Nyirbator"}, "branch": {"yi": "שטיינבערגער", "en": "Steinberger"}},
    {"id": "x73", "kind": "documents", "src": "./photos/yv-pot-naftali-nandor-eimer.jpg", "ratio": "1394/1800", "people": ["z5a", "shia-eimer"], "title": {"yi": "יד ושם דף עד: נפתלי (נאנדאר) איימער הי\"ד", "en": "Yad Vashem Page of Testimony: Naftali (Nandor) Eimer הי\"ד"}, "caption": {"yi": "געבוירן 1920 אין מאטעסאלקא, טאטע: צבי, מאמע: פייגא", "en": "Born 1920 in Mateszalka, father: Tzvi, mother: Feiga"}, "branch": {"yi": "איימער", "en": "Eimer"}},
    {"id": "x74", "kind": "documents", "src": "./photos/yv-pot-nandor-eimer.jpg", "ratio": "1396/1800", "people": ["z5a", "shia-eimer"], "title": {"yi": "יד ושם דף עד: נאנדאר איימער הי\"ד", "en": "Yad Vashem Page of Testimony: Nandor Eimer הי\"ד"}, "caption": {"yi": "דער צווייטער דף עד אויף דעם יד ושם רעקארד פון נפתלי (נאנדאר) איימער, געבוירן 1900 אין מאטעסאלקא, מאמע: פייגא", "en": "The second Page of Testimony on the Yad Vashem record of Naftali (Nandor) Eimer, born 1900 in Mateszalka, mother: Feiga"}, "branch": {"yi": "איימער", "en": "Eimer"}},
    {"id": "x75", "kind": "documents", "src": "./photos/yv-sefer-tzvi-ester-eimer.jpg", "ratio": "1350/1800", "people": ["z5a", "shia-eimer"], "title": {"yi": "יד ושם, א ספר זייט: צבי איימער און אסתר (גינצלער) איימער הי\"ד", "en": "Yad Vashem, sefer page: Tzvi Eimer and Ester (Gintzler) Eimer הי\"ד"}, "caption": {"yi": "א זכרון זייט אינעם ספר: \"האשה מרת אסתר ע\"ה, ובעלה הו' צבי איימר הי\"ד\"", "en": "A memorial page in the sefer listing Ester and her husband Tzvi Eimer הי\"ד"}, "branch": {"yi": "איימער", "en": "Eimer"}},
    {"id": "x76", "kind": "documents", "src": "./photos/yv-sefer-efraim-tzvi-zafir.jpg", "ratio": "1350/1800", "people": ["z4a", "z4a-dd", "chaim-zafir", "dovid-dov-zafir"], "title": {"yi": "יד ושם, א ספר זייט: ר' אפרים צבי זאפיר ב\"ר דוד דוב הי\"ד", "en": "Yad Vashem, sefer page: R' Efraim Tzvi Zafir b\"r Dovid Dov הי\"ד"}, "caption": {"yi": "א זכרון זייט אינעם ספר, פון קראלי, איינגעגעבן דורך זיין אייניקל אליעזר זאב זאפיר פון אנטווערפן", "en": "A memorial page in the sefer, from Carei, dedicated by his grandson Eliezer Zeev Zafir of Antwerp"}, "branch": {"yi": "זאפיר", "en": "Zafir"}},
  ];
  // Gallery (בילדער) is strictly historical photos, archival documents and matzeivos.
  var MODERN_GALLERY = ["avrum-yitzchok.jpg", "yisroel-yosef-hollender.jpg", "mordechai-hollender.jpg", "esther-yenta-hollender.jpg", "chaim-zanvil-hollender.jpg", "moshe-hollender.jpg", "elyakim-tzvi-hollender.jpg"];
  var GALLERY = D.GALLERY.concat(EXTRA).filter(function (g) { return MODERN_GALLERY.indexOf(g.src.split("/").pop()) < 0; });
  // Pictures tab order: people, then matzeivos, then documents, then places (shuls, buildings, towns) last.
  var GALLERY_KIND_ORDER = { portraits: 0, matzeivos: 1, documents: 2, places: 3 };
  GALLERY = GALLERY.map(function (g, i) { return [g, i]; }).sort(function (a, b) {
    var ka = GALLERY_KIND_ORDER[a[0].kind], kb = GALLERY_KIND_ORDER[b[0].kind];
    ka = ka === undefined ? 9 : ka; kb = kb === undefined ? 9 : kb;
    return ka - kb || a[1] - b[1];
  }).map(function (p) { return p[0]; });

  // ---------- lookups ----------
  var chainNodes = {};
  (function walkAll() {
    function walk(items) { items.forEach(function (it) { if (it.node) chainNodes[it.node.key] = it.node; if (it.pair) it.pair.forEach(function (p) { chainNodes[p.key] = p; }); if (it.tracks) it.tracks.forEach(walk); }); }
    D.COLUMNS.forEach(function (c) { walk(c.chain); if (c.chain.hidden) c.chain.hidden.forEach(function (n) { chainNodes[n.key] = n; }); });
  })();
  function person(id) { return D.PEOPLE.find(function (p) { return p.id === id; }); }
  function sibling(id) { return D.ALL_SIBLINGS.find(function (p) { return p.id === id; }); }
  // Face-centered square portrait crops used for the circular avatars.
  // Only real portrait photos appear here, never matzeivos.
  function pic(src, yiName, enName) { return { src: "./photos/" + src, alt: { yi: yiName, en: enName }, caption: { yi: yiName, en: enName } }; }
  var AVATARS = {
    "sib-shia": pic("shia-hollender.jpg", "יושע האללענדער", "Shia Hollender"),
    "matisyahu-hollender": pic("matisyahu-dov-hollender.jpg", "ר' מתתיהו דוב האללענדער", "R' Matisyahu Dov Hollender"),
    "gp-h-4": pic("matisyahu-dov-hollender.jpg", "ר' מתתיהו דוב האללענדער", "R' Matisyahu Dov Hollender"),
    "chana-faiga-hollender": pic("chana-faiga-hollender.jpg", "חנה פייגא האללענדער", "Chana Faiga Hollender"),
    "gp-z-3": pic("chana-faiga-hollender.jpg", "חנה פייגא האללענדער", "Chana Faiga Hollender"),
    "sib-elyakim": pic("elyakim-tzvi-hollender.jpg", "אליקים צבי (הערשי) האללענדער", "Elyakim Tzvi (Hershy) Hollender"),
    "sib-mordechai": pic("av-mordechai-hollender.jpg", "מרדכי האללענדער", "Mordechai Hollender"),
    "sib-yisrael-yosef": pic("av-yisroel-yosef-hollender.jpg", "ישראל יוסף האללענדער", "Yisrael Yosef Hollender"),
    "sib-esther-yenta": pic("av-esther-yenta-hollender.jpg", "אסתר יענטא האללענדער", "Esther Yenta Hollender"),
    // Intentional: av- files are swapped relative to their filenames (confirmed by Shia).
    "sib-chaim-zanvil": pic("av-moshe-hollender.jpg", "חיים זאנוויל האללענדער", "Chaim Zanvil Hollender"),
    "sib-moshe": pic("av-chaim-zanvil-hollender.jpg", "משה האללענדער", "Moshe Hollender"),
    "sib-sarah": pic("sarah-hollender.jpg", "שרה האללענדער", "Sarah Hollender"),
    "chaim-zafir": pic("av-chaim-zafir.jpg", "ר' חיים זאפיר", "R' Chaim Zafir"),
    "esther-yenta-eimer": pic("av-esther-yenta-eimer.jpg", "מרת אסתר יענטא איימער ע\"ה", "Esther Yenta Eimer a\"h"),
    "dovid-dov-zafir": pic("dovid-dov-zafir.jpg", "ר' דוד דוב זאפיר", "R' Dovid Dov Zafir"),
    "rivkah-zafir": pic("rivkah-zafir.jpg", "חיה רבקה זאפיר", "Chaya Rivkah Zafir"),
    "chaya-sarah-zafir": pic("av-chaya-sarah-zafir.jpg", "באבא חיה שרה זאפיר ע\"ה", "Baba Chaya Sarah Zafir a\"h"),
    "yaakov-zalman-hollender": pic("yaakov-zalman-hollender.jpg", "זיידע ר' יעקב זלמן האללענדער", "Zeide R' Yaakov Zalman Hollender"),
    "frimet-hollender": pic("frimet-hollender.jpg", "באבע פרומעט האללענדער", "Baba Frimet Hollender"),
    "mordechai-hersh-weiss": pic("av-mordechai-hersh-weiss.jpg", "ר' מרדכי צבי (הערש) הכהן ווייס ז\"ל", "R' Mordechai Tzvi (Hersh) HaKohen Weiss z\"l"),
    "breindel-leah-weiss": pic("av-breindel-leah-weiss.jpg", "בריינדל לאה ווייס (גוטמאן) ע\"ה", "Breindel Leah Weiss (Guttman) a\"h"),
    "sarah-hollender": pic("av-sarah-hollender-friedman.jpg", "שרה האללענדער (פריעדמאן) ע\"ה", "Sarah Hollender (Friedman) a\"h"),
    "h8e": pic("noda-biyehuda-portrait.jpg", "בעל נודע ביהודה (גראווירונג)", "The Noda BiYehuda (18th-c. engraving)")
  };
  var AVATAR_OWNER = {};
  Object.keys(AVATARS).forEach(function (k) { var src = AVATARS[k].src; if (!AVATAR_OWNER[src] || EN_EVERYDAY[k]) AVATAR_OWNER[src] = k; });
  function avCap(a, fallback) { var k = a && AVATAR_OWNER[a.src]; var en = k ? enName(k) : null; return en || fallback; }
  var MODERN_SRC = ["shia-hollender.jpg", "dovid-dov-zafir.jpg", "rivkah-zafir.jpg", "matisyahu-dov-hollender.jpg", "chana-faiga-hollender.jpg"].map(function (f) { return "./photos/" + f; });
  var MODERN_PORTRAIT = ["sib-shia", "sib-elyakim", "sib-mordechai", "sib-yisrael-yosef", "sib-esther-yenta", "sib-chaim-zanvil", "sib-moshe", "sib-sarah", "yaakov-zalman-hollender", "frimet-hollender", "dovid-dov-zafir", "rivkah-zafir", "matisyahu-hollender", "chana-faiga-hollender", "gp-h-4", "gp-z-3"];
  var PARENT_PROFILE_IDS = ["matisyahu-hollender", "chana-faiga-hollender", "gp-h-4", "gp-z-3"];
  function imageFor(id) {
    var p = person(id); if (p && p.image) return p.image;
    var s = sibling(id); if (s && s.image) return s.image;
    var n = chainNodes[id];
    if (n) { if (n.person) { var pp = person(n.person); if (pp && pp.image && !n.detail) return pp.image; } }
    return null;
  }
  function avatarSrc(id) {
    if (AVATARS[id]) return AVATARS[id].src;
    var n = chainNodes[id];
    if (n && n.person && !n.detail && AVATARS[n.person]) return AVATARS[n.person].src;
    return null;
  }
  function avatarObj(id) {
    if (AVATARS[id]) return AVATARS[id];
    var n = chainNodes[id];
    if (n && n.person && !n.detail && AVATARS[n.person]) return AVATARS[n.person];
    return null;
  }
  // Combined couple cards: portrait of each spouse (only those who have a real portrait).
  var COUPLES = {};
  function coupleKey(id) {
    if (COUPLES[id]) return id;
    var n = chainNodes[id];
    if (n && n.person && !n.detail && COUPLES[n.person]) return n.person;
    return null;
  }
  function couplePortraits(id) {
    var k = coupleKey(id);
    if (!k) return null;
    return COUPLES[k].map(function (m) { return AVATARS[m]; }).filter(Boolean);
  }
  function avatarGroup(id, cls) {
    var list = couplePortraits(id);
    if (list && list.length > 1) {
      return '<span class="avpair">' + list.map(function (a) { return '<span class="av ' + (cls || "") + '"><img src="' + esc(a.src) + '" alt="" loading="lazy" decoding="async"></span>'; }).join("") + "</span>";
    }
    if (list && list.length === 1) return '<span class="av ' + (cls || "") + '"><img src="' + esc(list[0].src) + '" alt="" loading="lazy" decoding="async"></span>';
    return avatar(id, cls);
  }
  // Circular avatar only when there is a real portrait photo; otherwise nothing.
  function avatar(id, cls) {
    var src = avatarSrc(id);
    if (!src) return "";
    return '<span class="av ' + (cls || "") + '"><img src="' + esc(src) + '" alt="" loading="lazy" decoding="async"></span>';
  }

  // ---------- header ----------
  var TABS = [
    { key: "tree", yi: "יוחס", en: "Family Tree", enShort: "Tree" },
    { key: "map", yi: "מאפע", en: "Roots Map" },
    { key: "stories", yi: "מעשיות", en: "Stories" },
    { key: "photos", yi: "בילדער", en: "Photos" },
    { key: "dates", yi: "לוח", en: "Dates" }
  ];
  function renderHeader() {
    document.documentElement.lang = yi() ? "yi" : "en";
    document.documentElement.dir = yi() ? "rtl" : "ltr";
    document.getElementById("title").textContent = yi() ? "משפחת האללענדער · יוחס" : "Hollender Family Lineage";
    document.getElementById("langBtn").textContent = yi() ? "English" : "אידיש";
    var pb = document.getElementById("printBtn");
    var pl = yi() ? "דרוקן" : "Print";
    pb.title = pl; pb.setAttribute("aria-label", pl);
    pb.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 8V3h10v5"/><rect x="3" y="8" width="18" height="9" rx="2"/><path d="M7 14h10v7H7z"/><circle cx="17.5" cy="11" r=".6" fill="currentColor"/></svg>';
    document.getElementById("tabs").innerHTML = TABS.map(function (tb) {
      var lbl = yi() ? tb.yi : tb.en;
      if (!yi() && tb.enShort) return '<button class="tab" role="tab" data-tab="' + tb.key + '" aria-selected="' + (state.tab === tb.key) + '" aria-label="' + esc(tb.en) + '"><span class="tab-long" aria-hidden="true">' + esc(tb.en) + '</span><span class="tab-short" aria-hidden="true">' + esc(tb.enShort) + "</span></button>";
      return '<button class="tab" role="tab" data-tab="' + tb.key + '" aria-selected="' + (state.tab === tb.key) + '">' + esc(lbl) + "</button>";
    }).join("");
  }

  // ---------- tree ----------
  function arrow(h) { h = h || 24; return '<svg class="arrow" width="18" height="' + h + '" viewBox="0 0 18 ' + h + '" aria-hidden="true"><line x1="9" y1="0" x2="9" y2="' + (h - 7) + '" stroke="currentColor" stroke-width="2"/><path d="M4 ' + (h - 9) + " L9 " + (h - 2) + " L14 " + (h - 9) + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
  function fork() {
    return '<div class="arrow fork" style="position:relative;height:40px;width:100%" aria-hidden="true"><span class="fork-fb">' + arrow(34) + '</span><svg viewBox="0 0 1000 40" preserveAspectRatio="none" style="display:block;width:100%;height:100%"><path d="M500 0 V16 H250 V38 M500 16 H750 V38" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>' +
      ["25%", "75%"].map(function (l) { return '<svg width="12" height="8" viewBox="0 0 12 8" style="position:absolute;bottom:0;left:' + l + ';transform:translateX(-50%)"><path d="M1 1 L6 7 L11 1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }).join("") + "</div>";
  }
  function siblingsOf(side) { return D.ALL_SIBLINGS.filter(function (x) { return x.side === side; }); }
  function sibToggle(side) {
    var open = !!state.sibs[side];
    return '<button class="sibt" data-sib="' + side + '" aria-expanded="' + open + '">' + (open ? "−" : "+") + (siblingsOf(side).length - 1) + " " + (yi() ? "געשוויסטער" : "siblings") + "</button>";
  }
  function sibList(side) {
    var info = D.SIDE_INFO[side];
    var open = !!state.sibs[side];
    return '<div class="sibs" style="--b:' + COLORS[SIDE_BRANCH[side]] + '"' + (open ? "" : " hidden") + '><div class="lbl">' + esc(t(info.strip)) + '</div><ol>' +
      siblingsOf(side).map(function (x, i) {
        return '<li><button type="button" class="sibrow' + (x.parent ? " parent" : "") + '" data-open="' + x.id + '" data-pid="' + esc(x.id) + '"><span class="n">' + (i + 1) + "</span>" + ((side === "shia" || side === "yides") ? avatar(x.id, "av-sm") : "") + "<span>" + esc(enName(x.id) || t(x.name)) + "</span>" +
          (x.parent && side !== "shia" && side !== "yides" ? '<span class="hl">' + esc(t(info.highlight).replace(" · ", "")) + "</span>" : "") + "</button></li>";
      }).join("") + "</ol></div>";
  }
  function chainCard(n) {
    var clickable = !!(n.person || n.detail);
    var raw = t(n.name);
    var name = n.tzadik ? raw.replace(/^★\s*/, "") : raw;
    if (!yi()) { var en1 = enName(n.key) || ((!n.detail && n.person) ? enName(n.person) : null); if (en1) name = en1; }
    var id = n.detail ? n.key : (n.person || n.key);
    var avId = (n.detail || AVATARS[n.key] || COUPLES[n.key]) ? n.key : (n.person || n.key);
    var inner = (n.tzadik ? '<span class="seal">★</span>' : "") + avatarGroup(avId, "av-lg") + '<div class="nm">' + esc(name) + "</div>";
    var btn = clickable ? '<button class="card' + (n.gold ? " gold" : "") + '" data-open="' + id + '" data-pid="' + esc(id) + '">' + inner + "</button>" : '<div class="card' + (n.gold ? " gold" : "") + '" data-pid="' + esc(id) + '">' + inner + "</div>";
    return '<div class="cc">' + btn + "" + "</div>";
  }
  function chainItems(items, single) {
    return items.map(function (it, i) {
      var split = !!(it.tracks && it.tracks.length > 1);
      var h = "";
      if (i > 0) h += arrow();
      if (it.node) h += chainCard(it.node);
      if (it.pair) h += '<div class="pair">' + it.pair.map(chainCard).join("") + "</div>";
      if (it.tracks) {
        var two = split && (single || it.beside);
        h += '<div class="tracks' + (two ? " two" : "") + (it.beside ? " beside" : "") + (it.gpSplit ? " gp-tracks" : "") + (it.stackNarrow ? " stack-narrow" : "") + (it.colsClass ? " " + it.colsClass : "") + '" ' + (two ? 'style="display:grid;grid-template-columns:1fr 1fr;align-items:start"' : "") + ">" + it.tracks.map(function (tr) {
          return '<div class="track' + (split && !it.gpSplit ? " split" : "") + '">' + chainItems(tr, single) + "</div>";
        }).join("") + "</div>";
      }
      if (it.bridge) h += '<div class="bridge">' + (yi() ? "★ דא טרעפן זיך ביידע זייטן" : "★ Both sides meet here") + "</div>";
      return '<div class="item">' + h + "</div>";
    }).join("");
  }
  function column(k, single) {
    var col = D.COLUMNS.find(function (c) { return c.key === k; });
    return '<div class="col" style="--b:' + COLORS[k] + '">' + arrow(20) + '<div class="coltitle">' + esc(t(col.title)) + "</div>" + chainItems(col.chain, single) + "</div>";
  }
  function parentCol(side, name, surname) {
    var pid = side === "hollender" ? "matisyahu-hollender" : "chana-faiga-hollender";
    return '<div class="pcol" style="--b:' + COLORS[SIDE_BRANCH[side]] + '"><button class="pcard" data-open="' + pid + '" data-pid="' + pid + '">' + avatar(pid, "av-lg") + '<div class="nm">' + esc(name) + "</div></button>" + sibToggle(side) + sibList(side) + "</div>";
  }

  // ---------- mobile Tree view = desktop 4-branch board inside a pan and zoom stage ----------
  function tpzMobile() { return window.innerWidth <= 767; }
  var tpz = { s: 1, x: 0, y: 0, fit: 1, key: null, bw: 1252, bh: 0, sw: 0, sh: 0 };
  var TPZ_BW = 1252;
  var tpzSuppressClick = false;
  function tpzEls() { return { stage: document.getElementById("tpzStage"), board: document.querySelector("#tpzStage > .treebody") }; }
  function tpzMeasure() {
    var e = tpzEls(); if (!e.stage || !e.board) return false;
    tpz.sw = e.stage.clientWidth; tpz.sh = e.stage.clientHeight;
    tpz.bw = e.board.offsetWidth || TPZ_BW; tpz.bh = e.board.offsetHeight;
    return true;
  }
  // Horizontal span (in board px) that should fit the stage: whole board, or the selected single branch
  function tpzFocusSpan() {
    var e = tpzEls();
    if (state.branch === "all") return { x0: 0, x1: tpz.bw };
    var col = e.board.querySelector(":scope > .col > .col");
    if (!col) return { x0: 0, x1: tpz.bw };
    var br = e.board.getBoundingClientRect(), cr = col.getBoundingClientRect();
    var x0 = (cr.left - br.left) / tpz.s, x1 = x0 + cr.width / tpz.s;
    return { x0: x0, x1: x1 };
  }
  function tpzClamp() {
    var cw = tpz.bw * tpz.s, ch = tpz.bh * tpz.s, pad = 0;
    if (cw <= tpz.sw) tpz.x = (tpz.sw - cw) / 2;
    else tpz.x = Math.min(pad, Math.max(tpz.sw - cw - pad, tpz.x));
    if (ch <= tpz.sh) tpz.y = Math.max(0, Math.min(tpz.y, tpz.sh - ch));
    else tpz.y = Math.min(0, Math.max(tpz.sh - ch, tpz.y));
    if (ch <= tpz.sh) tpz.y = 0;
  }
  function tpzApply(animate) {
    var e = tpzEls(); if (!e.board) return;
    e.board.classList.toggle("tpz-anim", !!animate);
    e.board.style.transform = "translate(" + tpz.x.toFixed(1) + "px," + tpz.y.toFixed(1) + "px) scale(" + tpz.s.toFixed(4) + ")";
  }
  function tpzFitScale() {
    var span = tpzFocusSpan();
    var w = Math.max(40, span.x1 - span.x0);
    return Math.min(1, (tpz.sw - 8) / w);
  }
  function tpzFit(animate) {
    if (!tpzMeasure()) return;
    var span = tpzFocusSpan();
    var s = tpzFitScale();
    tpz.fit = s; tpz.s = s; tpz.mode = "fit";
    tpz.x = tpz.sw / 2 - ((span.x0 + span.x1) / 2) * s;
    tpz.y = 0;
    tpzClamp(); tpzApply(animate);
  }
  // Phone start view: zoomed in on the top of the tree (the children, Shia and Yides), centered, at a readable scale.
  // The reset button still goes back to the full overview (tpzFit).
  var TPZ_TOP_SCALE = 0.8;
  function tpzInitial(animate) {
    if (!tpzMeasure()) return;
    tpz.fit = tpzFitScale();
    var s = Math.max(tpz.fit, Math.min(1, TPZ_TOP_SCALE));
    if (s <= tpz.fit + 0.002) { tpzFit(animate); return; }
    var e = tpzEls(), cx = tpz.bw / 2;
    var top = e.board.querySelector(".children");
    // Use the scale the board is actually drawn at: after a re-render (language or branch change) the new board starts unscaled.
    var cur = new DOMMatrix(getComputedStyle(e.board).transform).a || 1;
    if (top) { var br = e.board.getBoundingClientRect(), tr = top.getBoundingClientRect(); var topW = tr.width / cur; cx = (tr.left - br.left + tr.width / 2) / cur; if (topW > 40) s = Math.max(tpz.fit, Math.min(s, (tpz.sw - 20) / topW)); }
    tpz.s = s; tpz.mode = "initial";
    tpz.x = tpz.sw / 2 - cx * s;
    tpz.y = 0;
    tpzClamp(); tpzApply(animate);
  }
  function tpzZoomBy(factor, cx, cy, animate) {
    if (!tpzMeasure()) return;
    var ns = Math.max(tpz.fit * 0.9, Math.min(2.2, tpz.s * factor));
    tpz.mode = "custom";
    if (cx == null) { cx = tpz.sw / 2; cy = tpz.sh / 2; }
    var bx = (cx - tpz.x) / tpz.s, by = (cy - tpz.y) / tpz.s;
    tpz.s = ns; tpz.x = cx - bx * ns; tpz.y = cy - by * ns;
    tpzClamp(); tpzApply(animate);
  }
  function tpzReveal(card) {
    var e = tpzEls(); if (!e.stage || !e.board || !card) return;
    if (!tpzMeasure()) return;
    var br = e.board.getBoundingClientRect(), cr = card.getBoundingClientRect();
    var bx = (cr.left - br.left + cr.width / 2) / tpz.s, by = (cr.top - br.top + cr.height / 2) / tpz.s;
    var ns = Math.max(tpz.s, Math.min(1, Math.max(tpz.fit, 0.8)));
    tpz.s = ns;
    tpz.x = tpz.sw / 2 - bx * ns;
    tpz.y = tpz.sh / 2 - by * ns;
    tpzClamp(); tpzApply(true);
    try { e.stage.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (er) {}
  }
  function initTpz() {
    var e = tpzEls(); if (!e.stage || !e.board) return;
    var stage = e.stage;
    var key = state.branch + "|" + state.lang + "|" + Math.round(window.innerWidth);
    tpzMeasure();
    if (tpz.key !== key) { tpz.key = key; tpzInitial(false); }
    else { tpz.s = Math.max(tpz.fit * 0.9, tpz.s); tpzClamp(); tpzApply(false); }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () {
      if (!tpzMeasure()) return;
      var span = tpzFocusSpan(); var f = Math.min(1, (tpz.sw - 8) / Math.max(40, span.x1 - span.x0));
      if (Math.abs(f - tpz.fit) > 0.002) { var wasFit = Math.abs(tpz.s - tpz.fit) < 0.002; tpz.fit = f; if (wasFit && tpz.mode !== "initial") { tpzFit(false); return; } if (tpz.mode === "initial") { tpzInitial(false); return; } }
      tpzClamp(); tpzApply(false);
    });

    var pts = {}, moved = false, pinch = null, start = null, multi = false;
    function ids() { return Object.keys(pts); }
    function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
    stage.addEventListener("pointerdown", function (e2) {
      if (e2.pointerType === "mouse" && e2.button !== 0) return;
      pts[e2.pointerId] = { x: e2.clientX, y: e2.clientY };
      var k = ids();
      if (k.length === 1) {
        moved = false; multi = false; start = { x: e2.clientX, y: e2.clientY, ox: tpz.x, oy: tpz.y };
      } else if (k.length === 2) {
        multi = true; moved = true;
        var a = pts[k[0]], b = pts[k[1]];
        var r = stage.getBoundingClientRect();
        pinch = { d: dist(a, b), s: tpz.s, mx: (a.x + b.x) / 2 - r.left, my: (a.y + b.y) / 2 - r.top, x: tpz.x, y: tpz.y };
      }
    });
    stage.addEventListener("pointermove", function (e2) {
      if (!(e2.pointerId in pts)) return;
      pts[e2.pointerId] = { x: e2.clientX, y: e2.clientY };
      var k = ids();
      if (k.length >= 2 && pinch) {
        var a = pts[k[0]], b = pts[k[1]];
        var r = stage.getBoundingClientRect();
        var mx = (a.x + b.x) / 2 - r.left, my = (a.y + b.y) / 2 - r.top;
        var ns = Math.max(tpz.fit * 0.9, Math.min(2.2, pinch.s * dist(a, b) / Math.max(1, pinch.d)));
        tpz.mode = "custom";
        var bx = (pinch.mx - pinch.x) / pinch.s, by = (pinch.my - pinch.y) / pinch.s;
        tpz.s = ns; tpz.x = mx - bx * ns; tpz.y = my - by * ns;
        tpzClamp(); tpzApply(false);
        return;
      }
      if (k.length === 1 && start && !multi) {
        var dx = e2.clientX - start.x, dy = e2.clientY - start.y;
        if (!moved && Math.hypot(dx, dy) < 8) return;
        if (!moved) { moved = true; try { stage.setPointerCapture(e2.pointerId); } catch (er) {} }
        tpz.x = start.ox + dx; tpz.y = start.oy + dy;
        tpzClamp(); tpzApply(false);
      }
    });
    function end(e2) {
      if (e2 && e2.pointerId in pts) delete pts[e2.pointerId];
      var k = ids();
      if (k.length < 2) pinch = null;
      if (k.length === 1) { var p = pts[k[0]]; start = { x: p.x, y: p.y, ox: tpz.x, oy: tpz.y }; }
      if (k.length === 0) {
        if (moved) { tpzSuppressClick = true; setTimeout(function () { tpzSuppressClick = false; }, 350); }
        start = null; multi = false;
      }
    }
    stage.addEventListener("pointerup", end);
    stage.addEventListener("pointercancel", end);
    stage.addEventListener("dragstart", function (e2) { e2.preventDefault(); });
    stage.addEventListener("wheel", function (e2) {
      if (!(e2.ctrlKey || e2.metaKey)) return;
      e2.preventDefault();
      var r = stage.getBoundingClientRect();
      tpzZoomBy(e2.deltaY < 0 ? 1.12 : 1 / 1.12, e2.clientX - r.left, e2.clientY - r.top, false);
    }, { passive: false });
  }
  // A drag or pinch must not turn into a tap on a card underneath
  document.addEventListener("click", function (e) {
    if (tpzSuppressClick && e.target.closest && e.target.closest("#tpzStage")) { e.stopPropagation(); e.preventDefault(); tpzSuppressClick = false; }
  }, true);
  var tpzWasMobile = tpzMobile(), tpzRz = null;
  window.addEventListener("resize", function () {
    clearTimeout(tpzRz);
    tpzRz = setTimeout(function () {
      if (state.tab !== "tree") { tpzWasMobile = tpzMobile(); return; }
      var m = tpzMobile();
      if (m !== tpzWasMobile) { tpzWasMobile = m; tpz.key = null; renderTree(); return; }
      if (m && tpzMeasure()) { tpz.key = null; tpz.key = state.branch + "|" + state.lang + "|" + Math.round(window.innerWidth); tpzInitial(false); }
    }, 150);
  });

  function renderTree() {
    var h = treeTools();
    var tpzWrap = tpzMobile();
    if (tpzWrap) h += '<div class="tpz" id="tpz"><div class="tpz-stage" id="tpzStage">';
    h += '<div class="treebody" id="treebody"><div class="col" style="--b:' + COLORS.shared + '">';
    h += '<div class="children children-8">' + D.SIBLINGS.map(function (kid) {
      return '<button class="child" data-open="' + kid.id + '" data-pid="' + kid.id + '">' + avatar(kid.id, "av-lg ring") + '<div class="nm">' + esc(t(kid.name)) + "</div></button>";
    }).join("") + "</div>";
    h += arrow(30);
    h += '<div class="parents">' + parentCol("hollender", yi() ? "ר' מתתיהו דוב" : "R' Matisyahu Dov", "") +
      '<div class="marriage"><svg width="44" height="14" viewBox="0 0 44 14" aria-hidden="true"><line x1="0" y1="7" x2="44" y2="7" stroke="currentColor" stroke-width="2"/><circle cx="22" cy="7" r="5.5" fill="#FFFDF9" stroke="currentColor" stroke-width="1.5"/></svg></div>' +
      parentCol("zafir", yi() ? "חנה פייגא" : "Chana Faiga", "") + "</div>";
    if (state.branch === "all") {
      h += fork();
      h += '<div class="sides">' + [["hollender", "weiss"], ["zafir", "eimer"]].map(function (sd) {
        var col = D.COLUMNS.find(function (c) { return c.key === sd[0]; });
        return '<div class="side" style="--b:' + COLORS.shared + '">' + arrow() + '<div class="side-label">' + esc(t(col.side)) + "</div>" + fork() + '<div class="cols2">' + column(sd[0]) + column(sd[1]) + "</div></div>";
      }).join("") + "</div>";
    } else {
      h += '<div class="col" style="--b:' + COLORS[state.branch] + ";max-width:" + (state.branch === "hollender" ? "680px" : "440px") + '">' + arrow(26) + column(state.branch, true) + "</div>";
    }
    h += "</div></div>";
    if (tpzWrap) h += "</div></div>";
    document.getElementById("tree").innerHTML = printTitle("tree") + h;
    var tb = document.getElementById("treebody"); if (tb) tb.className = "treebody br-" + state.branch + (tpzMobile() ? " tpz-board" : "");
    if (tpzMobile()) initTpz();
    else centerDesktopTree();
    dtpSchedule();
    requestAnimationFrame(function () { requestAnimationFrame(dtpSchedule); });
  }
  function centerDesktopTree() {
    var host = document.getElementById("tree");
    if (!host) return;
    requestAnimationFrame(function () {
      if (host.scrollWidth <= host.clientWidth + 2) return;
      var top = host.querySelector(".children") || host.querySelector(".parents") || host.querySelector(".treebody");
      if (!top) return;
      var hr = host.getBoundingClientRect(), tr = top.getBoundingClientRect();
      host.scrollLeft += (tr.left + tr.width / 2) - (hr.left + hr.width / 2);
    });
  }


  // ---------- map ----------
  var markers = {};
  // Roots map outlines: Natural Earth 50m countries, lakes and rivers (public domain), simplified and projected.
  var ROOTS_GEO = { w: 1033.7, h: 710.0, lon0: 13.6, lat1: 52.0, scale: 100.0, k: 0.662620,
    land: [
      "M-66.3 -100L42 -100L35.7 -93.3L35 -87.8L43.3 -78.3L60.6 -64.6L67.5 -52.9L63.3 -36L67.3 -27.8L71.6 -25L73.2 -20.7L73.2 -11L76.4 -8.2L71.2 9.5L66.4 16.8L67.8 22.9L74.5 33.8L75.5 37.3L73.6 45.5L74.5 47.6L86.5 53.7L88.5 56.5L93.9 74.7L87.3 99.1L77.3 118.2L74.4 118.5L67.2 114.4L67.8 108.5L65.9 108.1L62.7 100.6L47.7 96.2L45.3 97.1L43.5 99.8L46.3 104.7L51.5 108.6L51 110.1L39.9 113.9L19.8 123.9L6.7 128.3L-2.9 129.5L-4.9 130.7L-8.4 138.3L-10.9 139.9L-14.9 137.8L-19.5 141.4L-24 142.3L-27.8 149L-38.7 151L-43.6 159.4L-55.3 156.9L-66.3 160.4L-66.3 249.1L-64.1 253.9L-52.1 267.1L-45.3 267L-30.4 284.2L-24.7 288.8L-20.6 290.3L-13.2 302.2L-10.6 304.4L-3.5 304L11.3 318.4L14.2 323.3L12.3 341.3L8.2 345.8L5 347.7L-7.5 341.8L-9.3 343.5L-12.6 360.6L-14.9 363.9L-18.4 366.9L-34.3 372.5L-46.6 379.6L-52.1 383.9L-55.6 389.3L-55.7 392.4L-42.8 410.9L-42.8 419.2L-46.5 427.8L-37.5 430.1L-36.2 434.5L-38.8 452.2L-41.9 452.4L-52.4 445.8L-54.1 443.6L-53.3 439.3L-54.9 436.1L-60.6 433.1L-66.3 434.3Z", // DEU
      "M346.7 248.9L341.2 250.6L331.1 250.9L319.1 260.9L315.7 266.4L302.2 274.3L298.8 282L297.2 293.5L294.9 296.3L285.8 300.1L275.6 311.2L266.7 315.8L257.3 317.2L237.8 313.9L234.3 315.9L229.5 321.9L224.3 332.3L222.2 340.1L217.6 329.6L206.3 326.6L195 320.4L190.7 320L183.4 326.1L162.8 324.5L147.4 313.6L139.2 314L119.5 304.3L113.4 302.6L103.5 305.4L97.2 300.2L92.3 299.9L90.9 301.6L87.6 322.9L81 322.6L78.6 325.3L73.3 332.8L72.3 340.1L58.9 337.4L55.1 338.4L50.9 342.4L39.1 342.1L29.8 339.8L25.8 330.8L14.2 323.3L5.6 312.3L-3.5 304L-10.6 304.4L-20.6 290.3L-24.7 288.8L-30.4 284.2L-45.3 267L-52.1 267.1L-64.1 253.9L-66.3 249.1L-66.3 160.4L-55.3 156.9L-43.6 159.4L-38.7 151L-27.8 149L-24 142.3L-19.5 141.4L-14.9 137.8L-10.9 139.9L-8.4 138.3L-4.9 130.7L-2.9 129.5L6.7 128.3L19.8 123.9L39.9 113.9L51 110.1L51.5 108.6L46.3 104.7L43.5 99.8L45.3 97.1L47.7 96.2L62.7 100.6L65.9 108.1L67.8 108.5L67.2 114.4L74.4 118.5L77.3 118.2L80.1 114.1L85.9 113.9L91.6 111.3L92.4 98.6L109.9 104.1L111.1 111.7L116.2 118.8L141.2 126L152 132.3L155.6 133L159.5 138.8L177.7 134.4L182.9 137.9L186.8 142.6L184.1 148.3L177.7 151.7L173 157.6L174.3 160.6L181.2 163.3L191.3 175.2L198.6 187.8L201.4 189.8L204 190.3L214.8 181.3L224.6 176.3L224.9 174L216.6 158.5L217.3 157.3L235.4 162.2L252.8 174.5L262 173.6L271.8 169.3L273 170.1L274 176.9L272.3 180.6L264.3 184.3L266.8 188.4L270.4 189.9L280.4 201.7L283.3 202.8L290.5 200.1L293.4 196.5L298.1 200.7L305.2 203.5L311.8 208.6L314.6 207L325.8 209.8L328.8 212.1L331 224.2L345 238.6L346.7 248.9Z", // CZE
      "M-66.3 434.3L-60.6 433.1L-54.9 436.1L-53.3 439.3L-54.1 443.6L-52.4 445.8L-41.9 452.4L-38.8 452.2L-36.2 434.5L-37.5 430.1L-46.5 427.8L-42.8 419.2L-42.8 410.9L-55.7 392.4L-55.6 389.3L-52.1 383.9L-46.6 379.6L-34.3 372.5L-18.4 366.9L-14.9 363.9L-12.6 360.6L-9.3 343.5L-7.5 341.8L5 347.7L8.2 345.8L12.3 341.3L14.2 323.3L25.8 330.8L29.8 339.8L39.1 342.1L50.9 342.4L55.1 338.4L58.9 337.4L72.3 340.1L73.3 332.8L78.6 325.3L81 322.6L87.6 322.9L90.9 301.6L92.3 299.9L97.2 300.2L103.5 305.4L113.4 302.6L119.5 304.3L139.2 314L147.4 313.6L162.8 324.5L183.4 326.1L190.7 320L195 320.4L206.3 326.6L217.6 329.6L222.2 340.1L221.5 344.9L216.2 355.9L216.4 361.3L231 396L235.1 399.4L231.2 403.6L230.4 409.9L227.9 412.7L227.3 416.3L229.7 429.2L213.6 430.6L211.1 432.1L198.2 424.9L195.5 425.3L186.9 432.6L187.7 434.4L201.4 439.1L203.9 446.4L200.3 455.2L193.1 459.5L188.4 460L189.7 472.7L186.7 477.7L188.1 485.4L191 486L191.7 487.7L189.6 497.8L187.1 500.3L181 499.8L175.8 502.8L165.2 513.7L161.5 515.5L157.5 519.9L157.7 529.4L156.2 532.2L143.6 528.9L134.7 530.2L128.9 534.5L121.9 537L107.1 535.7L85.7 539.4L82.2 542L76.6 550.1L66.1 556.4L62.9 560L59.9 558.3L33.1 553.8L15.3 548.9L-7.3 544.4L-28.6 542.7L-66.3 534.6Z", // AUT
      "M663 48.2L667.9 60.5L666.4 64.8L666.9 69L680.1 87.4L688.2 106L695.5 112.7L696.1 115.5L693.2 118L688.9 119.1L687.7 121.4L692.2 127.7L695.4 138.3L695.1 147L687.3 159L670 162.3L649.9 182.6L625.3 210.1L599.6 246.1L605.1 270.5L603.4 282.9L612.7 291.9L612.2 296.1L610.3 297.9L595 292.3L587.9 291.9L557.9 279L554.5 270.1L549.3 265.7L537.5 261.8L532.7 258.8L513.6 257.1L495.6 258.2L490.4 266L486.8 268.3L477.1 267.1L472.4 263L464.9 260.8L448.1 261.5L434.9 268.4L431.2 272.9L427.9 281.9L418.5 277.9L411 280.8L408 279.6L410 273L409.1 262.8L399.6 259.3L389.6 242.4L387.1 240.2L374.4 248.9L367.7 260L355.7 260.4L353.7 250.2L346.7 248.9L345 238.6L331 224.2L328.8 212.1L325.8 209.8L314.6 207L311.8 208.6L305.2 203.5L298.1 200.7L293.4 196.5L290.5 200.1L283.3 202.8L280.4 201.7L270.4 189.9L264.8 186L264.3 184.3L272.3 180.6L274 176.9L273 170.1L271.8 169.3L262 173.6L252.8 174.5L235.4 162.2L217.3 157.3L216.6 158.5L224.9 174L224.6 176.3L214.8 181.3L204 190.3L201.4 189.8L198.6 187.8L191.3 175.2L181.2 163.3L174.3 160.6L173 157.6L177.7 151.7L182.7 150L186.8 142.6L182.9 137.9L177.7 134.4L159.5 138.8L155.6 133L152 132.3L141.2 126L116.2 118.8L111.1 111.7L109.9 104.1L92.4 98.6L91.6 111.3L85.9 113.9L80.1 114.1L90.4 90.5L93.9 74.7L88.5 56.5L86.5 53.7L74.5 47.6L73.6 45.5L75.5 37.3L74.5 33.8L67.8 22.9L66.4 16.8L71.2 9.5L76.4 -8.2L73.2 -11L73.2 -20.7L71.6 -25L67.3 -27.8L63.3 -36L67.5 -52.9L60.6 -64.6L43.3 -78.3L35 -87.8L35.7 -93.3L42 -100L682 -100L683.6 -81.9L682.6 -70.4L678.8 -66.4L654.6 -55.2L650.1 -51.6L636.4 -33.8L634.5 -28.7L635.9 -25.7L653.2 -17L662.5 -10.3L666.1 -4L666 2.7L663.1 12L664.3 19.1L659 29L658.6 38.1L663 48.2Z", // POL
      "M592.3 292.7L591.3 296.9L582.4 312.7L576.2 331.4L566.1 343.1L565.3 359.5L564 360.7L541.2 366.2L538.1 365.3L527.7 350.4L520.2 344.8L515.7 344.7L503.4 348.9L494.8 349.4L481.5 345.4L466.7 345L456.5 347.3L446.2 370.4L420.8 385.3L417.4 386.9L399.3 377.7L395.2 378.7L390.8 383.8L388.8 388.9L375.4 392.7L352.1 394.9L344 400L341.3 406.1L341.1 410.7L343.1 414.7L339.5 421.3L301.2 423.7L275.8 423L267.4 419L246.3 400.9L243.7 399.6L235.1 399.4L231 396L216.4 361.3L216.2 355.9L221.5 344.9L224.3 332.3L229.5 321.9L234.3 315.9L237.8 313.9L257.3 317.2L266.7 315.8L275.6 311.2L285.8 300.1L294.9 296.3L297.2 293.5L298.8 282L302.2 274.3L315.7 266.4L319.1 260.9L331.1 250.9L341.2 250.6L346.7 248.9L353.7 250.2L355.7 260.4L367.7 260L374.4 248.9L387.1 240.2L389.6 242.4L399.6 259.3L409.1 262.8L410 273L408 279.6L411 280.8L418.5 277.9L427.9 281.9L431.2 272.9L434.9 268.4L448.1 261.5L464.9 260.8L472.4 263L477.1 267.1L486.8 268.3L490.4 266L495.6 258.2L513.6 257.1L532.7 258.8L537.5 261.8L549.3 265.7L554.5 270.1L557.9 279L592.3 292.7Z", // SVK
      "M565.3 359.5L573.4 359.3L579.8 374.4L591.1 379.5L595.2 386.6L601.4 389.6L607.6 389L613.4 397L612.7 400.3L614.7 405.3L601.4 420.1L596.9 423.4L593.9 424L589.2 422.7L575.9 427.2L564 442.8L556.6 449.5L556.3 460.4L547.9 469.5L542.4 486.2L534.2 495.6L533.6 503.6L523.1 521L521.9 524.7L523.3 529.6L511.6 539.2L507.1 551.4L507.9 558.8L503 560.8L500.4 569.6L493 575.8L479.5 574L474.5 575.4L471 582.7L464.7 586.7L457.7 583.3L442.7 586.7L440.1 589.1L434.8 585.8L419.7 583.9L413.8 585.4L398.5 583.1L393 584.5L385.7 593.6L376.2 599.7L371.6 601.6L367.5 601.3L363.6 598.4L358.9 604L353 606.9L339.4 610.1L335.7 609.3L329 618.7L320.5 623.3L315.3 624.7L289.2 623L278.8 621L267.7 613.2L265.5 608.6L260.4 605.9L252.2 604.9L245.9 600.4L241.3 592.3L221.3 574.6L216.8 566.1L208.6 558.4L193.2 550L184.3 536.1L184.5 531.9L181.3 527.8L177.8 514.3L165.2 513.7L175.8 502.8L181 499.8L189.1 499.3L191.7 487.7L191 486L188.1 485.4L186.7 477.7L189.7 472.7L188.4 460L193.1 459.5L200.3 455.2L203.9 446.4L201.4 439.1L187.7 434.4L186.9 432.6L195.5 425.3L198.2 424.9L211.1 432.1L213.6 430.6L229.7 429.2L227.3 416.3L227.9 412.7L230.4 409.9L231.2 403.6L235.1 399.4L243.7 399.6L246.3 400.9L267.4 419L275.8 423L301.2 423.7L339.5 421.3L343.1 414.7L341.1 410.7L341.3 406.1L344 400L352.1 394.9L375.4 392.7L388.8 388.9L390.8 383.8L395.2 378.7L399.3 377.7L417.4 386.9L420.8 385.3L446.2 370.4L456.5 347.3L466.7 345L481.5 345.4L494.8 349.4L503.4 348.9L515.7 344.7L520.2 344.8L527.7 350.4L538.1 365.3L541.2 366.2L565.3 359.5Z", // HUN
      "M1099.9 614.2L1074.8 626.8L1065.8 624.5L1062.1 627.8L1060.3 631.7L1060.3 640L1064.9 645.9L1068.6 665.7L1067.2 674L1058.1 662.9L1047.2 658L1035.2 659.7L1022.3 667.9L1013.4 671L1006 669L1005.2 673.3L1006.6 674.8L1004.6 676.6L984.1 670.8L975.2 665.3L968.3 655L974.7 650.1L987.2 648.2L988.2 642.8L986.7 633.4L991.4 626.4L998.4 620.6L1002.5 614.8L1003.1 606.3L1010.5 602.1L1017 595L1020.8 582.4L1016.7 571.2L1015.8 563.8L1015.6 557.6L1017.7 554.2L1030.1 547.3L1032.8 547.6L1034 562.1L1037.3 560.7L1040.6 553.3L1046.5 556.3L1050.8 554.6L1057.2 559.2L1061.2 560.1L1067.3 555.1L1070.3 556.2L1076 564.9L1091.7 562.2L1095.4 557.7L1081.7 546.1L1082.9 527.6L1078.6 517.1L1068.1 511.7L1058.3 503.6L1057.8 495.2L1054.6 490.9L1054.3 487.2L1056.3 481.4L1056.2 472.9L1045.8 467.2L1042.6 462.4L1031 454.4L1029.4 451L1028.6 447L1034.4 426.8L1033.3 411.8L1028.7 403.5L1026.6 402.5L1018.7 406.7L1015.3 404.9L1011.5 400.4L1005.4 388L989.3 385L984.9 390.9L982.2 385.3L979.8 383.8L976.7 385.6L975.8 383.9L977.2 378.7L973.5 376.1L964.7 376.2L960 374.3L959.5 370.4L956.7 367.9L951.7 366.6L942.2 358.4L924.3 352.2L914.7 358.4L910.2 356.7L903.1 362.9L881.3 362.8L877.8 361.3L864.1 370.6L862.7 374L841.9 379.6L840 388.7L832.4 400.7L786.1 408.9L766.6 417.7L760.3 425.4L748.3 428.2L727.5 406.9L721.2 405.3L700.9 409.4L693.1 405.5L689.2 406.4L667.2 400.8L649.9 401L636.3 391.5L632.1 391.3L626.5 399.3L614.7 405.3L612.7 400.3L613.4 397L607.6 389L601.4 389.6L595.2 386.6L591.1 379.5L579.8 374.4L573.4 359.3L565.3 359.5L566.1 343.1L576.2 331.4L582.4 312.7L591.3 296.9L592.3 292.7L595 292.3L610.3 297.9L613.1 293.7L612.7 291.9L603.4 282.9L605.1 270.5L599.6 246.1L603.4 239.4L625.3 210.1L670 162.3L687.3 159L695.1 147L695.4 138.3L692.2 127.7L687.7 121.4L688.9 119.1L693.2 118L696.1 115.5L695.5 112.7L688.2 106L680.1 87.4L666.9 69L666.4 64.8L667.9 60.5L663 48.2L663.2 39L665.7 37.1L675.3 36.3L680.1 37.6L685.9 41.5L687.7 40.9L697.5 33.5L707.7 22.5L713.1 13.2L773.1 6.2L816.7 8.6L847.8 15.6L851.7 18.7L872.9 22.9L897.3 24.8L907.5 40.3L927.8 39.8L933.6 42.8L932.8 51L934.3 52.2L937 51.7L944.8 40.8L954.9 44L959.5 43.5L966.4 39.2L982.3 43.6L989.4 43.8L993.9 45.7L997.1 54.3L1002.6 56.7L1006.7 49L1010.5 46L1019 42.8L1024.5 37.5L1027.2 37.2L1032 41.9L1040.2 58.7L1043.4 61.7L1057.1 56.5L1080.7 54.2L1090.9 51.8L1097.3 52.2L1099.9 54Z", // UKR
      "M968.3 655L975.2 665.3L984.1 670.8L1004.6 676.6L1006.6 674.8L1005.2 673.3L1006 669L1013.4 671L1022.3 667.9L1035.2 659.7L1047.2 658L1058.1 662.9L1067.2 674L1062.5 702L1057.4 715.7L1023.6 724.2L1025.8 720.1L1023.6 707.4L1026.8 702.5L1019.2 700.7L1015.8 703.4L1013.2 708.1L1015.5 719L1010.4 728.4L1010.3 736.3L1007.6 743.5L1013 742.5L1010.6 749.4L1000.5 762.6L996.9 770.4L997.8 801.6L995.8 810L952.1 810L946.5 801.3L936.9 804.4L932.4 800.2L925.1 798L916.1 797.9L893.7 783.3L877.8 785.4L854.1 791.6L835.9 799.3L821.3 810L613.4 810L614.1 805.2L624.5 795.3L624.8 792.2L602.2 775.2L601.9 771.4L591.8 762.2L589.4 756.5L589.9 751L593.3 746L597.7 743.8L603 744.4L605.3 743L604.4 739.4L589.6 729.4L579.8 732.4L569.9 743.9L562.8 745.8L558.4 738L550.6 733.4L539.4 731.9L532.5 729L529.9 724.5L525 721L514.2 717.3L514.1 713.8L524.8 711.9L525.6 709.9L525.7 708.1L515.4 702.7L513.7 699.1L518.2 696.7L519.1 692.5L522.9 687.8L522.8 685.2L518.9 680.7L505.3 675.9L500.1 670.8L497 670.6L491.9 667.8L476.7 653.2L475.4 651.6L476.2 646.4L474.8 640.3L475.4 625L474.4 624.2L471.1 626.5L462.6 613.1L447.8 602.5L440.1 589.1L442.7 586.7L457.7 583.3L464.7 586.7L471 582.7L474.5 575.4L479.5 574L493 575.8L498.4 571.8L500.4 569.6L503 560.8L507.9 558.8L507.1 551.4L511.6 539.2L523.3 529.6L521.9 524.7L523.1 521L533.6 503.6L534.2 495.6L542.4 486.2L547.9 469.5L556.3 460.4L556.6 449.5L564 442.8L575.9 427.2L589.2 422.7L593.9 424L596.9 423.4L601.4 420.1L614.7 405.3L626.5 399.3L632.1 391.3L636.3 391.5L649.9 401L667.2 400.8L689.2 406.4L693.1 405.5L700.9 409.4L721.2 405.3L727.5 406.9L748.3 428.2L760.3 425.4L766.6 417.7L786.1 408.9L832.4 400.7L840 388.7L841.9 379.6L862.7 374L868.9 373.7L873.8 374.4L881.3 378.9L886.6 384.5L898 404.1L910.2 436L918.7 446.3L928.6 465.9L938.8 477.2L944.5 488.5L958.9 502.2L964.1 520.8L970 535.9L968.9 549.2L970.4 554.9L962.1 586.1L960.8 602.7L964.8 635.3L959.1 640.1L968.3 655Z", // ROU
      "M1099.9 -100L1099.9 54L1097.3 52.2L1090.9 51.8L1080.7 54.2L1057.1 56.5L1043.4 61.7L1040.2 58.7L1032 41.9L1027.2 37.2L1024.5 37.5L1019 42.8L1010.5 46L1006.7 49L1002.6 56.7L997.1 54.3L993.9 45.7L989.4 43.8L982.3 43.6L966.4 39.2L959.5 43.5L954.9 44L944.8 40.8L937 51.7L934.3 52.2L932.8 51L933.6 42.8L927.8 39.8L907.5 40.3L897.3 24.8L872.9 22.9L851.7 18.7L847.8 15.6L816.7 8.6L773.1 6.2L713.1 13.2L707.7 22.5L697.5 33.5L687.7 40.9L685.9 41.5L680.1 37.6L669.7 35.9L663.2 39L663 48.2L658.6 38.1L659 29L664.3 19.1L663.1 12L666 2.7L666.1 -4L662.5 -10.3L653.2 -17L635.9 -25.7L634.5 -28.7L636.4 -33.8L650.1 -51.6L654.6 -55.2L678.8 -66.4L682.6 -70.4L683.6 -81.9L682 -100Z", // BLR
      "M862.7 374L864.1 370.6L877.8 361.3L881.3 362.8L903.1 362.9L910.2 356.7L914.7 358.4L924.3 352.2L942.2 358.4L951.7 366.6L956.7 367.9L959.5 370.4L960 374.3L964.7 376.2L973.5 376.1L977.2 378.7L975.8 383.9L976.7 385.6L979.8 383.8L982.2 385.3L984.9 390.9L989.3 385L1005.4 388L1011.5 400.4L1015.3 404.9L1018.7 406.7L1026.6 402.5L1028.7 403.5L1033.3 411.8L1034.4 426.8L1028.6 447L1029.4 451L1031 454.4L1042.6 462.4L1045.8 467.2L1056.2 472.9L1056.3 481.4L1054.3 487.2L1054.6 490.9L1057.8 495.2L1058.3 503.6L1068.1 511.7L1078.6 517.1L1082.9 527.6L1081.7 546.1L1095.4 557.7L1091.7 562.2L1076 564.9L1070.3 556.2L1067.3 555.1L1061.2 560.1L1057.2 559.2L1050.8 554.6L1046.5 556.3L1040.6 553.3L1037.3 560.7L1034 562.1L1032.8 547.6L1030.1 547.3L1017.7 554.2L1015.6 557.6L1015.8 563.8L1016.7 571.2L1020.8 582.4L1017 595L1010.5 602.1L1003.1 606.3L1002.5 614.8L998.4 620.6L991.4 626.4L986.7 633.4L988.2 642.8L987.2 648.2L985.4 649.3L974.7 650.1L968.3 655L959.1 640.1L964.8 635.3L960.8 602.7L962.1 586.1L970.4 554.9L968.9 549.2L970 535.9L964.1 520.8L958.9 502.2L944.5 488.5L938.8 477.2L928.6 465.9L918.7 446.3L910.2 436L898 404.1L886.6 384.5L881.3 378.9L873.8 374.4L862.7 374Z", // MDA
      "M514.2 717.3L525 721L529.9 724.5L532.5 729L539.4 731.9L550.6 733.4L558.4 738L562.8 745.8L569.9 743.9L579.8 732.4L589.6 729.4L604.4 739.4L605.3 743L603 744.4L597.7 743.8L593.3 746L589.9 751L589.4 756.5L591.8 762.2L601.9 771.4L603.3 776.2L598.1 780.6L596.2 792.5L584.5 799.3L581.6 810L378 810L374.1 803.5L375.6 801.7L378 800.7L387.6 802.2L394.2 801.3L396.5 798.9L396.5 795.7L394.1 792.7L380.3 777.4L373.2 771.9L367.9 769.7L365.7 764L367.8 747.3L377.2 730.3L381.5 714.1L380.9 711.9L373.5 708.6L358.3 713.1L357.5 709.6L358.4 708.1L361.8 708.9L363.5 707.3L364.4 702.6L362 686.3L366.4 684.8L366.9 680.4L371.5 683.2L377.9 683.3L383.5 682.7L384.3 678.8L379.7 673.2L364 666.3L358.1 660L358.3 653.4L362.1 648.5L354.7 644.2L352.4 639.9L354.3 634.4L347.2 616.4L350.8 613.4L351.5 606.8L358.9 604L363.6 598.4L367.5 601.3L371.6 601.6L376.2 599.7L385.7 593.6L393 584.5L398.5 583.1L413.8 585.4L419.7 583.9L434.8 585.8L438 587.4L444 594.9L447.8 602.5L462.6 613.1L471.1 626.5L474.4 624.2L475.4 625L474.8 640.3L476.2 646.4L475.4 651.6L476.7 653.2L491.9 667.8L497 670.6L500.1 670.8L505.3 675.9L518.9 680.7L522.8 685.2L522.9 687.8L519.1 692.5L518.2 696.7L513.7 699.1L515.4 702.7L525.7 708.1L525.6 709.9L524.8 711.9L514.1 713.8L514.2 717.3Z", // SRB
      "M-1.5 648.3L1 652.3L18.5 657.2L22.2 655L24.5 649.7L26 649.1L32.2 652.2L51 651.9L54.8 649.4L61.9 635.5L64.2 634.3L65.7 634.9L69.5 642.9L79.1 652.2L82.6 653.3L89.8 650L100.1 654.9L108.8 655.9L115.3 653.3L111.6 642L112 638.7L116.4 635.4L116.2 634L110.9 628.2L111.1 626.7L122.9 620.2L134.2 616.6L136 613.8L137.5 601.6L136.9 595.2L132.3 589.1L133.1 582.8L134.9 579.9L159.1 569.5L163.4 562.9L166.1 561.8L174.1 562.7L175.8 561.1L174.7 551.6L180.3 546.5L193.2 550L208.6 558.4L216.8 566.1L221.3 574.6L227.5 581.3L235.2 586L241.3 592.3L245.9 600.4L252.2 604.9L260.4 605.9L265.5 608.6L267.7 613.2L278.8 621L289.2 623L315.3 624.7L326.9 620.4L335.7 609.3L339.4 610.1L351.5 606.8L350.8 613.4L347.2 616.4L354.3 634.4L352.4 639.9L354.7 644.2L362.1 648.5L358.3 653.4L358.1 660L364 666.3L379.7 673.2L384.3 678.8L384.4 681.1L383.5 682.7L371.5 683.2L366.9 680.4L366.4 684.8L362 686.3L364.4 702.6L363.5 707.3L361.8 708.9L358.4 708.1L358.3 713.1L353.9 713.5L347 711.7L343.8 708.5L343.2 702.3L341 697.3L335.5 692.3L323.9 691.4L310.4 686.6L300.6 688.1L291.3 685.8L283.2 692.3L279.1 692.2L271 684.2L268.6 683.7L261.5 687.7L258.6 688L246.8 683.6L242.4 682.9L239.2 684.4L233.6 682.8L219.9 672.3L211.4 680.3L194.2 678.3L178.5 699.1L174.3 697.3L169.5 692.8L160.9 681L151.6 678.4L147.3 679.7L145 682.1L141.6 723.4L151.1 731.8L162.3 746.2L165.9 747.9L173.2 778.5L184 794L199 810L126.8 810L105.1 782.8L100.9 774.3L111.6 771.1L124 772.8L110.6 761.7L91.5 739.7L85.8 729.3L85.2 718.2L86.6 702.9L83.1 691.9L68.4 677.7L63 670.2L52.1 665.8L47.2 666.2L44.3 671.7L42.2 684L24.2 716.4L17.3 716.3L1.9 689.2L-5.5 651.8L-1.5 648.3ZM108.1 793.8L109.1 797.3L100.8 790.7L97.1 784.2L108.1 793.8ZM80.2 702.3L72 704.4L68.1 700.6L67.1 697.5L60.4 696.5L56.3 692.1L55.5 690.1L61.3 685.3L64.3 677.5L80.2 702.3ZM81.6 724.1L83.3 728.5L77 724.5L71.4 723L70.3 720L72.3 715.2L76.5 715.5L81.6 724.1ZM105.3 766.4L103.5 769.1L87 751.4L85.1 745.5L75.7 730.3L83.2 738.2L86 738.9L108.7 765L105.3 766.4ZM105.3 807.8L106.1 810L101.8 809.3L85.6 787.4L83.8 783.2L89.6 788.3L105.3 807.8ZM117.4 802.6L121.7 810L117.6 808.5L110.7 798.9L117.4 802.6ZM58.8 734L58.3 737.9L54.3 733L47.2 710L46.6 706L49.2 702L49 698L45.4 685.5L48.5 683.5L50.2 683.3L52.6 696.9L57.5 703L56.5 713.1L58.8 734Z", // HRV
      "M193.2 550L180.3 546.5L174.7 551.6L175.8 561.1L174.1 562.7L166.1 561.8L163.4 562.9L159.1 569.5L154.6 572.2L134.9 579.9L132 586L132.3 589.1L136.9 595.2L137.5 601.6L136 613.8L134.2 616.6L122.9 620.2L111.1 626.7L110.9 628.2L116.2 634L116.4 635.4L112 638.7L111.6 642L115.3 653.3L108.8 655.9L100.1 654.9L89.8 650L82.6 653.3L79.1 652.2L69.5 642.9L65.7 634.9L64.2 634.3L61.9 635.5L54.8 649.4L51 651.9L32.2 652.2L26 649.1L24.5 649.7L22.2 655L18.5 657.2L1 652.3L-1.5 648.3L7.9 641.2L16.2 640.7L18.2 638.5L15.3 632L8.1 623.9L-1.1 618.8L-2 616.6L0.9 603.8L0 602L-6 602.6L-7.4 601.3L-7.5 596L1.1 586.7L2.2 582.3L-7.2 578.3L-10 577.6L-11.9 578.8L-14.7 573.8L-13.3 568.2L-2.4 558.5L5.3 553.7L6.6 548L59.9 558.3L62.9 560L66.1 556.4L76.6 550.1L82.2 542L85.7 539.4L107.1 535.7L121.9 537L128.9 534.5L134.7 530.2L143.6 528.9L156.2 532.2L157.7 529.4L157.5 519.9L165.2 513.7L177.8 514.3L181.3 527.8L184.5 531.9L184.3 536.1L193.2 550Z", // SVN
      "M-66.3 810L-66.3 534.6L-28.6 542.7L-7.3 544.4L6.6 548L5.3 553.7L-2.4 558.5L-13.3 568.2L-14.7 573.8L-11.9 578.8L-10 577.6L-7.2 578.3L2.2 582.3L1.1 586.7L-7.5 596L-7.4 601.3L-6 602.6L0 602L0.9 603.8L-2 616.6L-1.1 618.8L8.1 623.9L15.3 632L18.2 638.5L16.2 640.7L7.9 641.2L12.1 637.3L1.9 622.9L-2.8 622.9L-8.9 629L-26.1 622.9L-37.8 636.2L-46.2 638.9L-55.6 645.6L-66.3 650.6L-66.3 794.3L-60.2 800.5L-43.6 810Z", // ITA
      "M380.9 711.9L380 721.9L377.2 730.3L367.8 747.3L365.7 764L367.9 769.7L373.2 771.9L380.3 777.4L394.1 792.7L396.5 795.7L396.5 798.9L394.2 801.3L387.6 802.2L378 800.7L375.6 801.7L374.1 803.5L378 810L199 810L184 794L173.2 778.5L165.9 747.9L162.3 746.2L151.1 731.8L141.6 723.4L145 682.1L147.3 679.7L151.6 678.4L160.9 681L169.5 692.8L174.3 697.3L178.5 699.1L194.2 678.3L211.4 680.3L219.9 672.3L233.6 682.8L239.2 684.4L242.4 682.9L246.8 683.6L258.6 688L261.5 687.7L268.6 683.7L271 684.2L279.1 692.2L283.2 692.3L291.3 685.8L300.6 688.1L310.4 686.6L323.9 691.4L335.5 692.3L341 697.3L343.2 702.3L343.8 708.5L347 711.7L353.9 713.5L360.6 712.9L373.5 708.6L380.9 711.9Z", // BIH
      "M581.6 810L584.5 799.3L596.2 792.5L598.1 780.6L603.3 776.2L624.8 792.2L624.5 795.3L614.1 805.2L613.4 810L821.3 810L835.9 799.3L854.1 791.6L877.8 785.4L893.7 783.3L916.1 797.9L925.1 798L932.4 800.2L936.9 804.4L946.5 801.3L952.1 810Z", // BGR
    ],
    lakes: ["M264.1 523.4L256.8 527.6L243.7 527.9L243.1 525.8L243.2 524L257 520L269.4 514.8L279.9 508.9L296.7 494.5L300.2 496.1L302.4 498.9L301 503.7L269.8 520.9L264.1 523.4Z"],
    rivers: ["M239 393.9L257.1 411.2L267.4 419L275.8 423L301.2 423.7L341.5 421.2L344.2 419.1L357.8 418.1L362.5 419.3L364.7 422.1L366 429.1L361.8 451.9L359.8 458.7L355.1 463.5L351.7 474L350.1 484.9L353.1 491.7L354.2 519.6L356.7 526L355.6 531.5L350.8 536.2L349.4 541.4L351.5 547.2L352.4 557.7L352.3 572.9L348.5 584.9L341.1 593.7L339.7 598.6L341.9 606.5L350.8 623.3L354.3 634.4L352.4 639.9L354.7 644.2L361.5 647.3L362.1 648.5L360 649.8L358.3 653.4L358.1 660L364 666.3L375.9 672.2L389.3 675.7L404.1 676.7L412.7 675.9L415 673.1L417.9 674.1L421.4 678.7L427 681.4L434.9 682.1L440.9 685L444.9 690.1L446.5 696.2L445.6 703.1L447.5 708.9L452 713.6L457.2 715.7L463.2 715.3L466.2 717.2L466.1 721.4L468.2 725.9L472.5 730.7L484.6 729.2L514.2 717.3L525 721L529.9 724.5L532.5 729L539.4 731.9L550.6 733.4L558.4 738L562.8 745.8L569.9 743.9L579.8 732.4L589.6 729.4L599.1 734.9L604.4 739.4L605.3 743L603 744.4L597.7 743.8L593.3 746L589.9 751L589.4 756.5L591.8 762.2L595.2 766.2L599.5 768.4L601.9 771.4L602.2 775.2L608 780.5L619.2 787.3L624.8 792.2L624.5 795.3L621.9 798.3L617 801.3L614.1 805.2L613.3 810.1", "M817.2 812.9L835.9 799.3L854.1 791.6L877.8 785.4L893.7 783.3L905.6 786.2L915.2 786.2L927.3 782.1L944.9 773.7L955.6 765.7L959.5 758.1L959.7 752.4L956.3 748.7L955 744.2L955.8 738.9L953.7 733.6L948 728.1L942.9 720.4L943 717L945.1 713.5L947.2 703.2L951.8 673.1L954.9 664.2L959.4 658.6L968.3 655L975.2 665.3L984.1 670.8L1004.6 676.6", "M239 393.9L236.3 388.3L232.6 385.4L227.2 383.3L217.2 382.8L202.7 383.9L191.3 378.7L182.9 367.3L172.9 362L161.3 363.1L149.8 362.1L130.7 357.6L126.1 358.3L121.3 362.9L116.6 371.4L110.3 377.1L102.5 380.2L95.1 380.2L88.3 377.3L81.4 377.3L74.6 380.3L65.2 378.1L53 370.8L42.6 367.2L34 367.1L28.9 364.8L27.3 360.1L18 353.8L-7.5 341.8L-18.8 339.8L-26.5 336.4L-34.4 330.9L-39.4 325.2L-41.6 319.4L-45.8 316.4L-51.9 316.4L-59.4 314L-72.5 306.9", "M435.9 573.9L428.5 586.2L429.3 592.4L428.1 597.1L432.3 607.8L432.1 611L430.6 612.7L431 616.6L433.4 622.2L433.1 625.8L429.7 631.1L428.7 636.8L431 643.7L436.5 651.7L438.8 656.9L437.9 659.3L443.3 674.4L444.5 680.8L442.8 687.4", "M513.3 397.4L502.4 399.4L497.2 405.6L494.1 416.5L481.8 431L460.2 449L450.6 461.8L452.8 469.4L452.3 473L449 472.8L444.4 475.8L438.2 482.2L435.7 488.1L436.6 493.4L438.5 496.2L434.3 502L432.3 508.8L428.5 512.6L429.4 518.9L435.1 527.6L436.8 534.7L434.5 540.2L434.9 550L437.8 564L438.5 571.7L435.9 573.9", "M706.1 367.8L711.5 370.6L711.2 376.6L704.7 391.7L700.4 404.5L689.2 406.4L669.8 401.7L654.5 395.1L643.2 386.4L632.5 384.5L622.6 389.4L615.3 390.9L610.6 388.9L603.1 389.3L592.7 392.2L584.4 390.5L578.1 384.1L574.9 375.6L574.7 365L573.4 359.3L571.1 358.5L547.9 377.8L540 381.4L532.5 383L525.4 382.5L521.2 385.4L519.7 391.8L517.4 395.5L512.8 397.4"]
  };
  var MAP_BRANCHES = {
    rahov: ["hollender"],
    satmar: ["weiss"],
    nyirbator: ["eimer"],
    buczacz: ["hollender"],
    premishlan: ["hollender"],
    zlotchov: ["hollender"],
    "bnei-brak": ["zafir", "eimer"],
    williamsburg: ["hollender", "weiss", "zafir", "eimer"],
    "kiryas-yoel": ["hollender", "weiss", "zafir"],
    monsey: ["hollender"]
  };
  var MAP_REGION = {
    rahov: "europe", satmar: "europe", nyirbator: "europe", buczacz: "europe", premishlan: "europe", zlotchov: "europe",
    "bnei-brak": "israel", williamsburg: "america", "kiryas-yoel": "america", monsey: "america"
  };
  var MAP_JOURNEY = {
    hollender: ["rahov", "williamsburg", "kiryas-yoel", "monsey"],
    weiss: ["satmar", "williamsburg", "kiryas-yoel"],
    zafir: ["bnei-brak", "williamsburg", "kiryas-yoel"],
    eimer: ["nyirbator", "bnei-brak", "williamsburg"]
  };
  var MAP_SHORT = {
    rahov: { yi: "ראחאוו", en: "Rahov" },
    satmar: { yi: "סאטמאר", en: "Satmar" },
    nyirbator: { yi: "נירבאטאר", en: "Nyírbátor" },
    buczacz: { yi: "★ בוטשאטש", en: "★ Buczacz" },
    premishlan: { yi: "★ פרעמישלאן", en: "★ Premishlan" },
    zlotchov: { yi: "★ זלאטשאוו", en: "★ Zlotchov" },
    "bnei-brak": { yi: "בני ברק", en: "Bnei Brak" },
    williamsburg: { yi: "וויליאמסבורג", en: "Williamsburg" },
    "kiryas-yoel": { yi: "קרית יואל", en: "Kiryas Yoel" },
    monsey: { yi: "מאנסי", en: "Monsey" }
  };
  var MAP_LINE = {
    rahov: { yi: "האללענדער היים שטעטל אין מאראמאראש", en: "Hollender hometown in Maramures" },
    satmar: { yi: "געבוירן-שטאט פון ר' מרדכי הערש ווייס ז\"ל אין רומעניע", en: "Hometown of R' Mordechai Hersh Weiss z\"l in Romania" },
    nyirbator: { yi: "געבוירן-שטאט פון אסתר יענטא (שטיינבערגער) איימער ע\"ה", en: "Birthplace of Esther Yenta (Steinberger) Eimer a\"h" },
    buczacz: { yi: "דער בוטשאטשער רב זי\"ע אויף דער לאקס קייט", en: "Home of the Buczacz Rav zt\"l on the Laks chain" },
    premishlan: { yi: "חסידישער יחוס אויף דער לאקס קייט", en: "Chasidic lineage on the Laks chain" },
    zlotchov: { yi: "דער זלאטשאווער מגיד, אויף דער לאקס קייט", en: "The Zlotchover Maggid, on the Laks chain" },
    "bnei-brak": { yi: "זאפיר און איימער האבן דא איבערגעבויט נאך דער מלחמה", en: "Zafir and Eimer rebuilt here after the war" },
    williamsburg: { yi: "היים פון די עלטערן, זיידעס, און 119 Rutledge St.", en: "Home of the parents, grandparents, and 119 Rutledge St." },
    "kiryas-yoel": { yi: "בית החיים פון די האללענדער, ווייס און זאפיר צווייגן", en: "Resting place of the Hollender, Weiss & Zafir branches" },
    monsey: { yi: "היים פון יושע האללענדער און זיין משפחה", en: "Home of Shia Hollender and his family" }
  };
  var MAP_PEOPLE = {
    rahov: ["h_yz0", "yisrael-moshe-hollender", "getzil-hollender"],
    satmar: ["mordechai-hersh-weiss", "h4b"],
    nyirbator: ["esther-yenta-eimer", "z5b"],
    buczacz: ["buczacz-rav"],
    premishlan: ["h8d"],
    zlotchov: ["h8c"],
    "bnei-brak": ["chaim-zafir", "shia-eimer", "esther-yenta-eimer"],
    williamsburg: ["matisyahu-hollender", "chana-faiga-hollender", "yaakov-zalman-hollender", "frimet-hollender", "mordechai-hersh-weiss", "dovid-dov-zafir", "rivkah-zafir"],
    "kiryas-yoel": ["getzil-hollender", "sarah-hollender", "mordechai-hersh-weiss", "breindel-leah-weiss", "chaim-zafir", "chaya-sarah-zafir"],
    monsey: ["sib-shia"]
  };
  var MAP_CHIP = {
    "h_yz0": { yi: "ר' יעקב זלמן (ראחאוו)", en: "R' Yaakov Zalman (Rahov)" },
    "yisrael-moshe-hollender": { yi: "ר' ישראל משה", en: "R' Yisrael Moshe" },
    "getzil-hollender": { yi: "ר' געציל", en: "R' Getzil" },
    "sarah-hollender": { yi: "שרה האללענדער", en: "Sarah Hollender" },
    "mordechai-hersh-weiss": { yi: "ר' מרדכי הערש ווייס", en: "R' Mordechai Hersh Weiss" },
    "h4b": { yi: "ר' יוסף חיים ווייס", en: "R' Yosef Chaim Weiss" },
    "buczacz-rav": { yi: "★ בוטשאטשער רב", en: "★ Buczacz Rav" },
    "h8d": { yi: "★ פרעמישלאנער", en: "★ Premishlaner" },
    "h8c": { yi: "★ זלאטשאווער מגיד", en: "★ Zlotchover Maggid" },
    "chaim-zafir": { yi: "ר' חיים זאפיר", en: "R' Chaim Zafir" },
    "chaya-sarah-zafir": { yi: "באבא חיה שרה זאפיר (גראס)", en: "Baba Chaya Sarah Zafir (Gross)" },
    "breindel-leah-weiss": { yi: "בריינדל לאה ווייס (גוטמאן)", en: "Breindel Leah Weiss (Guttman)" },
    "shia-eimer": { yi: "ר' יהושע איימער", en: "R' Shia Eimer" },
    "esther-yenta-eimer": { yi: "אסתר יענטא איימער (שטיינבערגער)", en: "Esther Yenta Eimer (Steinberger)" },
    "z5b": { yi: "ר' אברהם צבי און רבקה שטיינבערגער הי\"ד", en: "R' Avraham Tzvi & Rivkah Steinberger הי\"ד" },
    "matisyahu-hollender": { yi: "ר' מתתיהו דוב", en: "R' Matisyahu Dov" },
    "chana-faiga-hollender": { yi: "חנה פייגא", en: "Chana Faiga" },
    "yaakov-zalman-hollender": { yi: "ר' יעקב זלמן", en: "R' Yaakov Zalman" },
    "frimet-hollender": { yi: "פרומעט", en: "Frimet" },
    "dovid-dov-zafir": { yi: "ר' דוד דוב", en: "R' Dovid Dov" },
    "rivkah-zafir": { yi: "חיה רבקה", en: "Chaya Rivkah" },
    "sib-shia": { yi: "יושע", en: "Shia" }
  };
  function mapBranch() { return state.mapBranch || "all"; }
  function townBranches(id) { return MAP_BRANCHES[id] || []; }
  function townVisible(id) { var b = mapBranch(); return b === "all" || townBranches(id).indexOf(b) >= 0; }
  function branchShort(b) {
    var m = { hollender: { yi: "האללענדער", en: "Hollender" }, weiss: { yi: "ווייס", en: "Weiss" }, zafir: { yi: "זאפיר", en: "Zafir" }, eimer: { yi: "איימער", en: "Eimer" } };
    return t(m[b]);
  }
  function mapChips(id) {
    return '<div class="pc-chips">' + (MAP_PEOPLE[id] || []).map(function (pid) {
      return '<button type="button" class="plink pchip" data-open="' + esc(pid) + '">' + esc(t(MAP_CHIP[pid]).replace(/^★\s*/, "★ ")) + "</button>";
    }).join("") + "</div>";
  }
  function placeCard(tw) {
    var dots = townBranches(tw.id).map(function (b) { return '<i class="bdot" style="background:' + COLORS[b] + '" title="' + esc(branchShort(b)) + '"></i>'; }).join("");
    return '<article class="placecard' + (state.town === tw.id ? " active" : "") + '" data-place="' + tw.id + '" tabindex="0" role="button" aria-label="' + esc(t(MAP_SHORT[tw.id])) + '">' +
      '<div class="pc-head"><h3>' + esc(t(MAP_SHORT[tw.id])) + '</h3><span class="pc-dots" aria-hidden="true">' + dots + "</span></div>" +
      '<div class="pc-line">' + esc(t(MAP_LINE[tw.id])) + "</div>" + mapChips(tw.id) + "</article>";
  }
  function renderMap() {
    var mb = mapBranch();
    var pills = ["all", "hollender", "weiss", "zafir", "eimer"].map(function (b) {
      var lbl = b === "all" ? (yi() ? "אלע" : "All") : branchShort(b);
      return '<button type="button" class="pill mpill" data-mapbranch="' + b + '" aria-pressed="' + (mb === b) + '" style="--b:' + COLORS[b === "all" ? "shared" : b] + '">' + (b !== "all" ? '<span class="pdot" aria-hidden="true"></span>' : "") + esc(lbl) + "</button>";
    }).join("");
    var towns = D.TOWNS.filter(function (tw) { return townVisible(tw.id); });
    var body = "";
    if (mb === "all") {
      var groups = [
        { k: "europe", yi: "אלטע היים, אייראפע", en: "Old Country, Europe" },
        { k: "israel", yi: "ארץ ישראל", en: "Israel" },
        { k: "america", yi: "ניו יארק", en: "New York" }
      ];
      body = groups.map(function (g) {
        var list = towns.filter(function (tw) { return MAP_REGION[tw.id] === g.k; });
        if (!list.length) return "";
        return '<section class="placegroup"><h2 class="pg-title">' + esc(yi() ? g.yi : g.en) + '</h2><div class="placegrid">' + list.map(placeCard).join("") + "</div></section>";
      }).join("");
    } else {
      var order = MAP_JOURNEY[mb].slice();
      towns.forEach(function (tw) { if (order.indexOf(tw.id) < 0) order.push(tw.id); });
      var cards = order.map(function (id) { return D.TOWNS.find(function (x) { return x.id === id; }); }).filter(function (tw) { return tw && townVisible(tw.id); });
      var journey = MAP_JOURNEY[mb].map(function (id) { return esc(t(MAP_SHORT[id])); }).join(' <span class="jarrow" aria-hidden="true">' + (yi() ? "←" : "→") + "</span> ");
      body = '<div class="journey-line"><span class="pdot" style="background:' + COLORS[mb] + '" aria-hidden="true"></span><b>' + esc(branchShort(mb)) + ':</b> <span>' + journey + "</span></div>" +
        '<div class="placegrid">' + cards.map(placeCard).join("") + "</div>";
    }
    var h = '<div class="mappage"><div class="pills map-pills" role="group" aria-label="' + esc(yi() ? "צווייגן" : "Branches") + '">' + pills + "</div>" +
      rootsEuropeHtml(towns) +
      '<p class="map-hint">' + (yi() ? "דריקט אויף א שטאט אויף דער מאפע צו זען ווער פון דער משפחה איז פון דארט." : "Tap a town on the map to see who in the family comes from there.") + "</p>" +
      body + "</div>";
    document.getElementById("mapPanel").innerHTML = printTitle("map") + h;
    drawRootsMap(towns);
  }
  // Preferred label spots around each pin, as compass angles (0 = right, 90 = down, 180 = left, 270 = up), in order of preference.
  // Israel inset outlines: Natural Earth 50m (public domain), simplified and projected.
  var ROOTS_IL = { w: 213.4, h: 410.0, lon0: 33.55, lat1: 33.45, scale: 100.0, k: 0.853551,
    land: [
      "M-42.7 460L-42.7 230.2L-35.9 228.2L-30.4 236.5L-14.7 231.9L9.9 232L30.1 226.9L53.5 214.6L55.3 212.7L80.2 285.4L83.6 300.4L94.6 325.9L115.6 397.3L110.8 401.8L101.3 417.9L92.9 460L-31.8 460L-35.8 447.2L-40.5 437.7L-42.7 435L-42.7 460Z", // EGY
      "M256.1 460L109.3 460L119.6 409.6L210.4 426L215 424.9L249.8 395.5L256.1 384.6Z", // SAU
      "M191 71.5L200.1 73.6L205.4 78.3L214.2 91.6L227.9 95.5L233.4 99.3L240.9 106.3L256.1 109.8L256.1 384.6L249.8 395.5L215 424.9L210.4 426L119.6 409.6L122.2 396.6L121.5 389.5L129.6 347.2L135.9 330.8L135.1 325.5L136.4 306.6L135.8 302.9L144 277.7L156.5 246.8L161.3 231.8L158 221.9L163.5 188.8L166.4 177.8L171.5 168.4L169.1 146.5L169.4 134.7L172.6 121.2L170.8 105.4L172.7 80.9L175.9 76.8L186.5 72.1L191 71.5Z", // JOR
      "M256.1 -50L256.1 109.8L240.9 106.3L233.4 99.3L227.9 95.5L214.2 91.6L205.4 78.3L200.1 73.6L191 71.5L194.9 63L195.6 57.4L199.6 50.6L197.1 46.1L195.9 36.5L193.5 31.7L194.9 28.6L194.3 25.5L192.8 24.1L190.8 15.9L191.4 11.6L195.5 3.4L201.8 -1.5L202.9 -5L206.4 -8.5L211 -11.2L212.1 -13.5L211.4 -14.8L206.7 -17.3L204.2 -21.8L206.4 -28.2L210.7 -33.4L217 -38.2L226.1 -39L238.9 -37.7L240.3 -38.9L240.1 -40.5L233.2 -44.4L232.8 -47.5L234.1 -50Z", // SYR
      "M234.1 -50L232.8 -47.5L233.2 -44.4L240.1 -40.5L240.3 -38.9L238.9 -37.7L226.1 -39L217 -38.2L210.7 -33.4L206.4 -28.2L204.2 -21.8L206.7 -17.3L211.4 -14.8L212.1 -13.5L211 -11.2L206.4 -8.5L202.9 -5L201.8 -1.5L191 8L177.3 17.5L175.2 20.9L173.2 17.9L169.2 20L165.9 33.1L158.9 37.4L142.8 35.8L133 36.6L141.1 19.1L145.2 5.7L152.4 -5.3L167.4 -43L171.3 -50Z", // LBN
      "M79.2 186.5L83.1 190.8L83.3 192.4L68.3 208.7L68.1 215.7L59.3 224.2L55.3 212.7L71.5 196.6L79.2 186.5ZM170.8 105.4L172.6 121.2L169.4 134.7L169.1 146.5L171.5 168.4L166.4 177.8L162.2 197.1L158.6 196.7L147.4 202.7L132.4 208.4L115.9 209.9L113.6 208.2L112.9 205.3L119.6 184.8L126.7 177.7L136.9 171.6L141.2 170L140.7 167.4L134.6 163.3L128.3 161.2L122.3 163.3L120.4 162.7L119.8 160.9L121.9 158.4L122.9 153.7L120 128.9L124.7 111.2L129.3 99L140.3 91.6L154.7 94.3L156.8 95.7L158.1 99.9L165.1 104.8L170.8 105.4Z", // PSX
      "M195.5 3.4L191.4 11.6L190.8 15.9L192.8 24.1L194.3 25.5L194.9 28.6L193.5 31.7L195.9 36.5L197.1 46.1L199.6 50.6L195.6 57.4L194.9 63L191 71.5L186.5 72.1L175.9 76.8L172.7 80.9L170.8 105.4L165.1 104.8L158.1 99.9L156.8 95.7L154.7 94.3L140.3 91.6L129.3 99L124.7 111.2L120 128.9L122.9 153.7L121.9 158.4L119.8 160.9L120.4 162.7L122.3 163.3L128.3 161.2L134.6 163.3L140.7 167.4L141.2 170L136.9 171.6L126.7 177.7L119.6 184.8L112.9 205.3L113.6 208.2L115.9 209.9L132.4 208.4L147.4 202.7L158.6 196.7L162.2 197.1L158 221.9L161.3 231.8L156.5 246.8L144 277.7L135.8 302.9L136.4 306.6L135.1 325.5L135.9 330.8L129.6 347.2L121.5 389.5L115.6 397.3L94.6 325.9L83.6 300.4L80.2 285.4L59.3 224.2L68.1 215.7L68.3 208.7L83.3 192.4L83.1 190.8L79.2 186.5L96.3 155.4L107 125.4L117.1 83.6L124.3 62.3L130.3 48.3L133 36.6L142.8 35.8L158.9 37.4L165.9 33.1L169.2 20L173.2 17.9L175.2 20.9L177.3 17.5L186.5 11.7L195.5 3.4Z", // ISR
    ],
    lakes: ["M173.7 172.6L170.3 209.1L168.2 212.3L159.9 212.5L158.2 210.2L158.1 195.8L159.7 183.1L163.2 174L168.3 169.4L171.5 168.4L173.7 172.6Z", "M168.4 227.3L166.3 234.5L163 235.4L159.3 234.6L157.2 231.5L155.9 227.2L156.4 223.4L158 221.9L161.8 221.8L165.9 224.5L168.4 227.3Z", "M177.7 66.8L176.3 70.1L173 73L170.8 70L169.3 64.7L169.8 59.4L172 55.8L174.9 55L176.9 57.2L178 61.6L177.7 66.8Z"]
  };
  var ROOTS_IL_BOX = { x: 766, y: 372, w: 246, h: 316 };
  // New York inset outlines: Natural Earth 50m (public domain), simplified and projected.
  var ROOTS_US = { w: 653.9, h: 700.0, lon0: -78.6, lat1: 46.9, scale: 100.0, k: 0.726575,
    land: [
      "M-36.3 -50L590.8 -50L573.6 -24L554.2 -10.7L543.8 -2.5L532.7 10.4L506.8 20.2L497.2 22.6L488.3 21.3L477.5 29.3L464.7 34.1L460.9 41.5L430.1 61.3L418.3 63.8L408.3 69L405.3 78L396.3 83.4L386.3 100L372.3 116.2L355.2 118.9L348.9 124.5L341.7 133.6L331.5 139.8L311.3 136.9L316.2 140.7L334.3 146.7L336.1 155.5L327.1 157.6L308.2 169.4L282.7 189.6L272 189.6L261.8 193L248.5 200.1L232.4 212.8L204 240.3L197.9 248.3L177.9 259.6L175.4 265.8L170.9 268.6L155.2 284.2L146.3 297.6L129.3 327.1L10.3 326.9L-8.7 327.5L-36.3 340.8L-36.3 354.3L-33.4 362.2L-33.9 379.4L-31.2 383.8L-31 388.3L-29.9 390.3L-25.1 393.9L-23.3 396.5L-22.9 399.1L-24.6 403.6L-31.7 409.8L-36.3 412.3ZM675.4 -50L624.3 19.1L620 45.9L611.8 55.8L606.8 64.9L602.7 84.3L602.6 92L604 96.1L603.3 99.4L595.2 109.8L594.3 116.2L591 119.3L581.5 125.6L573.8 134.9L573.5 140.1L574.7 147.2L573.2 149.1L566.8 149.5L564 153.4L564.1 158.9L562 162.9L559.6 163.8L555.1 156.7L552.2 156.3L542.4 163.7L537.5 164L528.4 161L521.8 170L514.6 189.2L282.7 189.6L293.1 185.8L314.7 171.2L330.6 165.9L351.3 150.5L366.3 147.5L369.2 144.1L373.1 126.8L380.1 114.2L388.5 103.6L395.3 89L407.6 79.6L426.2 71.8L443.5 54.7L452.9 49.5L462.1 45.8L465.9 38.8L471.6 34.9L486.7 26.8L503.4 24.6L520.3 17.9L533.2 14.4L541.2 8.1L552.7 4.8L587.1 -13.3L596.7 -21.7L609 -39L619.8 -47.8L620.7 -50ZM365.7 143.1L360.1 145.1L350.5 143.2L340 145.8L337.1 145.9L344.9 138.4L356.9 133.9L368.9 119.9L372.3 119.5L365.7 143.1ZM356.4 131.5L347.6 133.5L344.6 132.6L354.2 122.8L365.3 120.6L356.4 131.5ZM550.3 2.7L543.7 3.5L545.3 0L554.3 -6.1L560.9 -9.6L564.9 -9.5L558.5 -2L550.3 2.7Z", // CAN
      "M282.7 189.6L514.6 189.2L521.8 170L528.4 161L537.5 164L542.4 163.7L552.2 156.3L555.1 156.7L559.6 163.8L562 162.9L564.1 158.9L564 153.4L566.8 149.5L573.2 149.1L574.7 147.2L573.5 140.1L573.8 134.9L581.5 125.6L591 119.3L594.3 116.2L595.2 109.8L603.3 99.4L604 96.1L602.6 92L602.7 84.3L606.8 64.9L611.8 55.8L620 45.9L624.3 19.1L675.4 -50L690.2 -50L690.2 283L687.5 286.2L681.1 291.4L672.5 289.9L665.9 294.4L662.6 299.5L659.7 300.3L657.1 291.7L654.6 301.3L652.2 301.9L650.1 290.6L646.7 294.5L644.5 304.8L642.1 303.9L641.4 300.1L639.7 298.9L639.2 303.3L640 309.5L638.8 312.8L634.1 308L630.3 310.3L626.7 311.2L627.4 304.5L620.3 306.5L611.9 313.4L605.3 322.8L610.1 327.4L598.7 342L587 355.1L578.2 376.6L574.6 379.1L571.6 383L564.6 407.5L568.1 417.9L571.4 423.1L574.2 423.5L577.3 422.6L579.5 422.8L581 425L580.3 427.7L576.8 428.3L570.2 433L564.5 434.7L557.2 446.8L548.8 456.9L552.4 460L565.4 463.5L571.2 467.1L580 486L578 487.8L577.2 491.3L585 496.1L587.5 509.7L593.9 514.3L603.4 517.1L615 513L624.8 507.4L624.4 502.8L618.3 492L616.8 487L612.3 483.7L610.6 486.5L607.7 482.9L607.3 480.9L610.1 479.9L613.2 480.3L616.9 482.2L626.5 493.9L629.1 509.2L629.7 519L628.6 522.3L625.8 521.6L620.5 522.3L595.5 527.3L589.9 531.8L577.1 536.6L576.3 534.2L577.2 529.2L576.4 519L573.9 518.5L554.1 535.1L546.4 536.2L539.9 541.1L538.5 538.4L537.4 525.9L541.4 515.4L539.2 515.6L532.5 521.9L529.6 518L528.2 513.8L526.1 511.4L523.9 510.5L525.8 519.7L521.2 526.7L520 544.6L514.2 552.1L496.3 556.9L484.6 555.9L474.2 557.4L460.3 560.8L452.6 558.8L444.7 562.4L418 563.4L412.4 561.5L405.2 568.4L393.6 572.4L364.5 587.8L345 606.9L340.7 608.4L338.1 612.3L335.2 614.9L341 598.8L343.5 584.5L342.8 572.9L339.6 568.2L336.4 565L340.2 576.4L340.8 590.4L339.5 598.6L332.4 614.4L329.3 618L320.6 625.2L317.8 629.2L315 637.1L316.7 644.4L330.6 647L334.3 644.8L336.2 650L337.3 657.2L336.3 664.9L332.2 682.7L328.4 711.2L328.1 707.1L329.5 690.7L327.2 692.4L325.7 696.2L321.4 717.3L315.6 728.6L310.2 736.4L304.7 735.1L305.9 741.3L304.4 744.5L303.3 750L230.9 750L223.5 741L223.5 729.8L227.3 718.8L230.9 711L235.9 707L250.4 702.9L256.2 691.7L249 700.5L238.3 703.5L232.5 706.8L227.8 711.9L225.1 718.3L218.9 725.9L220.3 734.7L219.9 742.3L224 750L192.8 750L188.7 748.9L192.2 744L195.2 743.2L198.1 738.9L191.1 739.5L191.9 731.5L188.5 733.1L184.3 733.9L182.7 737.3L183 743L181.8 746.7L177.9 750L173 750L172.7 748L170.9 746.1L170.6 750L-36.3 750L-36.3 412.3L-31.7 409.8L-24.6 403.6L-22.9 399.1L-23.3 396.5L-25.1 393.9L-29.9 390.3L-31 388.3L-31.2 383.8L-33.9 379.4L-33.4 362.2L-36.3 354.3L-36.3 340.8L-8.7 327.5L10.3 326.9L129.3 327.1L146.3 297.6L155.2 284.2L170.9 268.6L175.4 265.8L177.9 259.6L197.9 248.3L204 240.3L232.4 212.8L248.5 200.1L261.8 193L272 189.6L282.7 189.6ZM442.5 591.4L437.3 597.9L442 598.5L446 596.6L449.8 592.8L458.7 587.6L466.2 585.3L468.5 584.9L472.1 588.5L479.3 585.6L486.6 583.9L454.9 600.6L448.4 602.5L439.2 607.4L430.4 610.9L424.1 612.2L392.8 624.6L390.3 624.8L387.6 623.6L361.8 630L351.2 630.7L341.5 632.9L348.7 627.8L348.8 625.9L347.1 624.4L343.3 624.8L339.4 630.1L333.1 631.9L331.9 626.1L334 621.7L336.8 617.5L343 610.8L351.9 606.6L356.4 603L359.5 606.2L360.2 601.9L362.6 599.4L365.2 598L371.5 598L379.8 595.6L386.7 597.6L393.4 597L398.8 594.3L404.4 593.4L419.3 592.8L434.1 590.8L440 587.3L452.5 577.4L459.6 574.7L442.5 591.4ZM320.6 637.7L317.1 638.1L320.6 628.5L326.9 624.2L329.2 625.1L329.3 628.5L328.4 631.4L324.2 635.8L320.6 637.7ZM587.8 552.4L567.8 557.3L564.6 554.1L569.6 552.6L575.9 545.1L580.1 544.3L586.7 548.5L587.8 552.4ZM534.7 540.8L531.1 543.5L527 543.1L529.1 539.4L529.9 534L531.8 528L533 526.2L535.3 524.6L534.7 540.8ZM626.5 563.4L620.9 565.1L607.9 561.4L620.3 557.2L621.9 550.3L625.9 560.1L626.5 563.4ZM525.7 541.5L523.6 543.3L522.9 538.5L524.3 532.9L525.7 532.8L526.4 535.8L525.7 541.5ZM324.5 721.9L316 737.1L315.8 734.2L326.5 715.4L324.5 721.9Z", // USA
    ],
    lakes: ["M204.4 241.6L205.2 244.1L204.1 247L201.1 250.3L171.6 271.7L163.3 279.4L166.4 283.7L166.7 285.7L168.5 285.4L174.6 281.7L176.3 282.1L177.2 283.1L177.7 285.5L174.9 289.7L176.2 290.6L181.5 289.7L183.8 290.2L181.7 293.3L179 295.3L178.5 297.3L174.5 302.6L172.7 303.6L171.7 302.9L172 300.5L168.2 303.1L168 305.1L170.1 307.1L171.8 310.1L173.1 314.2L173.7 323L174.7 325.5L174 328.6L174.8 330.4L174.2 332.5L172.1 335L167.9 336.3L161.6 336.5L154.6 339.3L146.8 344.6L141.5 349.5L138.6 353.9L136.4 355.7L135 355L124.6 358.6L120.9 361L119.9 363.2L118.9 363.6L118 362.3L110.5 361.2L96.6 360.5L85.7 361.2L77.8 363.3L70.9 362.1L64.9 357.7L55.3 354.3L30.9 350.5L10.4 351.2L-6.5 353.9L-36.3 362.7L-36.3 308.6L-33.5 306.5L-28.2 304.5L-14 302.4L-5 299.8L1.4 298.8L5.2 299.5L11.2 298.4L19.3 295.6L30.1 293.4L43.6 292.1L52.3 290.6L56 288.9L63.5 289.1L64.8 286.7L66.7 285.5L73.9 286.2L76.4 287.5L76.7 288.6L75 289.2L76 291L79.7 293.7L85.7 294.6L92.7 292.8L97.4 293.6L96.2 294.8L93.7 294.8L93.4 295.3L95.2 297.7L96.8 297.8L102.4 295.2L102.8 296.2L100.3 300L101.1 302.4L105.3 303.4L112.3 301.7L121 297L125 295.7L125.7 293.5L115.3 294.3L113.2 295.7L113.1 294.8L114.5 291.3L121.3 286.2L124.4 283.2L126.2 280L124.2 280.1L118.5 283.4L113.3 285.1L108.8 285.4L107.8 282.1L110.2 275.2L107.9 272.7L96.5 276.1L95.2 277.3L95.2 278.2L96.4 278.9L96.3 279.6L94.7 280.2L92.2 279.6L92.2 278.1L93.4 275.7L92.1 274.7L83.9 276.9L73.7 281.6L73.8 280.6L76.5 277.6L92.6 272.2L95.9 272.4L98 271.1L99.9 271.1L101.5 272.5L105.5 271.9L112 269.5L114.8 270.3L113.8 274.4L115.5 274.7L119.8 271.4L122.6 270.2L123.8 271.2L114.7 276.7L112.2 279.4L111.7 280.9L113.3 282.9L116.9 282.6L131.7 271.8L138.9 268.2L146.1 266.2L153.3 265.6L159.3 263.8L164.2 260.5L184.8 253.3L193.2 248.9L201.2 241L203.1 240.5L204.4 241.6Z", "M379.8 275.2L377.5 284.6L381 311.9L380.2 314.3L377.6 303.4L375.6 289.5L374.4 286.9L374.1 281.7L374.6 270.7L381.2 261.9L379.5 250.7L377.8 246.9L374.6 226.2L377.8 212.5L379.1 196.4L381.7 188.2L383.3 187.1L385.3 198.6L386.2 198.7L388.3 195.8L392.1 187.8L396.2 182.7L399.3 182.2L400.5 185.4L398.8 189.1L395.1 191.5L392.9 194.3L394.3 198.1L392.8 219.3L391.4 231.4L390.4 233.7L387.8 235.8L388.3 239.3L390.3 240.7L390.3 245.5L389.7 246.7L388.8 246.3L387.2 250.3L386 258L383.2 266.6L379.8 275.2Z"],
    rivers: ["M328.8 280L329.6 288.4L328.4 291.8L325.5 292.8L323.2 295.8L321.4 300.6L321.3 304L323.6 306.8L336.3 316.5L342.3 323.9L345.9 332.4L346.5 339.4L344.3 344.9L343.9 351.7L345.4 359.8L350.2 362.6L358.1 360.3L362 366.8L361.7 390L354 418.6L351.2 435.6L350.7 450.6L347.5 463.5L341.4 474.1L338.3 488L338 513.5L335.4 532.6L335.4 544L337.1 556.9L336.4 565", "M282.7 189.6L278.8 190.1L272 189.6L261.8 193L248.5 200.1L232.4 212.8L204 240.3"]
  };
  // Inset boxes in Europe SVG units. On phones the map canvas grows downward and the inset sits in that bottom strip.
  var ROOTS_US_BOX = { x: 22, y: 496, w: 724, h: 190 };
  var ROOTS_US_BOX_NARROW = { x: 22, y: 724, w: 990, h: 362 };
  var ROOTS_VIEW_H_NARROW = 1110;
  function rootsNarrowView() { return window.innerWidth < 700; }
  function rootsViewH() { return rootsNarrowView() ? ROOTS_VIEW_H_NARROW : ROOTS_GEO.h; }
  function rootsUsBox() { return rootsNarrowView() ? ROOTS_US_BOX_NARROW : ROOTS_US_BOX; }
  // Small clean offsets (insetting px) so the four New York area pins don't sit on top of each other.
  var ROOTS_US_NUDGE_NARROW = { "kiryas-yoel": [-16, -50], monsey: [16, -17], williamsburg: [-16, 17], "boro-park": [16, 62] };
  var ROOTS_US_NUDGE = { "kiryas-yoel": [-6, -26], monsey: [6, -9], williamsburg: [-6, 9], "boro-park": [6, 26] };
  var ROOTS_PREF = {
    zlotchov: [300, 270, 330, 0, 240],
    premishlan: [180, 210, 150, 240, 120],
    buczacz: [0, 30, 330, 60, 90],
    rahov: [0, 30, 330, 60, 90],
    };
  var ROOTS_CLABELS = [
    { lon: 15.6, lat: 49.7, en: "Czechia", yi: "טשעכיי" },
    { lon: 15.3, lat: 47.9, en: "Austria", yi: "עסטרייך" },
    { lon: 20.3, lat: 50.9, en: "Poland", yi: "פוילן" },
    { lon: 19.3, lat: 48.75, en: "Slovakia", yi: "סלאוואקיי" },
    { lon: 19.55, lat: 46.75, en: "Hungary", yi: "אונגארן" },
    { lon: 26.9, lat: 50.3, en: "Ukraine", yi: "אוקראינע" },
    { lon: 23.3, lat: 46.3, en: "Romania", yi: "רומעניע" }
  ];
  function rootsXY(lat, lng) {
    var G = ROOTS_GEO;
    return [(lng - G.lon0) * G.k * G.scale, (G.lat1 - lat) * G.scale];
  }
  function townColor(id) {
    var brs = townBranches(id), mb = mapBranch();
    if (brs.length === 1) return COLORS[brs[0]];
    if (mb !== "all" && brs.indexOf(mb) >= 0) return COLORS[mb];
    return COLORS.shared;
  }
  function rootsCompass() {
    var p = rootsXY(51.25, 14.75), x = p[0], y = p[1];
    return '<g class="roots-compass" transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')">' +
      '<circle r="25" class="rc-ring"/><circle r="19" class="rc-ring thin"/>' +
      '<path d="M0 -23L4.5 0L0 23L-4.5 0Z" class="rc-minor" transform="rotate(90)"/>' +
      '<path d="M0 -23L5.5 0L0 23L-5.5 0Z" class="rc-minor"/>' +
      '<path d="M0 -23L0 0L-5.5 0Z" class="rc-north"/><path d="M0 -23L0 0L5.5 0Z" class="rc-north2"/>' +
      '<text y="-30" class="rc-n">' + (yi() ? "צ" : "N") + '</text></g>';
  }
  function rootsIsraelXY(lat, lng) {
    var I = ROOTS_IL, B = ROOTS_IL_BOX;
    var top = 8, bottom = 34;
    var sc = Math.min((B.w - 12) / I.w, (B.h - top - bottom) / I.h);
    var ox = B.x + (B.w - I.w * sc) / 2, oy = B.y + top + ((B.h - top - bottom) - I.h * sc) / 2;
    return [ox + (lng - I.lon0) * I.k * I.scale * sc, oy + (I.lat1 - lat) * I.scale * sc, sc];
  }
  function rootsIsraelInset(showTown) {
    var I = ROOTS_IL, B = ROOTS_IL_BOX;
    var o = rootsIsraelXY(I.lat1, I.lon0), sc = o[2];
    var s = '<g class="roots-il">';
    s += '<defs><clipPath id="rootsIlClip"><rect x="' + (B.x + 3) + '" y="' + (B.y + 3) + '" width="' + (B.w - 6) + '" height="' + (B.h - 6) + '" rx="5"/></clipPath></defs>';
    s += '<g clip-path="url(#rootsIlClip)">';
    s += '<rect class="roots-sea" x="' + B.x + '" y="' + B.y + '" width="' + B.w + '" height="' + B.h + '"/>';
    s += '<g transform="translate(' + o[0].toFixed(2) + ' ' + o[1].toFixed(2) + ') scale(' + sc.toFixed(4) + ')">';
    s += '<g class="roots-land">' + I.land.map(function (d) { return '<path d="' + d + '"/>'; }).join("") + '</g>';
    s += '<g class="roots-lakes">' + I.lakes.map(function (d) { return '<path d="' + d + '"/>'; }).join("") + '</g>';
    s += '</g></g>';
    s += '<rect class="roots-il-frame" x="' + B.x + '" y="' + B.y + '" width="' + B.w + '" height="' + B.h + '" rx="7"/>';
    s += '<rect class="roots-il-frame thin" x="' + (B.x + 4) + '" y="' + (B.y + 4) + '" width="' + (B.w - 8) + '" height="' + (B.h - 8) + '" rx="5"/>';
    return s + '</g>';
  }
  function rootsUsTransform() {
    var U = ROOTS_US, B = rootsUsBox();
    var top = 8, bottom = rootsNarrowView() ? 30 : 34;
    var sc = Math.min((B.w - 12) / U.w, (B.h - top - bottom) / U.h);
    var ox = B.x + (B.w - U.w * sc) / 2, oy = B.y + top + ((B.h - top - bottom) - U.h * sc) / 2;
    return { ox: ox, oy: oy, sc: sc };
  }
  function rootsUsXY(id, lat, lng) {
    var U = ROOTS_US, T = rootsUsTransform();
    var n = (rootsNarrowView() ? ROOTS_US_NUDGE_NARROW : ROOTS_US_NUDGE)[id] || [0, 0];
    return [T.ox + (lng - U.lon0) * U.k * U.scale * T.sc + n[0], T.oy + (U.lat1 - lat) * U.scale * T.sc + n[1]];
  }
  function rootsUsInset() {
    var U = ROOTS_US, B = rootsUsBox(), T = rootsUsTransform();
    var s = '<g class="roots-us">';
    s += '<defs><clipPath id="rootsUsClip"><rect x="' + (B.x + 3) + '" y="' + (B.y + 3) + '" width="' + (B.w - 6) + '" height="' + (B.h - 6) + '" rx="5"/></clipPath></defs>';
    s += '<g clip-path="url(#rootsUsClip)">';
    s += '<rect class="roots-sea" x="' + B.x + '" y="' + B.y + '" width="' + B.w + '" height="' + B.h + '"/>';
    s += '<g transform="translate(' + T.ox.toFixed(2) + ' ' + T.oy.toFixed(2) + ') scale(' + T.sc.toFixed(4) + ')">';
    s += '<g class="roots-land">' + U.land.map(function (d) { return '<path d="' + d + '"/>'; }).join("") + '</g>';
    s += '<g class="roots-lakes">' + U.lakes.map(function (d) { return '<path d="' + d + '"/>'; }).join("") + '</g>';
    s += '<g class="roots-rivers">' + U.rivers.map(function (d) { return '<path d="' + d + '"/>'; }).join("") + '</g>';
    s += '</g></g>';
    s += '<rect class="roots-il-frame" x="' + B.x + '" y="' + B.y + '" width="' + B.w + '" height="' + B.h + '" rx="7"/>';
    s += '<rect class="roots-il-frame thin" x="' + (B.x + 4) + '" y="' + (B.y + 4) + '" width="' + (B.w - 8) + '" height="' + (B.h - 8) + '" rx="5"/>';
    return s + '</g>';
  }
  function rootsSvg() {
    var G = ROOTS_GEO;
    var s = '<svg class="roots-svg" viewBox="0 0 ' + G.w + ' ' + rootsViewH() + '" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">';
    s += '<rect class="roots-sea" x="0" y="0" width="' + G.w + '" height="' + rootsViewH() + '"/>';
    s += '<g class="roots-land">' + G.land.map(function (d) { return '<path d="' + d + '"/>'; }).join("") + '</g>';
    s += '<g class="roots-lakes">' + G.lakes.map(function (d) { return '<path d="' + d + '"/>'; }).join("") + '</g>';
    s += '<g class="roots-rivers">' + G.rivers.map(function (d) { return '<path d="' + d + '"/>'; }).join("") + '</g>';
    s += rootsCompass();
    var mb = mapBranch();
    var branches = mb === "all" ? ["hollender", "weiss", "zafir", "eimer"] : [mb];
    var byId = {};
    D.TOWNS.forEach(function (tw) { byId[tw.id] = tw; });
    s += '<g class="roots-journeys">';
    branches.forEach(function (b) {
      var path = MAP_JOURNEY[b];
      for (var i = 0; i < path.length - 1; i++) {
        var A = byId[path[i]], B = byId[path[i + 1]];
        if (!A || !B || MAP_REGION[A.id] !== "europe" || MAP_REGION[B.id] !== "europe") continue;
        var a = rootsXY(A.lat, A.lng), c = rootsXY(B.lat, B.lng);
        var mx = (a[0] + c[0]) / 2, my = (a[1] + c[1]) / 2, dx = c[0] - a[0], dy = c[1] - a[1];
        s += '<path d="M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + 'Q' + (mx - dy * 0.12).toFixed(1) + ' ' + (my + dx * 0.12).toFixed(1) + ' ' + c[0].toFixed(1) + ' ' + c[1].toFixed(1) + '" stroke="' + COLORS[b] + '"/>';
      }
    });
    s += '</g>';
    s += rootsIsraelInset();
    s += rootsUsInset();
    var VH = rootsViewH();
    s += '<rect class="roots-frame" x="7" y="7" width="' + (G.w - 14) + '" height="' + (VH - 14) + '" rx="6"/>';
    s += '<rect class="roots-frame thin" x="13" y="13" width="' + (G.w - 26) + '" height="' + (VH - 26) + '" rx="4"/>';
    s += '</svg>';
    return s;
  }
  function rootsPinHtml(tw, leftPct, topPct) {
    var star = /★/.test(tw.name.yi);
    var act = state.town === tw.id;
    return '<button type="button" class="rp-town' + (star ? " star" : "") + (act ? " active" : "") + '" data-place="' + tw.id + '" data-marker="' + tw.id + '" style="left:' + leftPct.toFixed(3) + '%;top:' + topPct.toFixed(3) + '%;--c:' + townColor(tw.id) + '" aria-label="' + esc(t(MAP_SHORT[tw.id])) + '" aria-pressed="' + act + '"><span class="rp-ring" aria-hidden="true"></span><span class="rp-dot" aria-hidden="true"></span></button>';
  }
  function rootsEuropeHtml(towns) {
    var G = ROOTS_GEO;
    var eu = towns.filter(function (tw) { return MAP_REGION[tw.id] === "europe"; });
    var VH = rootsViewH();
    var h = '<div class="roots-eu' + (rootsNarrowView() ? " tall" : "") + '" id="map" role="group" aria-label="' + esc(yi() ? "די אלטע היים אין אייראפע" : "The old country in Europe") + '">' + rootsSvg();
    h += '<svg class="roots-leaders" aria-hidden="true" focusable="false"></svg>';
    h += ROOTS_CLABELS.map(function (c) {
      var p = rootsXY(c.lat, c.lon);
      return '<span class="roots-clabel" aria-hidden="true" style="left:' + (p[0] / G.w * 100).toFixed(3) + '%;top:' + (p[1] / VH * 100).toFixed(3) + '%">' + esc(yi() ? c.yi : c.en) + '</span>';
    }).join("");
    var B = ROOTS_IL_BOX;
    h += '<span class="roots-il-title" aria-hidden="true" style="left:' + ((B.x + B.w / 2) / G.w * 100).toFixed(3) + '%;top:' + ((B.y + B.h - 8) / VH * 100).toFixed(3) + '%">' + (yi() ? "ארץ ישראל" : "Israel") + '</span>';
    var UB = rootsUsBox();
    h += '<span class="roots-il-title roots-us-title" aria-hidden="true" style="left:' + ((UB.x + 16) / G.w * 100).toFixed(3) + '%;top:' + ((rootsNarrowView() ? UB.y + 9 : UB.y + UB.h - 8) / VH * 100).toFixed(3) + '%">' + (yi() ? "ניו יארק" : "New York") + '</span>';
    var usTowns = towns.filter(function (tw) { return MAP_REGION[tw.id] === "america"; });
    var usPins = usTowns.map(function (tw) {
      var q = rootsUsXY(tw.id, tw.lat, tw.lng);
      return rootsPinHtml(tw, q[0] / G.w * 100, q[1] / VH * 100).replace('class="rp-town', 'class="rp-town us');
    }).join("");
    var usLabels = usTowns.map(function (tw) {
      return '<button type="button" class="rp-label us' + (state.town === tw.id ? " active" : "") + '" data-place="' + tw.id + '" data-mlabel="' + tw.id + '" tabindex="-1" style="--c:' + townColor(tw.id) + '">' + esc(t(MAP_SHORT[tw.id])) + '</button>';
    }).join("");
    var bb = towns.filter(function (tw) { return tw.id === "bnei-brak"; })[0];
    var ilPins = "", ilLabels = "";
    if (bb) {
      var q = rootsIsraelXY(bb.lat, bb.lng);
      ilPins = rootsPinHtml(bb, q[0] / G.w * 100, q[1] / VH * 100).replace('class="rp-town', 'class="rp-town il');
      ilLabels = '<button type="button" class="rp-label il' + (state.town === bb.id ? " active" : "") + '" data-place="' + bb.id + '" data-mlabel="' + bb.id + '" tabindex="-1" style="--c:' + townColor(bb.id) + '">' + esc(t(MAP_SHORT[bb.id])) + '</button>';
    }
    h += eu.map(function (tw) {
      var p = rootsXY(tw.lat, tw.lng);
      return rootsPinHtml(tw, p[0] / G.w * 100, p[1] / VH * 100);
    }).join("") + ilPins + usPins;
    h += eu.map(function (tw) {
      return '<button type="button" class="rp-label' + (state.town === tw.id ? " active" : "") + '" data-place="' + tw.id + '" data-mlabel="' + tw.id + '" tabindex="-1" style="--c:' + townColor(tw.id) + '">' + esc(t(MAP_SHORT[tw.id])) + '</button>';
    }).join("") + ilLabels + usLabels;
    h += '</div>';
    return h;
  }
  function rootsChipHtml(tw) {
    var star = /★/.test(tw.name.yi);
    var act = state.town === tw.id;
    return '<button type="button" class="rp-chip' + (star ? " star" : "") + (act ? " active" : "") + '" data-place="' + tw.id + '" data-marker="' + tw.id + '" style="--c:' + townColor(tw.id) + '" aria-pressed="' + act + '">' +
      '<span class="rp-cdot" aria-hidden="true"></span><span class="rp-ctext"><b>' + esc(t(MAP_SHORT[tw.id])) + '</b><small>' + esc(t(MAP_LINE[tw.id])) + '</small></span></button>';
  }
  function drawRootsMap(towns) {
    markers = {};
    layoutRootsLabels();
  }
  function rectsHit(a, b, pad) {
    pad = pad || 0;
    return !(a.x1 + pad <= b.x0 || a.x0 - pad >= b.x1 || a.y1 + pad <= b.y0 || a.y0 - pad >= b.y1);
  }
  var ROOTS_US_PREF = {
    "kiryas-yoel": [180, 150, 210, 120],
    monsey: [0, 30, 330, 60],
    williamsburg: [180, 210, 150, 240],
    "boro-park": [0, 330, 30, 300]
  };
  var rootsWasNarrow = null;
  function layoutRootsLabels() {
    var eu = document.querySelector(".roots-eu");
    if (!eu || !eu.clientWidth) return;
    rootsWasNarrow = rootsNarrowView();
    var W = eu.clientWidth, H = eu.clientHeight;
    var narrow = W < 560;
    eu.classList.toggle("narrow", narrow);
    var pins = Array.prototype.slice.call(eu.querySelectorAll(".rp-town"));
    var labels = Array.prototype.slice.call(eu.querySelectorAll(".rp-label"));
    var pinR = narrow ? 9 : 11;
    var pinBoxes = {}, pinPos = {};
    pins.forEach(function (p) {
      var id = p.getAttribute("data-marker");
      var cx = parseFloat(p.style.left) / 100 * W, cy = parseFloat(p.style.top) / 100 * H;
      pinPos[id] = [cx, cy];
      pinBoxes[id] = { x0: cx - pinR - 2, y0: cy - pinR - 2, x1: cx + pinR + 2, y1: cy + pinR + 2 };
    });
    var obstacles = Object.keys(pinBoxes).map(function (k) { return pinBoxes[k]; });
    // keep labels off the compass rose
    var cp = rootsXY(51.25, 14.75);
    var ccx = cp[0] / ROOTS_GEO.w * W, ccy = cp[1] / ROOTS_GEO.h * H, cr = 34 * W / ROOTS_GEO.w + 6;
    obstacles.push({ x0: ccx - cr, y0: ccy - cr - 8, x1: ccx + cr, y1: ccy + cr });
    // keep European labels off the Israel inset
    var IB = ROOTS_IL_BOX, kx = W / ROOTS_GEO.w, ky = H / ROOTS_GEO.h;
    var kyI = H / rootsViewH();
    var insetBox = { x0: IB.x * kx, y0: IB.y * kyI, x1: (IB.x + IB.w) * kx, y1: (IB.y + IB.h) * kyI };
    obstacles.push(insetBox);
    var UB = rootsUsBox(), kyU = H / rootsViewH();
    var usBox = { x0: UB.x * kx, y0: UB.y * kyU, x1: (UB.x + UB.w) * kx, y1: (UB.y + UB.h) * kyU };
    obstacles.push(usBox);
    var ilTitle = eu.querySelector(".roots-il-title");
    if (ilTitle) { ilTitle.style.fontSize = ""; }
    var placed = [];
    var order = labels.slice().sort(function (a, b) {
      var pa = pinPos[a.getAttribute("data-mlabel")], pb = pinPos[b.getAttribute("data-mlabel")];
      return (pa ? pa[1] : 0) - (pb ? pb[1] : 0);
    });
    var leaders = [];
    var gap0 = narrow ? 5 : 6;
    var ilTitleH = ilTitle ? ilTitle.offsetHeight : 0;
    var usTitleEl = eu.querySelector(".roots-us-title");
    var usTitleH = usTitleEl ? usTitleEl.offsetHeight : 0;
    if (usTitleEl) {
      var tcx = parseFloat(usTitleEl.style.left) / 100 * W, tTop = parseFloat(usTitleEl.style.top) / 100 * H;
      var tAtTop = rootsNarrowView();
      usTitleEl.style.transform = tAtTop ? "translate(0,0)" : "translate(0,-100%)";
      obstacles.push(tAtTop ? { x0: tcx - 2, y0: tTop - 2, x1: tcx + usTitleEl.offsetWidth + 2, y1: tTop + usTitleEl.offsetHeight + 2, usTitle: true }
        : { x0: tcx - 2, y0: tTop - usTitleEl.offsetHeight - 2, x1: tcx + usTitleEl.offsetWidth + 2, y1: tTop + 2, usTitle: true });
    }
    // New York inset: fixed label slots (SVG units) so every label sits beside its own pin.
    var usLeaders = [];
    labels.filter(function (lb) { return MAP_REGION[lb.getAttribute("data-mlabel")] === "america"; }).forEach(function (lb) {
      var id = lb.getAttribute("data-mlabel");
      lb.style.display = "";
      var pin = pinPos[id];
      if (!pin) { lb.style.display = "none"; return; }
      var lw = lb.offsetWidth, lh = lb.offsetHeight;
      var narrowV = rootsNarrowView();
      var gap = pinR + (narrowV ? 4 : 6);
      var side = (id === "kiryas-yoel" || (id === "williamsburg" && narrowV)) ? -1 : 1;
      // label center y: nudge toward the pin row, but keep the four NY labels in separate rows
      var x0 = side < 0 ? pin[0] - gap - lw : pin[0] + gap;
      var dy = { desktop: { williamsburg: -3, "boro-park": 3 }, narrow: { monsey: -3 } }[narrowV ? "narrow" : "desktop"][id] || 0;
      var y0 = pin[1] - lh / 2 + dy;
      x0 = Math.max(usBox.x0 + 5, Math.min(x0, usBox.x1 - 5 - lw));
      y0 = Math.max(usBox.y0 + 5, Math.min(y0, usBox.y1 - 5 - lh));
      lb.style.left = x0.toFixed(1) + "px";
      lb.style.top = y0.toFixed(1) + "px";
      lb.setAttribute("data-r", "fixed");
      placed.push({ x0: x0, y0: y0, x1: x0 + lw, y1: y0 + lh });
    });
    order = order.filter(function (lb) { return MAP_REGION[lb.getAttribute("data-mlabel")] !== "america"; });
    order.forEach(function (lb) {
      var id = lb.getAttribute("data-mlabel");
      var pos = pinPos[id];
      if (!pos) { lb.style.display = "none"; return; }
      lb.style.display = "";
      var lw = lb.offsetWidth, lh = lb.offsetHeight;
      var prefs = ROOTS_PREF[id] || (id === "bnei-brak" ? [0, 45, 315, 90, 270] : [0, 180, 270, 90]);
      var inInset = id === "bnei-brak";
      var inUs = MAP_REGION[id] === "america";
      if (inUs) prefs = ROOTS_US_PREF[id] || [0, 180];
      var best = null;
      var radii = narrow ? [gap0, gap0 + 7, gap0 + 15, gap0 + 24, gap0 + 34, gap0 + 46] : [gap0, gap0 + 10, gap0 + 22, gap0 + 36, gap0 + 52];
      var cands = [];
      for (var ri = 0; ri < radii.length; ri++) {
        for (var ai = 0; ai < 24; ai++) {
          var deg = ai * 15;
          var rank = 99;
          for (var pi = 0; pi < prefs.length; pi++) {
            var diff = Math.abs(((deg - prefs[pi]) % 360 + 540) % 360 - 180);
            if (diff <= 25) { rank = Math.min(rank, pi); }
          }
          if (rank === 99 && ri === 0) rank = 20; // close labels should follow the preferred side
          if (rank === 99) rank = 20;
          var ang = deg * Math.PI / 180;
          var ux = Math.cos(ang), uy = Math.sin(ang);
          var ext = Math.min(Math.abs(ux) > 1e-6 ? (lw / 2) / Math.abs(ux) : 1e9, Math.abs(uy) > 1e-6 ? (lh / 2) / Math.abs(uy) : 1e9);
          var dist = pinR + radii[ri] + ext;
          var cx = pos[0] + ux * dist, cy = pos[1] + uy * dist;
          var box = { x0: cx - lw / 2, y0: cy - lh / 2, x1: cx + lw / 2, y1: cy + lh / 2 };
          var m = 5;
          if (inInset) {
            if (box.x0 < insetBox.x0 + 5 || box.x1 > insetBox.x1 - 5 || box.y0 < insetBox.y0 + 5 || box.y1 > insetBox.y1 - (ilTitleH + 8)) continue;
          } else if (inUs) {
            if (box.x0 < usBox.x0 + 5 || box.x1 > usBox.x1 - 5 || box.y0 < usBox.y0 + 5 || box.y1 > usBox.y1 - (usTitleH + 8)) continue;
          } else if (box.x0 < m || box.y0 < m || box.x1 > W - m || box.y1 > H - m) continue;
          var hitsPin = obstacles.some(function (o) { return (inInset && o === insetBox) || (inUs && o === usBox) ? false : rectsHit(box, o, 2); });
          var hitsLabel = placed.some(function (o) { return rectsHit(box, o, narrow ? 3 : 4); });
          if (hitsPin || hitsLabel) continue;
          cands.push({ box: box, r: radii[ri], score: ri * 10 + rank });
        }
      }
      cands.sort(function (a, b) { return a.score - b.score; });
      if (cands.length) best = cands[0];
      if (!best) {
        // last resort: put it to the right of the pin even if tight
        var bx = pos[0] + pinR + gap0;
        best = { box: { x0: bx, y0: pos[1] - lh / 2, x1: bx + lw, y1: pos[1] + lh / 2 }, r: gap0 };
      }
      placed.push(best.box);
      lb.style.left = best.box.x0.toFixed(1) + "px";
      lb.style.top = best.box.y0.toFixed(1) + "px";
      lb.setAttribute("data-r", String(best.r));
      if (best.r > gap0 + 2) {
        // leader line from pin edge to the closest point on the label box
        var b = best.box;
        var tx = Math.max(b.x0, Math.min(pos[0], b.x1)), ty = Math.max(b.y0, Math.min(pos[1], b.y1));
        var vx = tx - pos[0], vy = ty - pos[1], vl = Math.hypot(vx, vy) || 1;
        leaders.push({ x0: pos[0] + vx / vl * (pinR - 1), y0: pos[1] + vy / vl * (pinR - 1), x1: tx, y1: ty, c: lb.style.getPropertyValue("--c") });
      }
    });
    // country labels: hide any that would touch a town label or pin
    var clabels = Array.prototype.slice.call(eu.querySelectorAll(".roots-clabel"));
    clabels.forEach(function (cl) {
      cl.style.visibility = "";
      var cx = parseFloat(cl.style.left) / 100 * W, cy = parseFloat(cl.style.top) / 100 * H;
      var w = cl.offsetWidth, h = cl.offsetHeight;
      var box = { x0: cx - w / 2, y0: cy - h / 2, x1: cx + w / 2, y1: cy + h / 2 };
      var hit = obstacles.some(function (o) { return rectsHit(box, o, 6); }) || placed.some(function (o) { return rectsHit(box, o, 6); });
      if (hit) cl.style.visibility = "hidden";
    });
    var ls = eu.querySelector(".roots-leaders");
    if (ls) {
      ls.setAttribute("viewBox", "0 0 " + W + " " + H);
      ls.innerHTML = leaders.map(function (l) {
        return '<line x1="' + l.x0.toFixed(1) + '" y1="' + l.y0.toFixed(1) + '" x2="' + l.x1.toFixed(1) + '" y2="' + l.y1.toFixed(1) + '" stroke="' + (l.c || "#8A6E45").trim() + '"/>';
      }).join("");
    }
  }
  var rootsRz = null;
  window.addEventListener("resize", function () {
    clearTimeout(rootsRz);
    rootsRz = setTimeout(function () {
      if (state.tab === "map" && rootsWasNarrow !== null && rootsWasNarrow !== rootsNarrowView()) { renderMap(); return; }
      layoutRootsLabels();
    }, 120);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { layoutRootsLabels(); });
  function focusPlace(id, fromCard, noScroll) {
    state.town = id;
    document.querySelectorAll(".placecard").forEach(function (c) { c.classList.toggle("active", c.getAttribute("data-place") === id); });
    document.querySelectorAll(".rp-label").forEach(function (c) { c.classList.toggle("active", c.getAttribute("data-mlabel") === id); });
    document.querySelectorAll("[data-marker]").forEach(function (c) {
      var on = c.getAttribute("data-marker") === id;
      c.classList.toggle("active", on);
      if (c.hasAttribute("aria-pressed")) c.setAttribute("aria-pressed", on);
    });
    if (noScroll) {
      return;
    } else if (!fromCard) {
      var card = document.querySelector('.placecard[data-place="' + id + '"]');
      if (card) card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } else if (window.innerWidth < 700) {
      var mk = document.querySelector('[data-marker="' + id + '"]');
      if (mk) mk.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  // ---------- stories ----------
  function renderStories() {
    var h = "";
    h += '<section class="nsec"><h2>' + (yi() ? "געשיכטעס פון דער משפחה" : "Family stories") + '</h2><div class="timeline">' + D.STORIES.map(function (s) {
      return '<article class="tl" style="--b:' + COLORS[s.branch] + '"><div class="tl-meta"><span class="tl-yr">' + esc(s.year) + '</span><span class="tl-br"><span class="pdot" aria-hidden="true"></span>' + esc(branchName(s.branch)) + '</span></div><h3>' + personLinks(t(s.title)) + '</h3><div class="tl-body">' + personLinks(t(s.body)) + "</div></article>";
    }).join("") + "</div></section>";
    var ARCH = [
      { id: "chaim-zafir", yi: "זאפיר", en: "Zafir" }
    ];
    h += '<section class="nsec archives"><h2>' + (yi() ? "ארכיוו מקורות" : "Archival sources") + '</h2><div class="arch-note">' + (yi() ? "צייטונגען פון Library of Congress און ארכיוו מקורות." : "Library of Congress newspapers and archival sources.") + '</div>' + ARCH.map(function (g) {
      var p = person(g.id); if (!p || !p.sources || !p.sources.length) return "";
      return '<div class="arch-grp"><h3>' + esc(yi() ? g.yi : g.en) + '</h3><div class="arch-list">' + p.sources.map(function (s) {
        return '<a class="arch" href="' + esc(s.url) + '" target="_blank" rel="noopener"><span class="arch-t">' + esc(t(s.label)) + '</span>' + (s.note ? '<span class="arch-n">' + esc(t(s.note)) + '</span>' : "") + '<span class="arch-go">' + (yi() ? "עפענען מקור ↗" : "Open source ↗") + '</span></a>';
      }).join("") + "</div></div>";
    }).join("") + "</section>";
    document.getElementById("stories").innerHTML = printTitle("stories") + h;
  }

  // ---------- gallery ----------
  function visibleGallery() { return state.gfilter === "all" ? GALLERY : GALLERY.filter(function (g) { return g.kind === state.gfilter; }); }
  function renderGallery() {
    var f = [{ k: "all", yi: "אלע", en: "All" }, { k: "portraits", yi: "מענטשן", en: "People" }, { k: "matzeivos", yi: "מצבות", en: "Matzeivos" }, { k: "documents", yi: "דאקומענטן", en: "Documents" }, { k: "places", yi: "מקומות", en: "Places" }];
    var h = '<div class="pills noprint">' + f.map(function (x) { return '<button class="pill" data-gf="' + x.k + '" aria-pressed="' + (state.gfilter === x.k) + '" style="--b:var(--shared)">' + esc(yi() ? x.yi : x.en) + "</button>"; }).join("") + "</div>";
    var cells = visibleGallery().map(function (g, i) {
      var parts = String(g.ratio || "3/4").split("/"); var land = g.ratio && (+parts[0] > +parts[1]);
      var cls = "gitem" + (land ? " land" : "") + (g.kind === "documents" || g.kind === "places" ? " doc" : "") + (g.kind === "matzeivos" ? " mat" : "");
      return '<div class="gcell">' + '<button class="' + cls + '" data-lb="' + i + '"><div class="ph-box"><img src="' + esc(g.src) + '" alt="' + esc(t(g.title)) + '" loading="eager" decoding="async"></div><div class="gt">' + esc(t(g.title)) + '</div><div class="gc">' + esc(t(g.caption)) + "</div></button>" + galleryPeopleHtml(g) + "</div>";
    });
    var vis = visibleGallery(), cut = -1;
    vis.forEach(function (g, i) { if (g.kind === "documents") cut = i; });
    if (cut >= 0 && cut < vis.length - 1) {
      h += '<div class="grid">' + cells.slice(0, cut + 1).join("") + "</div>" + onlineSourcesHtml() + '<div class="grid">' + cells.slice(cut + 1).join("") + "</div>";
    } else {
      h += '<div class="grid">' + cells.join("") + "</div>";
      if (cut >= 0 || state.gfilter === "documents") h += onlineSourcesHtml();
    }
    document.getElementById("photos").innerHTML = printTitle("photos") + h;
  }
  function openLb(src, caption, list, idx) {
    state.lbList = list || [{ src: src, cap: caption }];
    state.lb = list ? idx : 0;
    showLb();
  }
  function showLb() {
    var it = state.lbList[state.lb];
    var lb = document.getElementById("lb");
    lb.hidden = false;
    lb.querySelector("img").src = it.src;
    lb.querySelector(".cap").innerHTML = esc(it.cap || "") + ((it.people && it.people.length) ? '<div class=\"lb-people\">' + it.people.map(function (id) { return '<button type=\"button\" class=\"plink pchip\" data-open=\"' + esc(id) + '\">' + esc(it.g ? galleryLinkLabel(it.g, id) : personLabel(id)) + '</button>'; }).join("") + '</div>' : "");
    var multi = state.lbList.length > 1;
    lb.querySelector(".prev").style.display = multi ? "" : "none";
    lb.querySelector(".next").style.display = multi ? "" : "none";
  }
  function stepLb(d) { var n = state.lbList.length; state.lb = (state.lb + d + n) % n; showLb(); }


  // Yiddish spouse label matched to the card's person: a woman's card shows her husband (מאן), a man's card shows his wife (ווייב)
  var FEMALE_IDS = ("sib-esther-yenta sib-sarah gp-h-2 gp-h-3 gp-h-5 gp-z-3 gp-z-6 " +
    "chana-faiga-hollender frimet-hollender rivkah-zafir sarah-hollender breindel-leah-weiss chaya-sarah-zafir esther-yenta-eimer").split(" ");
  function isFemale(id) { return FEMALE_IDS.indexOf(id) >= 0; }
  function spouseLabelYi(id) { return isFemale(id) ? "מאן" : "ווייב"; }
  var GP_SIB_SIDES = { hollender: 1, zafir: 1 };
  function siblingRole(s) {
    var f = isFemale(s.id);
    if (s.side === "shia") {
      return yi() ? (f ? "טאכטער" : "זון") : (f ? "Daughter" : "Son");
    }
    if (!GP_SIB_SIDES[s.side]) return null;
    if (s.parent) return "";
    var aunt = { hollender: { yi: "טאטע'ס ", en: "Father's " }, zafir: { yi: "מאמע'ס ", en: "Mother's " } }[s.side];
    return yi() ? aunt.yi + (f ? "שוועסטער (מומע)" : "ברודער (פעטער)") : (f ? "Aunt (" + aunt.en + "sister)" : "Uncle (" + aunt.en + "brother)");
  }
  var FAMILIES = {
    "sib-shia": { spouse: { yi: "יהודית האללענדער", en: "Yides Hollender", img: "./photos/yides-hollender.jpg" }, children: [
      { yi: "אברהם יצחק", en: "Avrum Yitzchok", img: "./photos/av-avrum-yitzchok.jpg", full: "./photos/avrum-yitzchok.jpg" },
      { yi: "שלמה זאב", en: "Shloma Zev", img: "./photos/shloma-zev-hollender.jpg" }
    ] },
    "sib-elyakim": { spouse: { yi: "העני האללענדער (גרין)", en: "Henny Hollender (Green)", img: "./photos/henny-hollender.jpg" }, children: [{ yi: "יוטע", en: "Yitty", img: "./photos/yitty-hershy-hollender.jpg" }] },
    "gp-z-1": { spouse: { yi: "חיה (סאמעט)", en: "Chaya (Samet)" } },
    "gp-z-2": { spouse: { yi: "טאמי", en: "Tamee" } },
    "gp-z-4": { spouse: { yi: "ברוכי", en: "Bruchy" } },
    "gp-z-5": { spouse: { yi: "איידי", en: "Idy" } },
    "gp-z-6": { spouse: { yi: "יואלי גליק", en: "Yoely Glick" } },
    "gp-z-7": { spouse: { yi: "עטי (גראס)", en: "Etty (Gross)" } },
    "gp-z-8": { spouse: { yi: "שירה", en: "Shira" } },
    "gp-z-9": { spouse: { yi: "גיטי (מאטיאש)", en: "Gitty (Matyas)" } },
    "gp-h-1": { spouse: { yi: "חיה פריידי", en: "Chaya Fraidy" } },
    "gp-h-2": { spouse: { yi: "יעקב קאפל ליכטענשטיין", en: "Yaakov Koppel Lichtenstein" } },
    "gp-h-3": { spouse: { yi: "אברהם יודא אינדיג", en: "Avrum Yida Indig" } },
    "gp-h-5": { spouse: { yi: "יואל יודא רובינפעלד", en: "Yoel Yida Rubinfeld" } },
    "gp-h-6": { spouse: { yi: "יענטי", en: "Yenty" } },
    "gp-h-7": { spouse: { yi: "לאה", en: "Leah" } },
    "gp-h-8": { spouse: { yi: "עטל לאה", en: "Etel Leah" } },
    "gp-h-9": { spouse: { yi: "שרה רייזי", en: "Sura Raizy" } }
  };
  function familyBlock(id) {
    var f = FAMILIES[id]; if (!f) return "";
    function thumb(o) { return o && o.img ? '<img class="fam-thumb" src="' + esc(o.img) + '" alt="" loading="lazy" decoding="async">' : ""; }
    function zl(o) { return (yi() ? "פארגרעסערן בילד פון " : "Enlarge photo of ") + t(o); }
    function openTag(o, cls) { if (o.open) return '<button type="button" class="' + cls + ' fam-open" data-walk="' + esc(o.open) + '">'; return o.img ? '<button type="button" class="' + cls + ' fam-zoom" data-zoom="' + esc(o.full || o.img) + '" data-cap="' + esc(o.cap ? t(o.cap) : t(o)) + '" aria-label="' + esc(zl(o)) + '">' : '<span class="' + cls + '">'; }
    function closeTag(o) { return (o.open || o.img) ? "</button>" : "</span>"; }
    var h = "";
    if (f.spouse) {
      h += '<div class="rel-row fam-rel" data-fam="spouse"><div class="rel-k"><span class="rel-ico" aria-hidden="true"><svg class="rel-ico rel-arrow" viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" focusable="false"><circle cx="9.2" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="14.8" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="2.2"/></svg></span>' + (yi() ? spouseLabelYi(id) : "Spouse") + '</div><div class="rel-v">' + openTag(f.spouse, "fam-v fam-person") + thumb(f.spouse) + esc(t(f.spouse)) + closeTag(f.spouse) + "</div></div>";
    }
    if (f.children && f.children.length) {
      h += '<div class="rel-row fam-rel" data-fam="children"><div class="rel-k"><span class="rel-ico" aria-hidden="true">' + REL_ARROW_DOWN + '</span>' + ((f.children.length === 1) ? (yi() ? "קינד" : "Child") : (yi() ? "קינדער" : "Children")) + '</div><div class="rel-v fam-kids">' +
        f.children.map(function (c, i) { return openTag(c, "fam-kid" + (c.img ? " with-pic" : "")) + (f.children.length > 1 ? '<span class="n">' + (i + 1) + "</span>" : "") + thumb(c) + esc(t(c)) + closeTag(c); }).join("") + "</div></div>";
    }
    return h;
  }

  var POPUP_PHOTOS = {
  "h4b": [
    {
      "src": "./photos/yosef-chaim-faiga-weiss-passport-family.jpg",
      "title": {
        "yi": "פארמלחמה'דיגע פאספארט בילד: די משפחה פון פייגא ווייס (האניג)",
        "en": "Pre-war Passport Photo: The Family of Faiga Weiss (Honig)"
      },
      "sub": {
        "yi": "פון דעם אלטן משפחה ביכל, אונטערגעשריבן: די משפחה בילד פונעם פאספארט",
        "en": "From the old family notebook, captioned: the family picture from the passport"
      }
    }
  ],
  "mordechai-hersh-weiss": [
    {
      "src": "./photos/mordechai-breindel-weiss-family-vintage.jpg",
      "title": {
        "yi": "ר' מרדכי הערש ז\"ל און בריינדל לאה ווייס ע\"ה מיט זייערע קינדער",
        "en": "R' Mordechai Hersh z\"l & Breindel Leah Weiss a\"h with Their Children"
      },
      "sub": {
        "yi": "אלטע פאמיליע בילד מיט דריי פון זייערע קליינע קינדער",
        "en": "Vintage family photograph with three of their young children"
      }
    },
    {
      "src": "./photos/yosef-chaim-faiga-weiss-passport-family.jpg",
      "title": {
        "yi": "פארמלחמה'דיגע פאספארט בילד: די משפחה פון פייגא ווייס (האניג)",
        "en": "Pre-war Passport Photo: The Family of Faiga Weiss (Honig)"
      },
      "sub": {
        "yi": "פון דעם אלטן משפחה ביכל, אונטערגעשריבן: די משפחה בילד פונעם פאספארט",
        "en": "From the old family notebook, captioned: the family picture from the passport"
      }
    },
    {
      "src": "./photos/mordechai-weiss-shabbos-table.jpg",
      "title": {
        "yi": "ר' מרדכי הערש ווייס ז\"ל ביים שבת טיש",
        "en": "R' Mordechai Hersh Weiss z\"l at the Shabbos Table"
      },
      "sub": {
        "yi": "אין זיין שטריימל ביים שבת טיש מיט א קליינעם אייניקל",
        "en": "In his shtreimel at the Shabbos table with a young grandchild"
      }
    },
    {
      "src": "./photos/doc-mordechai-weiss-romania-1962.jpg",
      "title": {
        "yi": "רומענישער רייזע-דאקומענט (1962): Weisz Maximilian",
        "en": "Romanian Travel Certificate (1962): Weisz Maximilian"
      },
      "sub": {
        "yi": "געבוירן 17 אפריל 1910, ארויסגעגעבן 24 אפריל 1962 אין סאטמאר צו פארן קיין בעלגיע",
        "en": "Born Apr 17, 1910, issued Apr 24, 1962 in Satu Mare for travel to Belgium"
      }
    },
    {
      "src": "./photos/matzeiva-mordechai-tzvi-weiss.jpg",
      "title": {
        "yi": "מצבה: ר' מרדכי צבי (הערש) הכהן ווייס ז\"ל",
        "en": "Matzeiva: R' Mordechai Tzvi (Hersh) HaKohen Weiss z\"l"
      },
      "sub": {
        "yi": "קרית יואל (ב 12 - 41), נפטר י\"א תשרי תשנ\"ו, בן ר' יוסף חיים הכהן ווייס, פון סאטמאר",
        "en": "Kiryas Yoel (ב 12 - 41), niftar 11 Tishrei 5756, son of R' Yosef Chaim HaKohen Weiss, from Satmar"
      }
    }
  ],
  "breindel-leah-weiss": [
    {
      "src": "./photos/mordechai-breindel-weiss-family-vintage.jpg",
      "title": {
        "yi": "ר' מרדכי הערש ז\"ל און בריינדל לאה ווייס ע\"ה מיט זייערע קינדער",
        "en": "R' Mordechai Hersh z\"l & Breindel Leah Weiss a\"h with Their Children"
      },
      "sub": {
        "yi": "אלטע פאמיליע בילד מיט דריי פון זייערע קליינע קינדער",
        "en": "Vintage family photograph with three of their young children"
      }
    },
    {
      "src": "./photos/yosef-chaim-faiga-weiss-passport-family.jpg",
      "title": {
        "yi": "פארמלחמה'דיגע פאספארט בילד: די משפחה פון פייגא ווייס (האניג)",
        "en": "Pre-war Passport Photo: The Family of Faiga Weiss (Honig)"
      },
      "sub": {
        "yi": "פון דעם אלטן משפחה ביכל, אונטערגעשריבן: די משפחה בילד פונעם פאספארט",
        "en": "From the old family notebook, captioned: the family picture from the passport"
      }
    },
    {
      "src": "./photos/doc-breindel-leah-weiss-permit-1966.jpg",
      "title": {
        "yi": "אמעריקאנער אימיגראציע פערמיט (1966): Serena Weisz",
        "en": "U.S. INS Re-entry Permit (1966): Serena Weisz"
      },
      "sub": {
        "yi": "בריינדל לאה ווייס (גוטמאן), 119 Rutledge St., Brooklyn (געבורטס דאטום אויפן פערמיט: 2 סעפטעמבער 1918)",
        "en": "Breindel Leah Weiss (Guttman), 119 Rutledge St., Brooklyn (permit birth date: Sept 2, 1918)"
      }
    },
    {
      "src": "./photos/matzeiva-breindel-leah-weiss.jpg",
      "title": {
        "yi": "מצבה: בריינדל לאה ווייס (גוטמאן) ע\"ה",
        "en": "Matzeiva: Breindel (Brandel) Leah Weiss (Guttman) a\"h"
      },
      "sub": {
        "yi": "קרית יואל (א 30 - 40), נפטר י\"א סיון תשנ\"ח, בת ר' יצחק גוטמאן, שם אמה פרומעט",
        "en": "Kiryas Yoel (א 30 - 40), niftar 11 Sivan 5758, daughter of R' Yitzchok Guttman, mother's name Frimet"
      }
    }
  ],
  "sarah-hollender": [
    {
      "src": "./photos/matzeiva-sarah-hollender-1211.jpg",
      "title": {
        "yi": "מצבה: שרה האללענדער (פריעדמאן) ע\"ה",
        "en": "Matzeiva: Sarah Hollender (Friedman) a\"h"
      }
    },
    {
      "src": "./photos/hollender-vintage-family.jpg",
      "title": {
        "yi": "אלטע משפחה בילד, ר' געציל און שרה האללענדער מיט זייערע זין (ר' יעקב זלמן איז דער ערשטער יונגל פון רעכטס)",
        "en": "Vintage family photo, R' Getzil & Sarah Hollender with their sons (R' Yaakov Zalman is the first boy from the right)"
      }
    }
  ],
  "getzil-hollender": [
    {
      "src": "./photos/matzeiva-getzil-hollender.jpg",
      "title": {
        "yi": "מצבה: ר' אליקים צבי (געציל) האללענדער",
        "en": "Matzeiva: R' Elyakim Tzvi (Getzil) Hollender"
      },
      "sub": {
        "yi": "קרית יואל (#1732), כ\"א כסלו תשנ\"ז",
        "en": "Kiryas Yoel (#1732), 21 Kislev 5757"
      }
    },
    {
      "src": "./photos/hollender-vintage-family.jpg",
      "title": {
        "yi": "אלטע משפחה בילד, ר' געציל און שרה האללענדער מיט זייערע זין (ר' יעקב זלמן איז דער ערשטער יונגל פון רעכטס)",
        "en": "Vintage family photo, R' Getzil & Sarah Hollender with their sons (R' Yaakov Zalman is the first boy from the right)"
      }
    }
  ],
  "yaakov-zalman-hollender": [
    {
      "src": "./photos/hollender-vintage-wedding.jpg",
      "title": {
        "yi": "חתונה בילד, ר' יעקב זלמן און פרומעט האללענדער",
        "en": "Wedding photo, R' Yaakov Zalman & Frimet Hollender"
      }
    },
    {
      "src": "./photos/hollender-vintage-family.jpg",
      "title": {
        "yi": "אלטע משפחה בילד, ר' געציל און שרה האללענדער מיט זייערע זין (ר' יעקב זלמן איז דער ערשטער יונגל פון רעכטס)",
        "en": "Vintage family photo, R' Getzil & Sarah Hollender with their sons (R' Yaakov Zalman is the first boy from the right)"
      }
    }
  ],
  "buczacz-rav": [
    {
      "src": "./photos/buczacz-great-synagogue.jpg",
      "title": {
        "yi": "די גרויסע שול אין בוטשאטש (פאר דער מלחמה)",
        "en": "The Great Synagogue of Buczacz (pre-war)"
      },
      "sub": {
        "yi": "וויקימעדיא, רשות הרבים",
        "en": "Wikimedia Commons, Public Domain"
      }
    },
    {
      "src": "./photos/eshel-avraham-1906-title.jpg",
      "title": {
        "yi": "שער-בלאט: ספר אשל אברהם (בוטשאטש, תרס\"ו / 1906)",
        "en": "Title page: Eshel Avraham (Buczacz, 1906)"
      },
      "sub": {
        "yi": "HebrewBooks #14125",
        "en": "HebrewBooks #14125"
      }
    },
    {
      "src": "./photos/daas-kedoshim-1871-title.jpg",
      "title": {
        "yi": "שער-בלאט: ספר דעת קדושים (לעמבערג, תרל\"א / 1871)",
        "en": "Title page: Da'as Kedoshim (Lemberg, 1871)"
      },
      "sub": {
        "yi": "HebrewBooks #37192",
        "en": "HebrewBooks #37192"
      }
    }
  ],
  "h8a": [
    {
      "src": "./photos/yosher-divrei-emes-1905-title.jpg",
      "title": {
        "yi": "שער-בלאט: יושר דברי אמת און נזירת שמשון (מונקאטש, 1905)",
        "en": "Title page: Yosher Divrei Emes & Neziros Shimshon (Munkacs, 1905)"
      },
      "sub": {
        "yi": "HebrewBooks #46809",
        "en": "HebrewBooks #46809"
      }
    }
  ],
  "h8b": [
    {
      "src": "./photos/tosafos-yom-tov-1615-title.png",
      "title": {
        "yi": "ערשטע דרוק: תוספות יום טוב (פראג, שע\"ה / 1615)",
        "en": "First edition: Tosafos Yom Tov (Prague, 1615)"
      },
      "sub": {
        "yi": "וויקימעדיא, רשות הרבים",
        "en": "Wikimedia Commons, Public Domain"
      }
    }
  ],
  "h8e": [
    {
      "src": "./photos/noda-biyehuda-portrait.jpg",
      "title": {
        "yi": "הגה\"ק בעל נודע ביהודה (ר' יחזקאל לנדא זצ\"ל)",
        "en": "The Noda BiYehuda (R' Yechezkel Landau zt\"l)"
      },
      "sub": {
        "yi": "היסטארישע גראווירונג פון 18טן יארהונדערט, וויקימעדיא",
        "en": "Authentic 18th-century engraving, Wikimedia Commons"
      }
    }
  ],
  "yisrael-moshe-hollender": [
    {
      "src": "./photos/matzeiva-getzil-hollender.jpg",
      "title": {
        "yi": "מצבה: ר' אליקים צבי (געציל) האללענדער ז\"ל",
        "en": "Matzeiva: R' Elyakim Tzvi (Getzil) Hollender z\"l"
      },
      "sub": {
        "yi": "קרית יואל (#1732), כ\"א כסלו תשנ\"ז, מיט די הזכרה פאר די עלטערן און זיידעס אונטן",
        "en": "Kiryas Yoel (#1732), 21 Kislev 5757, with the memorial for his parents and grandparents at the bottom"
      }
    }
  ],
  "h_yz0": [
    {
      "src": "./photos/matzeiva-getzil-hollender.jpg",
      "title": {
        "yi": "מצבה: ר' אליקים צבי (געציל) האללענדער ז\"ל",
        "en": "Matzeiva: R' Elyakim Tzvi (Getzil) Hollender z\"l"
      },
      "sub": {
        "yi": "קרית יואל (#1732), כ\"א כסלו תשנ\"ז, מיט די הזכרה פאר די עלטערן און זיידעס אונטן",
        "en": "Kiryas Yoel (#1732), 21 Kislev 5757, with the memorial for his parents and grandparents at the bottom"
      }
    }
  ],
  "h_am": [
    {
      "src": "./photos/matzeiva-getzil-hollender.jpg",
      "title": {
        "yi": "מצבה: ר' אליקים צבי (געציל) האללענדער ז\"ל",
        "en": "Matzeiva: R' Elyakim Tzvi (Getzil) Hollender z\"l"
      },
      "sub": {
        "yi": "קרית יואל (#1732), כ\"א כסלו תשנ\"ז, מיט די הזכרה פאר די עלטערן און זיידעס אונטן",
        "en": "Kiryas Yoel (#1732), 21 Kislev 5757, with the memorial for his parents and grandparents at the bottom"
      }
    }
  ],
  "z4a": [
    {
      "src": "./photos/matzeiva-chaim-zafir-184.jpg",
      "title": {
        "yi": "מצבה: ר' חיים זאפיר ז\"ל",
        "en": "Matzeiva: R' Chaim Zafir z\"l"
      },
      "sub": {
        "yi": "קרית יואל (#184), כ\"א סיון תשס\"ד",
        "en": "Kiryas Yoel (#184), 21 Sivan 5764"
      }
    }
  ],
  "z4b": [
    {
      "src": "./photos/matzeiva-chaya-sarah-zafir-784.jpg",
      "title": {
        "yi": "מצבה: באבא חיה שרה זאפיר ע\"ה",
        "en": "Matzeiva: Baba Chaya Sarah Zafir a\"h"
      },
      "sub": {
        "yi": "קרית יואל (#784), כ\"ח כסלו תשס\"ב",
        "en": "Kiryas Yoel (#784), 28 Kislev 5762"
      }
    }
  ],
  "z5a": [
    {
      "src": "./photos/eimer-bnei-brak-matzeivos.jpg",
      "title": {
        "yi": "מצבות: ר' יהושע ז\"ל און אסתר יענטא איימער ע\"ה",
        "en": "Matzeivos: R' Shia z\"l & Esther Yenta Eimer a\"h"
      },
      "sub": {
        "yi": "בני ברק",
        "en": "Bnei Brak"
      }
    }
  ],
  "z5b": [
    {
      "src": "./photos/eimer-bnei-brak-matzeivos.jpg",
      "title": {
        "yi": "מצבות: ר' יהושע ז\"ל און אסתר יענטא איימער ע\"ה",
        "en": "Matzeivos: R' Shia z\"l & Esther Yenta Eimer a\"h"
      },
      "sub": {
        "yi": "בני ברק",
        "en": "Bnei Brak"
      }
    }
  ],
  "z6a": [
    {
      "src": "./photos/eimer-bnei-brak-matzeivos.jpg",
      "title": {
        "yi": "מצבות: ר' יהושע ז\"ל און אסתר יענטא איימער ע\"ה",
        "en": "Matzeivos: R' Shia z\"l & Esther Yenta Eimer a\"h"
      },
      "sub": {
        "yi": "בני ברק",
        "en": "Bnei Brak"
      }
    }
  ],
  "z6a2": [
    {
      "src": "./photos/eimer-bnei-brak-matzeivos.jpg",
      "title": {
        "yi": "מצבות: ר' יהושע ז\"ל און אסתר יענטא איימער ע\"ה",
        "en": "Matzeivos: R' Shia z\"l & Esther Yenta Eimer a\"h"
      },
      "sub": {
        "yi": "בני ברק",
        "en": "Bnei Brak"
      }
    }
  ],
  "z6b": [
    {
      "src": "./photos/eimer-bnei-brak-matzeivos.jpg",
      "title": {
        "yi": "מצבות: ר' יהושע ז\"ל און אסתר יענטא איימער ע\"ה",
        "en": "Matzeivos: R' Shia z\"l & Esther Yenta Eimer a\"h"
      },
      "sub": {
        "yi": "בני ברק",
        "en": "Bnei Brak"
      }
    }
  ],
  "z6b2": [
    {
      "src": "./photos/eimer-bnei-brak-matzeivos.jpg",
      "title": {
        "yi": "מצבות: ר' יהושע ז\"ל און אסתר יענטא איימער ע\"ה",
        "en": "Matzeivos: R' Shia z\"l & Esther Yenta Eimer a\"h"
      },
      "sub": {
        "yi": "בני ברק",
        "en": "Bnei Brak"
      }
    }
  ],
  "shia-eimer": [
    {
      "src": "./photos/eimer-bnei-brak-matzeivos.jpg",
      "title": {
        "yi": "מצבות: ר' יהושע ז\"ל און אסתר יענטא איימער ע\"ה",
        "en": "Matzeivos: R' Shia z\"l & Esther Yenta Eimer a\"h"
      },
      "sub": {
        "yi": "בני ברק",
        "en": "Bnei Brak"
      }
    }
  ],
  "esther-yenta-eimer": [
    {
      "src": "./photos/eimer-bnei-brak-matzeivos.jpg",
      "title": {
        "yi": "מצבות: ר' יהושע ז\"ל און אסתר יענטא איימער ע\"ה",
        "en": "Matzeivos: R' Shia z\"l & Esther Yenta Eimer a\"h"
      },
      "sub": {
        "yi": "בני ברק",
        "en": "Bnei Brak"
      }
    },
    {
      "src": "./photos/esther-yenta-eimer-wedding.jpg",
      "title": {
        "yi": "חתונה בילד מיט אסתר יענטא איימער ע\"ה",
        "en": "Vintage wedding photo with Esther Yenta Eimer a\"h"
      },
      "sub": {
        "yi": "אין צענטער מיט דער גאלדענער קייט, רעכטס פון דער כלה",
        "en": "Center with gold chain, right of the kallah"
      }
    }
  ],
  "chaim-zafir": [
    {
      "src": "./photos/matzeiva-chaim-zafir-184.jpg",
      "title": {
        "yi": "מצבה: ר' חיים זאפיר ז\"ל",
        "en": "Matzeiva: R' Chaim Zafir z\"l"
      },
      "sub": {
        "yi": "קרית יואל (#184), כ\"א סיון תשס\"ד",
        "en": "Kiryas Yoel (#184), 21 Sivan 5764"
      }
    }
  ],
  "chaya-sarah-zafir": [
    {
      "src": "./photos/matzeiva-chaya-sarah-zafir-784.jpg",
      "title": {
        "yi": "מצבה: באבא חיה שרה זאפיר ע\"ה",
        "en": "Matzeiva: Baba Chaya Sarah Zafir a\"h"
      },
      "sub": {
        "yi": "קרית יואל (#784), כ\"ח כסלו תשס\"ב",
        "en": "Kiryas Yoel (#784), 28 Kislev 5762"
      }
    }
  ],
};
  var NAME_LINKS = [
  [
    "sib-shia",
    [
      "טאטע יושע",
      "יושע",
      "Shia"
    ]
  ],
  [
    "yaakov-zalman-hollender",
    [
      "זיידע ר' יעקב זלמן האללענדער",
      "ר' יעקב זלמן האללענדער",
      "ר' יעקב זלמן",
      "Zeide R' Yaakov Zalman Hollender",
      "R' Yaakov Zalman Hollender",
      "R' Yaakov Zalman"
    ]
  ],
  [
    "frimet-hollender",
    [
      "פרומעט (ווייס)",
      "פרומעט האללענדער",
      "פרומעט",
      "Frimet (Weiss)",
      "Frimet Hollender",
      "Frimet"
    ]
  ],
  [
    "mordechai-hersh-weiss",
    [
      "ר' מרדכי צבי הכהן ווייס",
      "ר' מרדכי צבי (הערש) הכהן ווייס",
      "ר' מרדכי הערש ווייס",
      "ר' מרדכי הערש",
      "R' Mordechai Tzvi (Hersh) HaKohen Weiss",
      "R' Mordechai Tzvi (Hersh) Weiss",
      "R' Mordechai Hersh Weiss"
    ]
  ],
  [
    "breindel-leah-weiss",
    [
      "בריינדל לאה ווייס (גוטמאן)",
      "בריינדל לאה (גוטמאן)",
      "בריינדל לאה",
      "ברענדל לאה ווייס (גוטמאן)",
      "ברענדל לאה (גוטמאן)",
      "ברענדל לאה",
      "Breindel Leah Weiss (Guttman)",
      "Breindel Leah (Guttman)",
      "Breindel Leah",
      "Brandel Leah Weiss (Guttman)",
      "Brandel Leah (Guttman)",
      "Brandel Leah"
    ]
  ],
  [
    "h4b",
    [
      "ר' יוסף חיים ווייס",
      "ר' יוסף חיים הכהן ווייס",
      "R' Yosef Chaim Weiss",
      "R' Yosef Chaim HaKohen Weiss"
    ]
  ],
  [
    "h4b-g",
    [
      "ר' יצחק גוטמאן",
      "פרומעט גוטמאן",
      "פרומט גוטמאן",
      "R' Yitzchok Guttman",
      "Frimet Guttman"
    ]
  ],
  [
    "chana-faiga-hollender",
    [
      "באבע חנה פייגא האללענדער",
      "חנה פייגא האללענדער",
      "חנה פייגא",
      "חנה פיגא",
      "Bubby Chana Faiga Hollender",
      "Chana Faiga Hollender",
      "Chana Faiga"
    ]
  ],
  [
    "matisyahu-hollender",
    [
      "ר' מתתיהו דוב האללענדער",
      "מתתיהו דוב",
      "R' Matisyahu Dov Hollender",
      "Matisyahu Dov"
    ]
  ],
  [
    "getzil-hollender",
    [
      "ר' אליקים צבי (געציל)",
      "ר' געציל האללענדער",
      "ר' געציל",
      "געציל",
      "R' Elyakim Tzvi (Getzil)",
      "R' Getzil Hollender",
      "R' Getzil",
      "Getzil"
    ]
  ],
  [
    "sarah-hollender",
    [
      "שרה האללענדער",
      "שרה (פריעדמאן)",
      "Sarah Hollender",
      "Sarah (Friedman)"
    ]
  ],
  [
    "yisrael-moshe-hollender",
    [
      "ר' ישראל משה און אלטא מענצא גאלדא האללענדער",
      "ר' ישראל משה ואלטא מענצא גאלדא האללענדער",
      "ר' ישראל משה האללענדער",
      "ר' ישראל משה",
      "R' Yisrael Moshe & Alta Mentza Golda Hollender",
      "R' Yisrael Moshe Hollender",
      "R' Yisrael Moshe",
      "Alta Mentza Golda"
    ]
  ],
  [
    "h4",
    [
      "ר' מרדכי פריעדמאן",
      "גיטל (לאקס)",
      "גיטל לאקס",
      "R' Mordechai Friedman",
      "Gittel (Laks)",
      "Gittel Laks"
    ]
  ],
  [
    "avraham-david-laks",
    [
      "המקובל ר' אברהם דוד לאקס",
      "ר' אברהם דוד לאקס",
      "Mekubal R' Avraham David Laks",
      "R' Avraham David Laks"
    ]
  ],
  [
    "yisrael-dov-laks",
    [
      "ר' ישראל דוב לאקס",
      "R' Yisrael Dov Laks"
    ]
  ],
  [
    "buczacz-rav",
    [
      "דעם בוטשאטשער רב",
      "דער בוטשאטשער רב",
      "בוטשאטשער רב",
      "the Buczacz Rav",
      "The Buczacz Rav",
      "Buczacz Rav"
    ]
  ],
  [
    "dovid-dov-zafir",
    [
      "ר' דוד דוב זאפיר",
      "ר' דוד דוב",
      "R' Dovid Dov Zafir",
      "R' Dovid Dov"
    ]
  ],
  [
    "rivkah-zafir",
    [
      "חיה רבקה (איימער)",
      "חיה רבקה זאפיר",
      "Chaya Rivkah (Eimer)",
      "Chaya Rivkah Zafir",
      "רבקה (איימער)",
      "רבקה זאפיר",
      "Rivkah (Eimer)",
      "Rivkah Zafir"
    ]
  ],
  [
    "chaim-zafir",
    [
      "ר' חיים זאפיר",
      "R' Chaim Zafir"
    ]
  ],
  [
    "chaya-sarah-zafir",
    [
      "באבא חיה שרה זאפיר",
      "באבא חיה שרה",
      "חיה שרה זאפיר",
      "Baba Chaya Sarah Zafir",
      "Baba Chaya Sarah",
      "Chaya Sarah Zafir"
    ]
  ],
  [
    "shia-eimer",
    [
      "ר' יהושע איימער",
      "R' Shia Eimer"
    ]
  ],
  [
    "esther-yenta-eimer",
    [
      "אסתר יענטא איימער",
      "אסתר יענטא (שטיינבערגער)",
      "Esther Yenta Eimer",
      "Esther Yenta (Steinberger)"
    ]
  ],
];
  // Same-person ids that are not caught by canon() (avatar-only ids)
  var LINK_ALIAS = {};
  function linkCanon(id) { return LINK_ALIAS[id] || canon(id); }
  // Search: keep the old couple entry's words (Monsey, "Parents") on Shia's entry without renaming it
  function searchKey(id) { return canon(id); }
  var OPEN_CACHE = {};
  function linkOpens(id) {
    if (OPEN_CACHE[id] != null) return OPEN_CACHE[id];
    var p = person(id), s = sibling(id), n = chainNodes[id], ok = false;
    if (p || s || EXTRA_PEOPLE[id]) ok = true;
    else if (n) ok = !!(n.detail || (n.person && person(n.person)));
    OPEN_CACHE[id] = ok;
    return ok;
  }
  function linkExcluded(id, excludeId) {
    if (!excludeId) return false;
    var a = linkCanon(id), list = [].concat(excludeId);
    for (var i = 0; i < list.length; i++) if (list[i] && linkCanon(list[i]) === a) return true;
    return false;
  }
  // Couple cards: a pop-up never links to the card of one of its own halves either way? (kept simple: only the same card)
  function linkPeople(text, excludeId, tag) {
    text = String(text == null ? "" : text);
    var idx = nameIndex(), out = "", i = 0;
    while (i < text.length) {
      var hit = null, hitLen = 0, hitId = null;
      if (i === 0 || !isWordChar(text[i - 1])) {
        for (var k = 0; k < idx.length; k++) {
          var e = idx[k], ph = e.ph;
          if (!sameChars(text, i, ph)) continue;
          var after = text[i + ph.length];
          if (isWordChar(after) && after !== "'" && after !== "’") continue;
          var id = linkCanon(e.id);
          if (e.fix) { var fx = e.fix(text, i, i + ph.length); if (fx === "skip") { hit = "self"; hitLen = ph.length; break; } id = fx || id; }
          if (!linkOpens(id)) continue;
          if (linkExcluded(id, excludeId)) {
            // the name belongs to the person being viewed: leave it as plain text, and don't fall back to a shorter pattern inside it
            hit = "self"; hitLen = ph.length; break;
          }
          hit = e; hitLen = ph.length; hitId = id; break;
        }
      }
      if (hit === "self") { out += esc(text.substr(i, hitLen)); i += hitLen; }
      else if (hit) {
        var label = esc(text.substr(i, hitLen));
        out += tag === "span"
          ? '<span class="plink inline-person" role="link" tabindex="0" data-open="' + esc(hitId) + '">' + label + "</span>"
          : '<button type="button" class="plink inline-person" data-open="' + esc(hitId) + '">' + label + "</button>";
        i += hitLen;
      } else { out += esc(text[i]); i++; }
    }
    return out;
  }
  function normApos(c) { return (c === "’" || c === "׳") ? "'" : c; }
  function sameChars(text, i, ph) {
    if (i + ph.length > text.length) return false;
    for (var j = 0; j < ph.length; j++) if (normApos(text[i + j]) !== normApos(ph[j])) return false;
    return true;
  }
  // Context rules for names shared by two people on the site
  function yaakovZalmanFix(text, a, b) {
    var before = text.slice(Math.max(0, a - 30), a), after = text.slice(b, b + 20);
    if (/(^|\s)(ben|בן)\s+$/.test(before)) return "h_yz0";
    if (/^\s+of Rahov/.test(after) || /^\s+פון ראחאוו/.test(after)) return "h_yz0";
    if (/generations back to\s+$/.test(before) || /דורות ביז\s+$/.test(before)) return "h_yz0";
    return null;
  }
  function frimetFix(text, a, b) {
    var before = text.slice(Math.max(0, a - 20), a);
    if (/Roza\s+$|ראזא\s+$/.test(before)) return "yosef-greenbaum";
    if (/mother's name\s+$|שם אמה\s+$/.test(before)) return "h4b-g";
    return null;
  }
  function mordechaiTzviFix(text, a, b) {
    var after = text.slice(b, b + 30);
    if (/^,\s*R' Avraham David Laks|^,\s*ר' אברהם דוד לאקס/.test(after)) return "h5b";
    return null;
  }
  function yisraelMosheFix(text, a, b) {
    var before = text.slice(Math.max(0, a - 40), a), after = text.slice(b, b + 16);
    if (/^\s+Hollender|^\s+האללענדער/.test(after)) return null;
    if (/(Steinberger|שטיינבערגער)\s+(ben|בן)\s+$/.test(before)) return "z6b";
    if (/(Avraham Tzvi|אברהם צבי)\s+(ben|בן)\s+$/.test(before)) return "z6b";
    return null;
  }
  function sarahHollenderFix(text, a, b) {
    var before = text.slice(Math.max(0, a - 30), a);
    if (/great-granddaughter\s+$/.test(before) || /אור-אייניקל\s+$/.test(before)) return "sib-sarah";
    return null;
  }
  function chanaFeigaYiFix(text, a, b) {
    var before = text.slice(Math.max(0, a - 30), a), after = text.slice(b, b + 14);
    if (/^\s+האללענדער/.test(after)) return "chana-faiga-hollender";
    if (/עלטער-באבע\s+$/.test(before)) return "z4b";
    if (/אליעזר זאב און\s+$/.test(before)) return "z4b";
    if (/^\s+איז געבוירן/.test(after)) return "z4b";
    return null;
  }
  var LINK_FIX = {};
  ["R' Yaakov Zalman Hollender", "R' Yaakov Zalman", "ר' יעקב זלמן האללענדער", "ר' יעקב זלמן"].forEach(function (p) { LINK_FIX[p] = yaakovZalmanFix; });
  ["Frimet", "פרומעט"].forEach(function (p) { LINK_FIX[p] = frimetFix; });
  LINK_FIX["R' Mordechai Tzvi"] = mordechaiTzviFix;
  ["R' Yisrael Moshe", "ר' ישראל משה"].forEach(function (p) { LINK_FIX[p] = yisraelMosheFix; });
  ["Sarah Hollender", "שרה האללענדער"].forEach(function (p) { LINK_FIX[p] = sarahHollenderFix; });
  LINK_FIX["חנה פייגא"] = chanaFeigaYiFix;
  LINK_FIX["Chana Feiga"] = function () { return "z4b"; };
  var EXTRA_PEOPLE = {};
  var EXTRA_NAME_LINKS = [
  [
    "h7b",
    [
      "R' Asher Anschel z\"l",
      "R' Asher Anschel",
      "ר' אשר אנשיל ז\"ל",
      "ר' אשר אנשיל"
    ]
  ],
  [
    "h7c",
    [
      "R' Nosson Nota Kara of Buczacz",
      "R' Nosson Nota Kara",
      "Neta Sha'ashuim",
      "ר' נתן נטע קרא מבוטשאטש",
      "ר' נתן נטע קרא",
      "נטע שעשועים"
    ]
  ]
];
  LINK_FIX["Shia"] = function (text, a, b) { if (/^\s+Heshil/.test(text.slice(b, b + 14))) return "_skip_"; return null; };
  var NAME_INDEX = null;
  function nameIndex() {
    if (NAME_INDEX) return NAME_INDEX;
    var arr = [];
    NAME_LINKS.forEach(function (e) { e[1].forEach(function (ph) { arr.push({ id: e[0], ph: ph }); }); });
    EXTRA_NAME_LINKS.forEach(function (e) { e[1].forEach(function (ph) { arr.push({ id: e[0], ph: ph }); }); });
    arr.forEach(function (x) { if (LINK_FIX[x.ph]) x.fix = LINK_FIX[x.ph]; });
    arr.sort(function (a, b) { return b.ph.length - a.ph.length; });
    NAME_INDEX = arr;
    return arr;
  }
  function isWordChar(c) { return !!c && /[A-Za-z0-9֐-׿]/.test(c); }
  function linkable(id) { return !!(person(id) || sibling(id) || chainNodes[id] || AVATARS[id] || EXTRA_PEOPLE[id]); }
  function personLinks(text, excludeId) { return linkPeople(text, excludeId, "span"); }

  var GALLERY_PEOPLE = {
    "chaim-zafir.jpg": ["chaim-zafir", "chaya-sarah-zafir"],
    "esther-yenta-eimer-portrait.jpg": ["esther-yenta-eimer"],
    "esther-yenta-eimer-wedding.jpg": ["esther-yenta-eimer", "shia-eimer"],
    "matzeiva-chaya-sarah-zafir-784.jpg": ["chaya-sarah-zafir", "z4b"],
    "matzeiva-getzil-hollender.jpg": ["getzil-hollender", "yisrael-moshe-hollender", "h_yz0", "h_am"],
    "matzeiva-chaim-zafir-184.jpg": ["chaim-zafir", "z4a"],
    "matzeiva-sarah-hollender-1211.jpg": ["sarah-hollender"],
    "matzeiva-laks-1793.jpg": ["avraham-david-laks"],
    "matzeiva-mordechai-tzvi-weiss.jpg": ["mordechai-hersh-weiss"],
    "matzeiva-breindel-leah-weiss.jpg": ["breindel-leah-weiss"],
    "hollender-vintage-wedding.jpg": ["yaakov-zalman-hollender"],
    "hollender-vintage-family.jpg": ["getzil-hollender", "sarah-hollender", "yaakov-zalman-hollender"]
  };

  // document scans on the matching cards
  (POPUP_PHOTOS["mordechai-hersh-weiss"] = POPUP_PHOTOS["mordechai-hersh-weiss"] || []).push({"src": "./photos/doc-obit-mordechai-hersh-weiss-1.jpg", "title": {"yi": "הספד אין דער אידישער צייטונג: ר' מרדכי הערש ווייס ז\"ל (אנהייב)", "en": "Yiddish Newspaper Hesped: R' Mordechai Hersh Weiss z\"l (beginning)"}, "sub": {"yi": "דער אנהייב פונעם הספד, מיטן קעפל \"הרה\"ח ר' מרדכי הערש ווייס ז\"ל\"", "en": "The beginning of the hesped, with the headline \"הרה\"ח ר' מרדכי הערש ווייס ז\"ל\""}}, {"src": "./photos/doc-obit-mordechai-hersh-weiss-2.jpg", "title": {"yi": "הספד אין דער אידישער צייטונג: ר' מרדכי הערש ווייס ז\"ל (המשך)", "en": "Yiddish Newspaper Hesped: R' Mordechai Hersh Weiss z\"l (continued)"}, "sub": {"yi": "דער המשך פונעם הספד, מיטן קעפל \"הרה\"ח ר' מרדכי הערש ווייס ז\"ל\"", "en": "The continuation of the hesped, with the headline \"הרה\"ח ר' מרדכי הערש ווייס ז\"ל\""}}, {"src": "./photos/yv-pot-ilonka-libe-friedmann.jpg", "title": {"yi": "יד ושם דף עד: אילאנקא ליבע פריעדמאן (ווייס) הי\"ד", "en": "Yad Vashem Page of Testimony: Ilonka Libe Friedmann (Weisz) הי\"ד"}, "sub": {"yi": "טאטע: יוסף חיים ווייס, מאן: זאלטאן פריעדמאן, געוואוינט אין בערצו, סאטמאר", "en": "Father: Yosef Chaim Weisz, husband: Zoltan Friedmann, lived in Bercu, Szatmar"}}, {"src": "./photos/yv-pot-agi-friedmann.jpg", "title": {"yi": "יד ושם דף עד: אגי פריעדמאן הי\"ד", "en": "Yad Vashem Page of Testimony: Agi Friedmann הי\"ד"}, "sub": {"yi": "טאכטער פון זאלטאן פריעדמאן, געבוירן 1936 אין בערצו, סאטמאר", "en": "Daughter of Zoltan Friedmann, born 1936 in Bercu, Szatmar"}}, {"src": "./photos/yv-pot-jenoke-friedmann.jpg", "title": {"yi": "יד ושם דף עד: יענאקע פריעדמאן הי\"ד", "en": "Yad Vashem Page of Testimony: Jenoke Friedmann הי\"ד"}, "sub": {"yi": "זון פון זאלטאן פריעדמאן, געבוירן 1937 אין בערצו, סאטמאר", "en": "Son of Zoltan Friedmann, born 1937 in Bercu, Szatmar"}}, {"src": "./photos/yv-pot-zsuzsika-friedmann.jpg", "title": {"yi": "יד ושם דף עד: זשוזשיקא פריעדמאן הי\"ד", "en": "Yad Vashem Page of Testimony: Zsuzsika Friedmann הי\"ד"}, "sub": {"yi": "טאכטער פון זאלטאן פריעדמאן, געבוירן 1940 אין בערצו, סאטמאר", "en": "Daughter of Zoltan Friedmann, born 1940 in Bercu, Szatmar"}}, {"src": "./photos/yv-pot-jozsika-friedmann.jpg", "title": {"yi": "יד ושם דף עד: יאזשיקא פריעדמאן הי\"ד", "en": "Yad Vashem Page of Testimony: Jozsika Friedmann הי\"ד"}, "sub": {"yi": "זון פון זאלטאן פריעדמאן, געבוירן 1942 אין בערצו, סאטמאר", "en": "Son of Zoltan Friedmann, born 1942 in Bercu, Szatmar"}});
  (POPUP_PHOTOS["h4b"] = POPUP_PHOTOS["h4b"] || []).push({"src": "./photos/doc-obit-mordechai-hersh-weiss-1.jpg", "title": {"yi": "הספד אין דער אידישער צייטונג: ר' מרדכי הערש ווייס ז\"ל (אנהייב)", "en": "Yiddish Newspaper Hesped: R' Mordechai Hersh Weiss z\"l (beginning)"}, "sub": {"yi": "דער אנהייב פונעם הספד, מיטן קעפל \"הרה\"ח ר' מרדכי הערש ווייס ז\"ל\"", "en": "The beginning of the hesped, with the headline \"הרה\"ח ר' מרדכי הערש ווייס ז\"ל\""}}, {"src": "./photos/doc-obit-mordechai-hersh-weiss-2.jpg", "title": {"yi": "הספד אין דער אידישער צייטונג: ר' מרדכי הערש ווייס ז\"ל (המשך)", "en": "Yiddish Newspaper Hesped: R' Mordechai Hersh Weiss z\"l (continued)"}, "sub": {"yi": "דער המשך פונעם הספד, מיטן קעפל \"הרה\"ח ר' מרדכי הערש ווייס ז\"ל\"", "en": "The continuation of the hesped, with the headline \"הרה\"ח ר' מרדכי הערש ווייס ז\"ל\""}}, {"src": "./photos/yv-pot-ilonka-libe-friedmann.jpg", "title": {"yi": "יד ושם דף עד: אילאנקא ליבע פריעדמאן (ווייס) הי\"ד", "en": "Yad Vashem Page of Testimony: Ilonka Libe Friedmann (Weisz) הי\"ד"}, "sub": {"yi": "טאטע: יוסף חיים ווייס, מאן: זאלטאן פריעדמאן, געוואוינט אין בערצו, סאטמאר", "en": "Father: Yosef Chaim Weisz, husband: Zoltan Friedmann, lived in Bercu, Szatmar"}}, {"src": "./photos/yv-pot-agi-friedmann.jpg", "title": {"yi": "יד ושם דף עד: אגי פריעדמאן הי\"ד", "en": "Yad Vashem Page of Testimony: Agi Friedmann הי\"ד"}, "sub": {"yi": "טאכטער פון זאלטאן פריעדמאן, געבוירן 1936 אין בערצו, סאטמאר", "en": "Daughter of Zoltan Friedmann, born 1936 in Bercu, Szatmar"}}, {"src": "./photos/yv-pot-jenoke-friedmann.jpg", "title": {"yi": "יד ושם דף עד: יענאקע פריעדמאן הי\"ד", "en": "Yad Vashem Page of Testimony: Jenoke Friedmann הי\"ד"}, "sub": {"yi": "זון פון זאלטאן פריעדמאן, געבוירן 1937 אין בערצו, סאטמאר", "en": "Son of Zoltan Friedmann, born 1937 in Bercu, Szatmar"}}, {"src": "./photos/yv-pot-zsuzsika-friedmann.jpg", "title": {"yi": "יד ושם דף עד: זשוזשיקא פריעדמאן הי\"ד", "en": "Yad Vashem Page of Testimony: Zsuzsika Friedmann הי\"ד"}, "sub": {"yi": "טאכטער פון זאלטאן פריעדמאן, געבוירן 1940 אין בערצו, סאטמאר", "en": "Daughter of Zoltan Friedmann, born 1940 in Bercu, Szatmar"}}, {"src": "./photos/yv-pot-jozsika-friedmann.jpg", "title": {"yi": "יד ושם דף עד: יאזשיקא פריעדמאן הי\"ד", "en": "Yad Vashem Page of Testimony: Jozsika Friedmann הי\"ד"}, "sub": {"yi": "זון פון זאלטאן פריעדמאן, געבוירן 1942 אין בערצו, סאטמאר", "en": "Son of Zoltan Friedmann, born 1942 in Bercu, Szatmar"}});
  (POPUP_PHOTOS["z5b"] = POPUP_PHOTOS["z5b"] || []).push({"src": "./photos/yv-pot-adolf-avraham-tzvi-steinberger.jpg", "title": {"yi": "יד ושם דף עד: אברהם צבי (אדאלף) שטיינבערגער הי\"ד", "en": "Yad Vashem Page of Testimony: Avraham Tzvi (Adolf) Steinberger הי\"ד"}, "sub": {"yi": "געבוירן 1877 אין נירבאטאר, איינגעגעבן דורך זיין זון ישראל משה", "en": "Born 1877 in Nyirbator, submitted by his son Yisrael Moshe"}}, {"src": "./photos/yv-sefer-avraham-tzvi-steinberger.jpg", "title": {"yi": "יד ושם, א ספר זייט: ר' אברהם צבי ב\"ר ישראל משה און מרת רבקה ב\"ר זאב דוב הי\"ד", "en": "Yad Vashem, sefer page: R' Avraham Tzvi b\"r Yisrael Moshe and Mrs. Rivkah b\"r Zev Dov הי\"ד"}, "sub": {"yi": "א זכרון זייט אינעם ספר, איינגעגעבן דורך ה\"ר שלמה שטיינבערגער", "en": "A memorial page in the sefer, dedicated by R' Shlomo Steinberger"}}, {"src": "./photos/yv-pot-rivka-schwartz-steinberger-1.jpg", "title": {"yi": "יד ושם דף עד: רבקה (שווארץ) שטיינבערגער הי\"ד", "en": "Yad Vashem Page of Testimony: Rivka (Schwartz) Steinberger הי\"ד"}, "sub": {"yi": "דף עד נומער 1 פאר רבקה שטיינבערגער", "en": "Page of Testimony no. 1 for Rivka Steinberger"}}, {"src": "./photos/yv-pot-rivka-schwartz-steinberger-2.jpg", "title": {"yi": "יד ושם דף עד: רבקה (שווארץ) שטיינבערגער הי\"ד (צווייטער דף)", "en": "Yad Vashem Page of Testimony: Rivka (Schwartz) Steinberger הי\"ד (second page)"}, "sub": {"yi": "דף עד נומער 2 פאר רבקה שטיינבערגער", "en": "Page of Testimony no. 2 for Rivka Steinberger"}}, {"src": "./photos/yv-pot-wolf-zeev-steinberger.jpg", "title": {"yi": "יד ושם דף עד: זאב (וואלף) שטיינבערגער הי\"ד", "en": "Yad Vashem Page of Testimony: Wolf Zeev Steinberger הי\"ד"}, "sub": {"yi": "א ברודער פון ר' אברהם צבי שטיינבערגער", "en": "A brother of R' Avraham Tzvi Steinberger"}}, {"src": "./photos/yv-pot-schlomo-steinberger.jpg", "title": {"yi": "יד ושם דף עד: שלמה שטיינבערגער הי\"ד", "en": "Yad Vashem Page of Testimony: Schlomo Steinberger הי\"ד"}, "sub": {"yi": "א ברודער פון ר' אברהם צבי שטיינבערגער", "en": "A brother of R' Avraham Tzvi Steinberger"}}, {"src": "./photos/yv-pot-bencijon-steinberger.jpg", "title": {"yi": "יד ושם דף עד: בן ציון שטיינבערגער הי\"ד", "en": "Yad Vashem Page of Testimony: Bencijon Steinberger הי\"ד"}, "sub": {"yi": "געבוירן 1925 אין נירבאטאר", "en": "Born 1925 in Nyirbator"}}, {"src": "./photos/yv-pot-samu-shmuel-tzvi-schwarz.jpg", "title": {"yi": "יד ושם דף עד: שמואל צבי (שאמו) שווארץ הי\"ד", "en": "Yad Vashem Page of Testimony: Samu Shmuel Tzvi Schwarz הי\"ד"}, "sub": {"yi": "א ברודער פון רבקה (שווארץ) שטיינבערגער", "en": "A brother of Rivkah (Schwartz) Steinberger"}}, {"src": "./photos/yv-pot-serena-schwarz.jpg", "title": {"yi": "יד ושם דף עד: סערענא שווארץ הי\"ד", "en": "Yad Vashem Page of Testimony: Serena Schwarz הי\"ד"}, "sub": {"yi": "די ווייב פון שמואל צבי (שאמו) שווארץ, געבוירן 1892 אין נירבאטאר", "en": "Wife of Samu Shmuel Tzvi Schwarz, born 1892 in Nyirbator"}}, {"src": "./photos/yv-pot-chaim-schwarz.jpg", "title": {"yi": "יד ושם דף עד: חיים שווארץ הי\"ד", "en": "Yad Vashem Page of Testimony: Chaim Schwarz הי\"ד"}, "sub": {"yi": "פון דער שווארץ משפחה אין נירבאטאר", "en": "Of the Schwarz family of Nyirbator"}}, {"src": "./photos/yv-pot-aizik-leib-schwarz.jpg", "title": {"yi": "יד ושם דף עד: אייזיק לייב שווארץ הי\"ד", "en": "Yad Vashem Page of Testimony: Aizik Leib Schwarz הי\"ד"}, "sub": {"yi": "פון דער שווארץ משפחה אין נירבאטאר", "en": "Of the Schwarz family of Nyirbator"}}, {"src": "./photos/yv-pot-lipa-schwarz.jpg", "title": {"yi": "יד ושם דף עד: ליפא שווארץ הי\"ד", "en": "Yad Vashem Page of Testimony: Lipa Schwarz הי\"ד"}, "sub": {"yi": "פון דער שווארץ משפחה אין נירבאטאר", "en": "Of the Schwarz family of Nyirbator"}}, {"src": "./photos/yv-pot-frieda-schwarz.jpg", "title": {"yi": "יד ושם דף עד: פרידא שווארץ הי\"ד", "en": "Yad Vashem Page of Testimony: Frieda Schwarz הי\"ד"}, "sub": {"yi": "פון דער שווארץ משפחה אין נירבאטאר", "en": "Of the Schwarz family of Nyirbator"}});
  (POPUP_PHOTOS["z6b"] = POPUP_PHOTOS["z6b"] || []).push({"src": "./photos/yv-pot-adolf-avraham-tzvi-steinberger.jpg", "title": {"yi": "יד ושם דף עד: אברהם צבי (אדאלף) שטיינבערגער הי\"ד", "en": "Yad Vashem Page of Testimony: Avraham Tzvi (Adolf) Steinberger הי\"ד"}, "sub": {"yi": "געבוירן 1877 אין נירבאטאר, איינגעגעבן דורך זיין זון ישראל משה", "en": "Born 1877 in Nyirbator, submitted by his son Yisrael Moshe"}}, {"src": "./photos/yv-sefer-avraham-tzvi-steinberger.jpg", "title": {"yi": "יד ושם, א ספר זייט: ר' אברהם צבי ב\"ר ישראל משה און מרת רבקה ב\"ר זאב דוב הי\"ד", "en": "Yad Vashem, sefer page: R' Avraham Tzvi b\"r Yisrael Moshe and Mrs. Rivkah b\"r Zev Dov הי\"ד"}, "sub": {"yi": "א זכרון זייט אינעם ספר, איינגעגעבן דורך ה\"ר שלמה שטיינבערגער", "en": "A memorial page in the sefer, dedicated by R' Shlomo Steinberger"}}, {"src": "./photos/yv-pot-wolf-zeev-steinberger.jpg", "title": {"yi": "יד ושם דף עד: זאב (וואלף) שטיינבערגער הי\"ד", "en": "Yad Vashem Page of Testimony: Wolf Zeev Steinberger הי\"ד"}, "sub": {"yi": "א ברודער פון ר' אברהם צבי שטיינבערגער", "en": "A brother of R' Avraham Tzvi Steinberger"}}, {"src": "./photos/yv-pot-schlomo-steinberger.jpg", "title": {"yi": "יד ושם דף עד: שלמה שטיינבערגער הי\"ד", "en": "Yad Vashem Page of Testimony: Schlomo Steinberger הי\"ד"}, "sub": {"yi": "א ברודער פון ר' אברהם צבי שטיינבערגער", "en": "A brother of R' Avraham Tzvi Steinberger"}});
  (POPUP_PHOTOS["shia-eimer"] = POPUP_PHOTOS["shia-eimer"] || []).push({"src": "./photos/yv-pot-naftali-nandor-eimer.jpg", "title": {"yi": "יד ושם דף עד: נפתלי (נאנדאר) איימער הי\"ד", "en": "Yad Vashem Page of Testimony: Naftali (Nandor) Eimer הי\"ד"}, "sub": {"yi": "געבוירן 1920 אין מאטעסאלקא, טאטע: צבי, מאמע: פייגא", "en": "Born 1920 in Mateszalka, father: Tzvi, mother: Feiga"}}, {"src": "./photos/yv-pot-nandor-eimer.jpg", "title": {"yi": "יד ושם דף עד: נאנדאר איימער הי\"ד", "en": "Yad Vashem Page of Testimony: Nandor Eimer הי\"ד"}, "sub": {"yi": "דער צווייטער דף עד אויף דעם יד ושם רעקארד פון נפתלי (נאנדאר) איימער, געבוירן 1900 אין מאטעסאלקא, מאמע: פייגא", "en": "The second Page of Testimony on the Yad Vashem record of Naftali (Nandor) Eimer, born 1900 in Mateszalka, mother: Feiga"}}, {"src": "./photos/yv-sefer-tzvi-ester-eimer.jpg", "title": {"yi": "יד ושם, א ספר זייט: צבי איימער און אסתר (גינצלער) איימער הי\"ד", "en": "Yad Vashem, sefer page: Tzvi Eimer and Ester (Gintzler) Eimer הי\"ד"}, "sub": {"yi": "א זכרון זייט אינעם ספר: \"האשה מרת אסתר ע\"ה, ובעלה הו' צבי איימר הי\"ד\"", "en": "A memorial page in the sefer listing Ester and her husband Tzvi Eimer הי\"ד"}});
  (POPUP_PHOTOS["esther-yenta-eimer"] = POPUP_PHOTOS["esther-yenta-eimer"] || []).push({"src": "./photos/yv-pot-adolf-avraham-tzvi-steinberger.jpg", "title": {"yi": "יד ושם דף עד: אברהם צבי (אדאלף) שטיינבערגער הי\"ד", "en": "Yad Vashem Page of Testimony: Avraham Tzvi (Adolf) Steinberger הי\"ד"}, "sub": {"yi": "געבוירן 1877 אין נירבאטאר, איינגעגעבן דורך זיין זון ישראל משה", "en": "Born 1877 in Nyirbator, submitted by his son Yisrael Moshe"}}, {"src": "./photos/yv-sefer-avraham-tzvi-steinberger.jpg", "title": {"yi": "יד ושם, א ספר זייט: ר' אברהם צבי ב\"ר ישראל משה און מרת רבקה ב\"ר זאב דוב הי\"ד", "en": "Yad Vashem, sefer page: R' Avraham Tzvi b\"r Yisrael Moshe and Mrs. Rivkah b\"r Zev Dov הי\"ד"}, "sub": {"yi": "א זכרון זייט אינעם ספר, איינגעגעבן דורך ה\"ר שלמה שטיינבערגער", "en": "A memorial page in the sefer, dedicated by R' Shlomo Steinberger"}}, {"src": "./photos/yv-pot-rivka-schwartz-steinberger-1.jpg", "title": {"yi": "יד ושם דף עד: רבקה (שווארץ) שטיינבערגער הי\"ד", "en": "Yad Vashem Page of Testimony: Rivka (Schwartz) Steinberger הי\"ד"}, "sub": {"yi": "דף עד נומער 1 פאר רבקה שטיינבערגער", "en": "Page of Testimony no. 1 for Rivka Steinberger"}}, {"src": "./photos/yv-pot-rivka-schwartz-steinberger-2.jpg", "title": {"yi": "יד ושם דף עד: רבקה (שווארץ) שטיינבערגער הי\"ד (צווייטער דף)", "en": "Yad Vashem Page of Testimony: Rivka (Schwartz) Steinberger הי\"ד (second page)"}, "sub": {"yi": "דף עד נומער 2 פאר רבקה שטיינבערגער", "en": "Page of Testimony no. 2 for Rivka Steinberger"}}, {"src": "./photos/yv-pot-wolf-zeev-steinberger.jpg", "title": {"yi": "יד ושם דף עד: זאב (וואלף) שטיינבערגער הי\"ד", "en": "Yad Vashem Page of Testimony: Wolf Zeev Steinberger הי\"ד"}, "sub": {"yi": "א ברודער פון ר' אברהם צבי שטיינבערגער", "en": "A brother of R' Avraham Tzvi Steinberger"}}, {"src": "./photos/yv-pot-schlomo-steinberger.jpg", "title": {"yi": "יד ושם דף עד: שלמה שטיינבערגער הי\"ד", "en": "Yad Vashem Page of Testimony: Schlomo Steinberger הי\"ד"}, "sub": {"yi": "א ברודער פון ר' אברהם צבי שטיינבערגער", "en": "A brother of R' Avraham Tzvi Steinberger"}}, {"src": "./photos/yv-pot-bencijon-steinberger.jpg", "title": {"yi": "יד ושם דף עד: בן ציון שטיינבערגער הי\"ד", "en": "Yad Vashem Page of Testimony: Bencijon Steinberger הי\"ד"}, "sub": {"yi": "געבוירן 1925 אין נירבאטאר", "en": "Born 1925 in Nyirbator"}}, {"src": "./photos/yv-pot-samu-shmuel-tzvi-schwarz.jpg", "title": {"yi": "יד ושם דף עד: שמואל צבי (שאמו) שווארץ הי\"ד", "en": "Yad Vashem Page of Testimony: Samu Shmuel Tzvi Schwarz הי\"ד"}, "sub": {"yi": "א ברודער פון רבקה (שווארץ) שטיינבערגער", "en": "A brother of Rivkah (Schwartz) Steinberger"}}, {"src": "./photos/yv-pot-serena-schwarz.jpg", "title": {"yi": "יד ושם דף עד: סערענא שווארץ הי\"ד", "en": "Yad Vashem Page of Testimony: Serena Schwarz הי\"ד"}, "sub": {"yi": "די ווייב פון שמואל צבי (שאמו) שווארץ, געבוירן 1892 אין נירבאטאר", "en": "Wife of Samu Shmuel Tzvi Schwarz, born 1892 in Nyirbator"}}, {"src": "./photos/yv-pot-chaim-schwarz.jpg", "title": {"yi": "יד ושם דף עד: חיים שווארץ הי\"ד", "en": "Yad Vashem Page of Testimony: Chaim Schwarz הי\"ד"}, "sub": {"yi": "פון דער שווארץ משפחה אין נירבאטאר", "en": "Of the Schwarz family of Nyirbator"}}, {"src": "./photos/yv-pot-aizik-leib-schwarz.jpg", "title": {"yi": "יד ושם דף עד: אייזיק לייב שווארץ הי\"ד", "en": "Yad Vashem Page of Testimony: Aizik Leib Schwarz הי\"ד"}, "sub": {"yi": "פון דער שווארץ משפחה אין נירבאטאר", "en": "Of the Schwarz family of Nyirbator"}}, {"src": "./photos/yv-pot-lipa-schwarz.jpg", "title": {"yi": "יד ושם דף עד: ליפא שווארץ הי\"ד", "en": "Yad Vashem Page of Testimony: Lipa Schwarz הי\"ד"}, "sub": {"yi": "פון דער שווארץ משפחה אין נירבאטאר", "en": "Of the Schwarz family of Nyirbator"}}, {"src": "./photos/yv-pot-frieda-schwarz.jpg", "title": {"yi": "יד ושם דף עד: פרידא שווארץ הי\"ד", "en": "Yad Vashem Page of Testimony: Frieda Schwarz הי\"ד"}, "sub": {"yi": "פון דער שווארץ משפחה אין נירבאטאר", "en": "Of the Schwarz family of Nyirbator"}});
  (POPUP_PHOTOS["z6b2"] = POPUP_PHOTOS["z6b2"] || []).push({"src": "./photos/yv-pot-rivka-schwartz-steinberger-1.jpg", "title": {"yi": "יד ושם דף עד: רבקה (שווארץ) שטיינבערגער הי\"ד", "en": "Yad Vashem Page of Testimony: Rivka (Schwartz) Steinberger הי\"ד"}, "sub": {"yi": "דף עד נומער 1 פאר רבקה שטיינבערגער", "en": "Page of Testimony no. 1 for Rivka Steinberger"}}, {"src": "./photos/yv-pot-rivka-schwartz-steinberger-2.jpg", "title": {"yi": "יד ושם דף עד: רבקה (שווארץ) שטיינבערגער הי\"ד (צווייטער דף)", "en": "Yad Vashem Page of Testimony: Rivka (Schwartz) Steinberger הי\"ד (second page)"}, "sub": {"yi": "דף עד נומער 2 פאר רבקה שטיינבערגער", "en": "Page of Testimony no. 2 for Rivka Steinberger"}}, {"src": "./photos/yv-pot-samu-shmuel-tzvi-schwarz.jpg", "title": {"yi": "יד ושם דף עד: שמואל צבי (שאמו) שווארץ הי\"ד", "en": "Yad Vashem Page of Testimony: Samu Shmuel Tzvi Schwarz הי\"ד"}, "sub": {"yi": "א ברודער פון רבקה (שווארץ) שטיינבערגער", "en": "A brother of Rivkah (Schwartz) Steinberger"}}, {"src": "./photos/yv-pot-serena-schwarz.jpg", "title": {"yi": "יד ושם דף עד: סערענא שווארץ הי\"ד", "en": "Yad Vashem Page of Testimony: Serena Schwarz הי\"ד"}, "sub": {"yi": "די ווייב פון שמואל צבי (שאמו) שווארץ, געבוירן 1892 אין נירבאטאר", "en": "Wife of Samu Shmuel Tzvi Schwarz, born 1892 in Nyirbator"}}, {"src": "./photos/yv-pot-chaim-schwarz.jpg", "title": {"yi": "יד ושם דף עד: חיים שווארץ הי\"ד", "en": "Yad Vashem Page of Testimony: Chaim Schwarz הי\"ד"}, "sub": {"yi": "פון דער שווארץ משפחה אין נירבאטאר", "en": "Of the Schwarz family of Nyirbator"}}, {"src": "./photos/yv-pot-aizik-leib-schwarz.jpg", "title": {"yi": "יד ושם דף עד: אייזיק לייב שווארץ הי\"ד", "en": "Yad Vashem Page of Testimony: Aizik Leib Schwarz הי\"ד"}, "sub": {"yi": "פון דער שווארץ משפחה אין נירבאטאר", "en": "Of the Schwarz family of Nyirbator"}}, {"src": "./photos/yv-pot-lipa-schwarz.jpg", "title": {"yi": "יד ושם דף עד: ליפא שווארץ הי\"ד", "en": "Yad Vashem Page of Testimony: Lipa Schwarz הי\"ד"}, "sub": {"yi": "פון דער שווארץ משפחה אין נירבאטאר", "en": "Of the Schwarz family of Nyirbator"}}, {"src": "./photos/yv-pot-frieda-schwarz.jpg", "title": {"yi": "יד ושם דף עד: פרידא שווארץ הי\"ד", "en": "Yad Vashem Page of Testimony: Frieda Schwarz הי\"ד"}, "sub": {"yi": "פון דער שווארץ משפחה אין נירבאטאר", "en": "Of the Schwarz family of Nyirbator"}});
  (POPUP_PHOTOS["z5a"] = POPUP_PHOTOS["z5a"] || []).push({"src": "./photos/yv-pot-naftali-nandor-eimer.jpg", "title": {"yi": "יד ושם דף עד: נפתלי (נאנדאר) איימער הי\"ד", "en": "Yad Vashem Page of Testimony: Naftali (Nandor) Eimer הי\"ד"}, "sub": {"yi": "געבוירן 1920 אין מאטעסאלקא, טאטע: צבי, מאמע: פייגא", "en": "Born 1920 in Mateszalka, father: Tzvi, mother: Feiga"}}, {"src": "./photos/yv-pot-nandor-eimer.jpg", "title": {"yi": "יד ושם דף עד: נאנדאר איימער הי\"ד", "en": "Yad Vashem Page of Testimony: Nandor Eimer הי\"ד"}, "sub": {"yi": "דער צווייטער דף עד אויף דעם יד ושם רעקארד פון נפתלי (נאנדאר) איימער, געבוירן 1900 אין מאטעסאלקא, מאמע: פייגא", "en": "The second Page of Testimony on the Yad Vashem record of Naftali (Nandor) Eimer, born 1900 in Mateszalka, mother: Feiga"}}, {"src": "./photos/yv-sefer-tzvi-ester-eimer.jpg", "title": {"yi": "יד ושם, א ספר זייט: צבי איימער און אסתר (גינצלער) איימער הי\"ד", "en": "Yad Vashem, sefer page: Tzvi Eimer and Ester (Gintzler) Eimer הי\"ד"}, "sub": {"yi": "א זכרון זייט אינעם ספר: \"האשה מרת אסתר ע\"ה, ובעלה הו' צבי איימר הי\"ד\"", "en": "A memorial page in the sefer listing Ester and her husband Tzvi Eimer הי\"ד"}});
  (POPUP_PHOTOS["z4a"] = POPUP_PHOTOS["z4a"] || []).push({"src": "./photos/yv-sefer-efraim-tzvi-zafir.jpg", "title": {"yi": "יד ושם, א ספר זייט: ר' אפרים צבי זאפיר ב\"ר דוד דוב הי\"ד", "en": "Yad Vashem, sefer page: R' Efraim Tzvi Zafir b\"r Dovid Dov הי\"ד"}, "sub": {"yi": "א זכרון זייט אינעם ספר, פון קראלי, איינגעגעבן דורך זיין אייניקל אליעזר זאב זאפיר פון אנטווערפן", "en": "A memorial page in the sefer, from Carei, dedicated by his grandson Eliezer Zeev Zafir of Antwerp"}});
  (POPUP_PHOTOS["z4a-dd"] = POPUP_PHOTOS["z4a-dd"] || []).push({"src": "./photos/yv-sefer-efraim-tzvi-zafir.jpg", "title": {"yi": "יד ושם, א ספר זייט: ר' אפרים צבי זאפיר ב\"ר דוד דוב הי\"ד", "en": "Yad Vashem, sefer page: R' Efraim Tzvi Zafir b\"r Dovid Dov הי\"ד"}, "sub": {"yi": "א זכרון זייט אינעם ספר, פון קראלי, איינגעגעבן דורך זיין אייניקל אליעזר זאב זאפיר פון אנטווערפן", "en": "A memorial page in the sefer, from Carei, dedicated by his grandson Eliezer Zeev Zafir of Antwerp"}});
  (POPUP_PHOTOS["chaim-zafir"] = POPUP_PHOTOS["chaim-zafir"] || []).push({"src": "./photos/yv-sefer-efraim-tzvi-zafir.jpg", "title": {"yi": "יד ושם, א ספר זייט: ר' אפרים צבי זאפיר ב\"ר דוד דוב הי\"ד", "en": "Yad Vashem, sefer page: R' Efraim Tzvi Zafir b\"r Dovid Dov הי\"ד"}, "sub": {"yi": "א זכרון זייט אינעם ספר, פון קראלי, איינגעגעבן דורך זיין אייניקל אליעזר זאב זאפיר פון אנטווערפן", "en": "A memorial page in the sefer, from Carei, dedicated by his grandson Eliezer Zeev Zafir of Antwerp"}});
  (POPUP_PHOTOS["dovid-dov-zafir"] = POPUP_PHOTOS["dovid-dov-zafir"] || []).push({"src": "./photos/yv-sefer-efraim-tzvi-zafir.jpg", "title": {"yi": "יד ושם, א ספר זייט: ר' אפרים צבי זאפיר ב\"ר דוד דוב הי\"ד", "en": "Yad Vashem, sefer page: R' Efraim Tzvi Zafir b\"r Dovid Dov הי\"ד"}, "sub": {"yi": "א זכרון זייט אינעם ספר, פון קראלי, איינגעגעבן דורך זיין אייניקל אליעזר זאב זאפיר פון אנטווערפן", "en": "A memorial page in the sefer, from Carei, dedicated by his grandson Eliezer Zeev Zafir of Antwerp"}});
  function personLabel(id) {
    var en = enName(id);
    if (en) {
      var sx = sibling(id);
      if (sx && (sx.side === "shia" || sx.side === "yides")) { var s2 = t(D.SIDE_INFO[sx.side].surname); return en + (s2 ? " " + s2 : ""); }
      return en;
    }
    var p = person(id) || sibling(id);
    if (p) return t(p.name);
    var n = chainNodes[id];
    if (n) return t(n.name).replace(/^★\s*/, "");
    if (AVATARS[id]) return t(AVATARS[id].alt);
    if (EXTRA_PEOPLE[id]) return t(EXTRA_PEOPLE[id].name);
    return id;
  }
  function galleryPeople(g) {
    var ids = g.people || GALLERY_PEOPLE[g.src.split("/").pop()];
    if (!ids) return [];
    return ids.filter(linkable);
  }
  var GALLERY_SOLO_LABEL = {
    "chaim-zafir": { yi: "ר' חיים זאפיר ז\"ל", en: "R' Chaim Zafir z\"l" },
    "esther-yenta-eimer": { yi: "מרת אסתר יענטא איימער ע\"ה", en: "Esther Yenta Eimer a\"h" }
  };
  var GALLERY_SOLO = {
    "esther-yenta-eimer-portrait.jpg": 1,
    "esther-yenta-eimer-wedding.jpg": 1,
    "matzeiva-chaim-zafir-184.jpg": 1,
    "matzeiva-laks-1793.jpg": 1
  };
  var GALLERY_LABEL_OVERRIDE = {
    "matzeiva-chaya-sarah-zafir-784.jpg": { id: "chaya-sarah-zafir", yi: "באבא חיה שרה זאפיר ע\"ה", en: "Baba Chaya Sarah Zafir a\"h" },
    "matzeiva-laks-1793.jpg": { id: "avraham-david-laks", yi: "המקובל ר' אברהם דוד לאקס הי\"ד", en: "Mekubal R' Avraham David Laks הי\"ד" }
  };
  function galleryLinkLabel(g, id) {
    var f = g.src.split("/").pop();
    if (GALLERY_LABEL_OVERRIDE[f] && GALLERY_LABEL_OVERRIDE[f].id === id) return t(GALLERY_LABEL_OVERRIDE[f]);
    if (GALLERY_SOLO[f] && GALLERY_SOLO_LABEL[id]) return t(GALLERY_SOLO_LABEL[id]);
    return personLabel(id);
  }
  function galleryPeopleHtml(g) {
    var ids = galleryPeople(g);
    if (!ids.length) return "";
    return '<div class="gpeople">' + ids.map(function (id) { return '<button type="button" class="plink pchip" data-open="' + esc(id) + '">' + esc(galleryLinkLabel(g, id)) + "</button>"; }).join("") + "</div>";
  }
  var YV = "https://collections.yadvashem.org/en/names/";
  var POPUP_SOURCES = {
    "chaim-zafir": [
      { yi: "יד ושם: אפרים צבי זאפיר (קארעי, רומעניע), טאטע: דוד דוב, ווייב: העניא; איבערגעגעבן דורך אליעזר זאב זאפיר", en: "Yad Vashem: Efraim Tzvi Zafir (Carei, Romania), father David Dov, wife Henia; submitted by Eliezer Zeev Zafir", url: YV + "13231448" }
    ]
  };
  POPUP_SOURCES["dovid-dov-zafir"] = POPUP_SOURCES["chaim-zafir"];
  // online archival sources on the matching cards
  (function(){ var add = [{"yi": "יד ושם: אברהם צבי (אדאלף) שטיינבערגער הי\"ד, דף עד", "en": "Yad Vashem: Avraham Tzvi (Adolf) Steinberger הי\"ד, Page of Testimony", "url": "https://collections.yadvashem.org/en/names/498404"}, {"yi": "יד ושם: ר' אברהם צבי שטיינבערגער הי\"ד, א זכרון זייט אין א ספר", "en": "Yad Vashem: R' Avraham Tzvi Steinberger הי\"ד, memorial page in a sefer", "url": "https://collections.yadvashem.org/en/names/14308142"}, {"yi": "יד ושם: רבקה (שווארץ) שטיינבערגער הי\"ד, דף עד", "en": "Yad Vashem: Rivka (Schwartz) Steinberger הי\"ד, Page of Testimony", "url": "https://collections.yadvashem.org/en/names/566537"}, {"yi": "יד ושם: רבקה (שווארץ) שטיינבערגער הי\"ד, צווייטער דף עד", "en": "Yad Vashem: Rivka (Schwartz) Steinberger הי\"ד, second Page of Testimony", "url": "https://collections.yadvashem.org/en/names/566538"}, {"yi": "יד ושם: ישראל משה שטיינבערגער, דער זון וואס האט איינגעגעבן דעם דף עד", "en": "Yad Vashem: Yisrael Moshe Steinberger, the son who submitted the Page of Testimony", "url": "https://collections.yadvashem.org/en/names/16695518"}, {"yi": "יד ושם: זאב (וואלף) שטיינבערגער הי\"ד", "en": "Yad Vashem: Wolf Zeev Steinberger הי\"ד", "url": "https://collections.yadvashem.org/en/names/1679552"}, {"yi": "יד ושם: שלמה שטיינבערגער הי\"ד", "en": "Yad Vashem: Schlomo Steinberger הי\"ד", "url": "https://collections.yadvashem.org/en/names/1426056"}, {"yi": "יד ושם: בן ציון שטיינבערגער הי\"ד", "en": "Yad Vashem: Bencijon Steinberger הי\"ד", "url": "https://collections.yadvashem.org/en/names/13817054"}, {"yi": "יד ושם: שמואל צבי (שאמו) שווארץ הי\"ד", "en": "Yad Vashem: Samu Shmuel Tzvi Schwarz הי\"ד", "url": "https://collections.yadvashem.org/en/names/711817"}, {"yi": "יד ושם: סערענא שווארץ הי\"ד, די ווייב פון שמואל", "en": "Yad Vashem: Serena Schwarz הי\"ד, wife of Samuel", "url": "https://collections.yadvashem.org/en/names/491944"}, {"yi": "יד ושם: חיים שווארץ הי\"ד", "en": "Yad Vashem: Chaim Schwarz הי\"ד", "url": "https://collections.yadvashem.org/en/names/3581685"}, {"yi": "יד ושם: אייזיק לייב שווארץ הי\"ד", "en": "Yad Vashem: Aizik Leib Schwarz הי\"ד", "url": "https://collections.yadvashem.org/en/names/1982467"}, {"yi": "יד ושם: ליפא שווארץ הי\"ד", "en": "Yad Vashem: Lipa Schwarz הי\"ד", "url": "https://collections.yadvashem.org/en/names/634925"}, {"yi": "יד ושם: פרידא שווארץ הי\"ד", "en": "Yad Vashem: Frieda Schwarz הי\"ד", "url": "https://collections.yadvashem.org/en/names/496731"}]; var cur = POPUP_SOURCES["z5b"] || []; add.forEach(function (x) { if (!cur.some(function (y) { return y.url === x.url; })) cur.push(x); }); POPUP_SOURCES["z5b"] = cur; })();
  (function(){ var add = [{"yi": "יד ושם: אברהם צבי (אדאלף) שטיינבערגער הי\"ד, דף עד", "en": "Yad Vashem: Avraham Tzvi (Adolf) Steinberger הי\"ד, Page of Testimony", "url": "https://collections.yadvashem.org/en/names/498404"}, {"yi": "יד ושם: ר' אברהם צבי שטיינבערגער הי\"ד, א זכרון זייט אין א ספר", "en": "Yad Vashem: R' Avraham Tzvi Steinberger הי\"ד, memorial page in a sefer", "url": "https://collections.yadvashem.org/en/names/14308142"}, {"yi": "יד ושם: ישראל משה שטיינבערגער, דער זון וואס האט איינגעגעבן דעם דף עד", "en": "Yad Vashem: Yisrael Moshe Steinberger, the son who submitted the Page of Testimony", "url": "https://collections.yadvashem.org/en/names/16695518"}, {"yi": "יד ושם: זאב (וואלף) שטיינבערגער הי\"ד", "en": "Yad Vashem: Wolf Zeev Steinberger הי\"ד", "url": "https://collections.yadvashem.org/en/names/1679552"}, {"yi": "יד ושם: שלמה שטיינבערגער הי\"ד", "en": "Yad Vashem: Schlomo Steinberger הי\"ד", "url": "https://collections.yadvashem.org/en/names/1426056"}, {"yi": "יד ושם: בן ציון שטיינבערגער הי\"ד", "en": "Yad Vashem: Bencijon Steinberger הי\"ד", "url": "https://collections.yadvashem.org/en/names/13817054"}]; var cur = POPUP_SOURCES["z6b"] || []; add.forEach(function (x) { if (!cur.some(function (y) { return y.url === x.url; })) cur.push(x); }); POPUP_SOURCES["z6b"] = cur; })();
  (function(){ var add = [{"yi": "יד ושם: רבקה (שווארץ) שטיינבערגער הי\"ד, דף עד", "en": "Yad Vashem: Rivka (Schwartz) Steinberger הי\"ד, Page of Testimony", "url": "https://collections.yadvashem.org/en/names/566537"}, {"yi": "יד ושם: רבקה (שווארץ) שטיינבערגער הי\"ד, צווייטער דף עד", "en": "Yad Vashem: Rivka (Schwartz) Steinberger הי\"ד, second Page of Testimony", "url": "https://collections.yadvashem.org/en/names/566538"}, {"yi": "יד ושם: שמואל צבי (שאמו) שווארץ הי\"ד", "en": "Yad Vashem: Samu Shmuel Tzvi Schwarz הי\"ד", "url": "https://collections.yadvashem.org/en/names/711817"}, {"yi": "יד ושם: סערענא שווארץ הי\"ד, די ווייב פון שמואל", "en": "Yad Vashem: Serena Schwarz הי\"ד, wife of Samuel", "url": "https://collections.yadvashem.org/en/names/491944"}, {"yi": "יד ושם: חיים שווארץ הי\"ד", "en": "Yad Vashem: Chaim Schwarz הי\"ד", "url": "https://collections.yadvashem.org/en/names/3581685"}, {"yi": "יד ושם: אייזיק לייב שווארץ הי\"ד", "en": "Yad Vashem: Aizik Leib Schwarz הי\"ד", "url": "https://collections.yadvashem.org/en/names/1982467"}, {"yi": "יד ושם: ליפא שווארץ הי\"ד", "en": "Yad Vashem: Lipa Schwarz הי\"ד", "url": "https://collections.yadvashem.org/en/names/634925"}, {"yi": "יד ושם: פרידא שווארץ הי\"ד", "en": "Yad Vashem: Frieda Schwarz הי\"ד", "url": "https://collections.yadvashem.org/en/names/496731"}]; var cur = POPUP_SOURCES["z6b2"] || []; add.forEach(function (x) { if (!cur.some(function (y) { return y.url === x.url; })) cur.push(x); }); POPUP_SOURCES["z6b2"] = cur; })();
  (function(){ var add = [{"yi": "יד ושם: נפתלי (נאנדאר) איימער הי\"ד, דף עד", "en": "Yad Vashem: Naftali (Nandor) Eimer הי\"ד, Page of Testimony", "url": "https://collections.yadvashem.org/en/names/13540774"}, {"yi": "יד ושם: צבי איימער הי\"ד, א זכרון זייט אין א ספר", "en": "Yad Vashem: Tzvi Eimer הי\"ד, memorial page in a sefer", "url": "https://collections.yadvashem.org/en/names/10202766"}, {"yi": "יד ושם: אסתר (גינצלער) איימער הי\"ד, א זכרון זייט אין א ספר", "en": "Yad Vashem: Ester (Gintzler) Eimer הי\"ד, memorial page in a sefer", "url": "https://collections.yadvashem.org/en/names/10202755"}]; var cur = POPUP_SOURCES["z5a"] || []; add.forEach(function (x) { if (!cur.some(function (y) { return y.url === x.url; })) cur.push(x); }); POPUP_SOURCES["z5a"] = cur; })();
  (function(){ var add = [{"yi": "יד ושם: נפתלי (נאנדאר) איימער הי\"ד, דף עד", "en": "Yad Vashem: Naftali (Nandor) Eimer הי\"ד, Page of Testimony", "url": "https://collections.yadvashem.org/en/names/13540774"}, {"yi": "יד ושם: צבי איימער הי\"ד, א זכרון זייט אין א ספר", "en": "Yad Vashem: Tzvi Eimer הי\"ד, memorial page in a sefer", "url": "https://collections.yadvashem.org/en/names/10202766"}, {"yi": "יד ושם: אסתר (גינצלער) איימער הי\"ד, א זכרון זייט אין א ספר", "en": "Yad Vashem: Ester (Gintzler) Eimer הי\"ד, memorial page in a sefer", "url": "https://collections.yadvashem.org/en/names/10202755"}]; var cur = POPUP_SOURCES["shia-eimer"] || []; add.forEach(function (x) { if (!cur.some(function (y) { return y.url === x.url; })) cur.push(x); }); POPUP_SOURCES["shia-eimer"] = cur; })();
  (function(){ var add = [{"yi": "יד ושם: אברהם צבי (אדאלף) שטיינבערגער הי\"ד, דף עד", "en": "Yad Vashem: Avraham Tzvi (Adolf) Steinberger הי\"ד, Page of Testimony", "url": "https://collections.yadvashem.org/en/names/498404"}, {"yi": "יד ושם: ר' אברהם צבי שטיינבערגער הי\"ד, א זכרון זייט אין א ספר", "en": "Yad Vashem: R' Avraham Tzvi Steinberger הי\"ד, memorial page in a sefer", "url": "https://collections.yadvashem.org/en/names/14308142"}, {"yi": "יד ושם: רבקה (שווארץ) שטיינבערגער הי\"ד, דף עד", "en": "Yad Vashem: Rivka (Schwartz) Steinberger הי\"ד, Page of Testimony", "url": "https://collections.yadvashem.org/en/names/566537"}, {"yi": "יד ושם: רבקה (שווארץ) שטיינבערגער הי\"ד, צווייטער דף עד", "en": "Yad Vashem: Rivka (Schwartz) Steinberger הי\"ד, second Page of Testimony", "url": "https://collections.yadvashem.org/en/names/566538"}, {"yi": "יד ושם: ישראל משה שטיינבערגער, דער זון וואס האט איינגעגעבן דעם דף עד", "en": "Yad Vashem: Yisrael Moshe Steinberger, the son who submitted the Page of Testimony", "url": "https://collections.yadvashem.org/en/names/16695518"}, {"yi": "יד ושם: זאב (וואלף) שטיינבערגער הי\"ד", "en": "Yad Vashem: Wolf Zeev Steinberger הי\"ד", "url": "https://collections.yadvashem.org/en/names/1679552"}, {"yi": "יד ושם: שלמה שטיינבערגער הי\"ד", "en": "Yad Vashem: Schlomo Steinberger הי\"ד", "url": "https://collections.yadvashem.org/en/names/1426056"}, {"yi": "יד ושם: בן ציון שטיינבערגער הי\"ד", "en": "Yad Vashem: Bencijon Steinberger הי\"ד", "url": "https://collections.yadvashem.org/en/names/13817054"}, {"yi": "יד ושם: שמואל צבי (שאמו) שווארץ הי\"ד", "en": "Yad Vashem: Samu Shmuel Tzvi Schwarz הי\"ד", "url": "https://collections.yadvashem.org/en/names/711817"}, {"yi": "יד ושם: סערענא שווארץ הי\"ד, די ווייב פון שמואל", "en": "Yad Vashem: Serena Schwarz הי\"ד, wife of Samuel", "url": "https://collections.yadvashem.org/en/names/491944"}, {"yi": "יד ושם: חיים שווארץ הי\"ד", "en": "Yad Vashem: Chaim Schwarz הי\"ד", "url": "https://collections.yadvashem.org/en/names/3581685"}, {"yi": "יד ושם: אייזיק לייב שווארץ הי\"ד", "en": "Yad Vashem: Aizik Leib Schwarz הי\"ד", "url": "https://collections.yadvashem.org/en/names/1982467"}, {"yi": "יד ושם: ליפא שווארץ הי\"ד", "en": "Yad Vashem: Lipa Schwarz הי\"ד", "url": "https://collections.yadvashem.org/en/names/634925"}, {"yi": "יד ושם: פרידא שווארץ הי\"ד", "en": "Yad Vashem: Frieda Schwarz הי\"ד", "url": "https://collections.yadvashem.org/en/names/496731"}]; var cur = POPUP_SOURCES["esther-yenta-eimer"] || []; add.forEach(function (x) { if (!cur.some(function (y) { return y.url === x.url; })) cur.push(x); }); POPUP_SOURCES["esther-yenta-eimer"] = cur; })();
  (function(){ var add = [{"yi": "יד ושם: אפרים צבי זאפיר (קארעי, רומעניע), טאטע: דוד דוב, ווייב: העניא; איבערגעגעבן דורך אליעזר זאב זאפיר", "en": "Yad Vashem: Efraim Tzvi Zafir (Carei, Romania), father David Dov, wife Henia; submitted by Eliezer Zeev Zafir", "url": "https://collections.yadvashem.org/en/names/13231448"}, {"yi": "סאטמארער קדושים ליסטע (szatmar.us)", "en": "Satu Mare Martyrs List (szatmar.us)", "url": "https://szatmar.us/db/Martirok.html"}]; var cur = POPUP_SOURCES["z4a"] || []; add.forEach(function (x) { if (!cur.some(function (y) { return y.url === x.url; })) cur.push(x); }); POPUP_SOURCES["z4a"] = cur; })();
  (function(){ var add = [{"yi": "יד ושם: אפרים צבי זאפיר (קארעי, רומעניע), טאטע: דוד דוב, ווייב: העניא; איבערגעגעבן דורך אליעזר זאב זאפיר", "en": "Yad Vashem: Efraim Tzvi Zafir (Carei, Romania), father David Dov, wife Henia; submitted by Eliezer Zeev Zafir", "url": "https://collections.yadvashem.org/en/names/13231448"}, {"yi": "סאטמארער קדושים ליסטע (szatmar.us)", "en": "Satu Mare Martyrs List (szatmar.us)", "url": "https://szatmar.us/db/Martirok.html"}]; var cur = POPUP_SOURCES["z4a-dd"] || []; add.forEach(function (x) { if (!cur.some(function (y) { return y.url === x.url; })) cur.push(x); }); POPUP_SOURCES["z4a-dd"] = cur; })();
  (function(){ var add = [{"yi": "יד ושם: אילאנקא ליבע פריעדמאן (ווייס) הי\"ד, דף עד", "en": "Yad Vashem: Ilonka Libe Friedmann (Weisz) הי\"ד, Page of Testimony", "url": "https://collections.yadvashem.org/en/names/15315924"}, {"yi": "יד ושם: אגי פריעדמאן הי\"ד, טאכטער פון אילאנקא ליבע", "en": "Yad Vashem: Agi Friedmann הי\"ד, daughter of Ilonka Libe", "url": "https://collections.yadvashem.org/en/names/15315925"}, {"yi": "יד ושם: יענאקע פריעדמאן הי\"ד, זון פון אילאנקא ליבע", "en": "Yad Vashem: Jenoke Friedmann הי\"ד, son of Ilonka Libe", "url": "https://collections.yadvashem.org/en/names/15315926"}, {"yi": "יד ושם: זשוזשיקא פריעדמאן הי\"ד, טאכטער פון אילאנקא ליבע", "en": "Yad Vashem: Zsuzsika Friedmann הי\"ד, daughter of Ilonka Libe", "url": "https://collections.yadvashem.org/en/names/15315928"}, {"yi": "יד ושם: יאזשיקא פריעדמאן הי\"ד, זון פון אילאנקא ליבע", "en": "Yad Vashem: Jozsika Friedmann הי\"ד, son of Ilonka Libe", "url": "https://collections.yadvashem.org/en/names/15315930"}, {"yi": "סאטמארער קדושים ליסטע (szatmar.us)", "en": "Satu Mare Martyrs List (szatmar.us)", "url": "https://szatmar.us/db/Martirok.html"}]; var cur = POPUP_SOURCES["mordechai-hersh-weiss"] || []; add.forEach(function (x) { if (!cur.some(function (y) { return y.url === x.url; })) cur.push(x); }); POPUP_SOURCES["mordechai-hersh-weiss"] = cur; })();
  (function(){ var add = [{"yi": "יד ושם: אילאנקא ליבע פריעדמאן (ווייס) הי\"ד, דף עד", "en": "Yad Vashem: Ilonka Libe Friedmann (Weisz) הי\"ד, Page of Testimony", "url": "https://collections.yadvashem.org/en/names/15315924"}, {"yi": "יד ושם: אגי פריעדמאן הי\"ד, טאכטער פון אילאנקא ליבע", "en": "Yad Vashem: Agi Friedmann הי\"ד, daughter of Ilonka Libe", "url": "https://collections.yadvashem.org/en/names/15315925"}, {"yi": "יד ושם: יענאקע פריעדמאן הי\"ד, זון פון אילאנקא ליבע", "en": "Yad Vashem: Jenoke Friedmann הי\"ד, son of Ilonka Libe", "url": "https://collections.yadvashem.org/en/names/15315926"}, {"yi": "יד ושם: זשוזשיקא פריעדמאן הי\"ד, טאכטער פון אילאנקא ליבע", "en": "Yad Vashem: Zsuzsika Friedmann הי\"ד, daughter of Ilonka Libe", "url": "https://collections.yadvashem.org/en/names/15315928"}, {"yi": "יד ושם: יאזשיקא פריעדמאן הי\"ד, זון פון אילאנקא ליבע", "en": "Yad Vashem: Jozsika Friedmann הי\"ד, son of Ilonka Libe", "url": "https://collections.yadvashem.org/en/names/15315930"}, {"yi": "סאטמארער קדושים ליסטע (szatmar.us)", "en": "Satu Mare Martyrs List (szatmar.us)", "url": "https://szatmar.us/db/Martirok.html"}]; var cur = POPUP_SOURCES["h4b"] || []; add.forEach(function (x) { if (!cur.some(function (y) { return y.url === x.url; })) cur.push(x); }); POPUP_SOURCES["h4b"] = cur; })();
  // Satu Mare martyrs list on R' Chaim Zafir's card
  // Geni family record showing the Hollender family as Fried
  (function(){ var x = {"yi": "Geni: גאלדי שפינדל, ווייב פון ישראל משה פריעד, טאכטער פון משה שפינדל און דבורה", "en": "Geni: Goldi Spindel, wife of Yisrael Moshe Fried, daughter of Moshe Spindel and Devorah", "url": "https://www.geni.com/people/%D7%92%D7%90%D7%9C%D7%93%D7%99-%D7%A9%D7%A4%D7%99%D7%A0%D7%93%D7%9C/6000000180639968931"}; ["h_yz0", "yisrael-moshe-hollender", "h_am"].forEach(function (id) { var cur = POPUP_SOURCES[id] || []; if (!cur.some(function (y) { return y.url === x.url; })) cur.push(x); POPUP_SOURCES[id] = cur; }); })();
  (function(){ var x = {"yi":"Geni: פייגא ווייס (האניג)","en":"Geni: Faiga Weiss (Honig)","url":"https://www.geni.com/people/Faigy-Weisz-Fani-Honig/6000000020316698943"}; ["h4b", "h5b-hn"].forEach(function (id) { var cur = POPUP_SOURCES[id] || []; if (!cur.some(function (y) { return y.url === x.url; })) cur.push(x); POPUP_SOURCES[id] = cur; }); })();
  ["chaim-zafir", "dovid-dov-zafir"].forEach(function (id) { var cur = POPUP_SOURCES[id] || []; var x = { yi: "סאטמארער קדושים ליסטע (szatmar.us)", en: "Satu Mare Martyrs List (szatmar.us)", url: "https://szatmar.us/db/Martirok.html" }; if (!cur.some(function (y) { return y.url === x.url; })) cur.push(x); POPUP_SOURCES[id] = cur; });
    // ASS95_POPUP_SOURCES: Geni archival profiles for Weiss, Honig/Schenker, and Guttman/Tischler/Zupnick/Baum lines
  (function () {
    var map = {"h5b-mw":[{"yi":"Geni: ר' מרדכי ווייס","en":"Geni: R' Mordechai Weiss","url":"https://www.geni.com/people/x/6000000003926271685"},{"yi":"Geni: שיינדל ווייס","en":"Geni: Shindel Weiss","url":"https://www.geni.com/people/x/6000000200370454868"},{"yi":"Geni: ר' מנחם (טאטע פון שיינדל)","en":"Geni: R' Menachem (father of Shindel)","url":"https://www.geni.com/people/Menachem/6000000200370959821"}],"h6b-ycw":[{"yi":"Geni: ר' יוסף חיים ווייס (טאטע פון ר' מרדכי)","en":"Geni: R' Yosef Chaim Weiss (father of R' Mordechai)","url":"https://www.geni.com/people/Josif-Weisz/6000000200370485859"}],"h7b-tw":[{"yi":"Geni: ר' צבי ווייס","en":"Geni: R' Tzvi Weiss","url":"https://www.geni.com/people/Tzvi-Weisz/6000000200370486850"}],"h6b-mh":[{"yi":"Geni: ר' משה האניג (1807-1904)","en":"Geni: R' Moshe Honig (1807-1904)","url":"https://www.geni.com/people/Moses-Moshe-Honig/6000000000767154004"},{"yi":"Geni: עטל האניג (גראסמאן) (1821-1898)","en":"Geni: Ettel Honig (Grossman) (1821-1898)","url":"https://www.geni.com/people/Ettel-Grossman/6000000000767153014"},{"yi":"Geni: ר' מאיר גראסמאן","en":"Geni: R' Mayer Grossman","url":"https://www.geni.com/people/Mayer-Groszman/6000000089116844874"},{"yi":"Geni: צפורה גראסמאן","en":"Geni: Tzipora Grossman","url":"https://www.geni.com/people/Tzipora/6000000089116844988"}],"h7b-yth":[{"yi":"Geni: ר' יצחק צבי (הערמאן) האניג (1780-1850)","en":"Geni: R' Yitzchak Tzvi (Herman) Honig (1780-1850)","url":"https://www.geni.com/people/Herman-Honig/6000000089116844860"},{"yi":"Geni: מאריא אנא האניג (שוואטקען)","en":"Geni: Maria Anna Honig (Schwatken)","url":"https://www.geni.com/people/Maria-Honig/6000000199527581831"}],"h8b-mgh":[{"yi":"Geni: ר' מרדכי גימפל האניג","en":"Geni: R' Mordechai Gimpel Honig","url":"https://www.geni.com/people/Mordechay-Gimpel-Honig/6000000009494913435"}],"h6b-sc":[{"yi":"Geni: ר' יעקב יצחק (יענא) שענקער","en":"Geni: R' Yaakov Yitzchak (Jeno) Schenker","url":"https://www.geni.com/people/Jeno-Schenker/6000000089116844852"},{"yi":"Geni: פערל (פעפי) שענקער (ווייס)","en":"Geni: Perl (Pepi) Schenker (Weisz)","url":"https://www.geni.com/people/Pepi-Perl-Schenker/6000000089116844856"}],"h4b-g":[{"yi":"Geni: ר' יצחק גוטמאן (1889-1944)","en":"Geni: R' Yitzchok Guttman (1889-1944)","url":"https://www.geni.com/people/Yitzchok-Gutman/6000000008854485441"},{"yi":"Geni: פרומעט גוטמאן (קליין) (נפטר 1944)","en":"Geni: Frimet Guttman (Klein) (d. 1944)","url":"https://www.geni.com/people/Frimet-Gutman/6000000010310557897"}],"h5b-gp":[{"yi":"Geni: ר' אליקים געציל (איגנאץ) גוטמאן (1861-1937)","en":"Geni: R' Elyakim Getzel (Ignaz) Guttmann (1861-1937)","url":"https://www.geni.com/people/Ignaz-Eljakim-G%C3%B6tzel-Guttmann/6000000056059613936"},{"yi":"Geni: אסתר גוטמאן (טישלער) (1863-1928)","en":"Geni: Esther Guttmann (Tischler) (1863-1928)","url":"https://www.geni.com/people/Esther-Tischler/6000000056059058119"}],"h5b-kl":[{"yi":"Geni: ר' מרדכי קליין","en":"Geni: R' Mordechai Klein","url":"https://www.geni.com/people/Mordechai-Klein/6000000066604900851"},{"yi":"Geni: פריידל קליין","en":"Geni: Fradel Klein","url":"https://www.geni.com/people/Fradel-Klein/6000000199248910847"}],"h6b-yg":[{"yi":"Geni: ר' יצחק (איגנאץ) גוטמאן (1837-1886)","en":"Geni: R' Yitzchak (Ignatz) Guttmann (1837-1886)","url":"https://www.geni.com/people/Ignatz-Yitzchak-Guttmann/6000000056059675864"},{"yi":"Geni: שרה (ראזאליא / זאלי) גוטמאן (ארום 1840-1916)","en":"Geni: Sarah (Rosalia / Záli) Guttmann (c. 1840-1916)","url":"https://www.geni.com/people/Z%C3%A1li-Guttmann/6000000056059418080"},{"yi":"Geni: שמואל גוטמאן (טאטע פון שרה)","en":"Geni: Sámuel Guttmann (father of Sarah)","url":"https://www.geni.com/people/S%C3%A1muel-Guttmann/6000000222413265887"},{"yi":"Geni: לעני גוטמאן (פריעדמאן) (מאמע פון שרה)","en":"Geni: Leni Guttmann (Friedmann) (mother of Sarah)","url":"https://www.geni.com/people/Leni-Guttmann/6000000222413406824"}],"h7b-zup":[{"yi":"Geni: ר' יחיאל זופניק (ארום 1750)","en":"Geni: R' Yechiel Zupnik (c. 1750)","url":"https://www.geni.com/people/Yechiel-Zupnik/6000000173997692984"},{"yi":"Geni: הרב ר' אליקים געציל זופניק זצ\"ל, אב\"ד סטרופקוב (ארום 1780-1844)","en":"Geni: Rabbi Elyakim Getzel Zupnick zt\"l, Av Beis Din of Stropkov (c. 1780-1844)","url":"https://www.geni.com/people/Rabbi-Elyakim-Elikum-Szupnik/6000000026766928681"},{"yi":"Geni: דבורה זופניק","en":"Geni: Devorah Zupnick","url":"https://www.geni.com/people/Devorah-Zupnick/6000000024089063458"},{"yi":"Geni: ר' יוסף לייב (יהודה) זופניק (ארום 1805-1853)","en":"Geni: R' Yosef Leib (Yehuda) Zupnick (c. 1805-1853)","url":"https://www.geni.com/people/Yosef-Zupnick-Zabnicki/6000000023980314222"},{"yi":"Geni: אנא (פעסל?) זופניק (בוים) (געבוירן 1804)","en":"Geni: Anna (Pessel?) Zupnick (Baum) (b. 1804)","url":"https://www.geni.com/people/Anna-Zupnick/6000000024022377769"},{"yi":"Geni: ר' שמואל בוים מסווידניק","en":"Geni: R' Shmuel Baum of Svidnik","url":"https://www.geni.com/people/Shmuel-Baum/6000000013343442270"},{"yi":"Geni: ר' דוד לייב בוים מסווידניק (געבוירן 1781)","en":"Geni: R' Dovid Leib Baum of Svidnik (b. 1781)","url":"https://www.geni.com/people/R-Dovid-Leib-Baum-of-Svidnik/6000000006712095122"},{"yi":"Geni: שיינדל בוים (גאלד) (געבוירן 1782)","en":"Geni: Scheindel Baum (Gold) (b. 1782)","url":"https://www.geni.com/people/Scheindel-Szura-Baum/6000000006712095128"},{"yi":"Geni: יושע העשיל בוים (פשעווארסק פארבינדונג)","en":"Geni: Shia Heshil Baum (Pshevorsk connection)","url":"https://www.geni.com/people/Shia-Heshil-Baum/6000000006712106266"}],"h6b-st":[{"yi":"Geni: ר' שמואל טישלער (1820-1892)","en":"Geni: R' Shmuel Tischler (1820-1892)","url":"https://www.geni.com/people/Samuel-Tischler/6000000022375852397"},{"yi":"Geni: פאני טישלער (קופפערשטיין) (1822-1895)","en":"Geni: Fani Tischler (Kupferstein) (1822-1895)","url":"https://www.geni.com/people/Fani-Tischler/6000000025975808604"}]};
    Object.keys(map).forEach(function (k) {
      var list = (POPUP_SOURCES[k] = POPUP_SOURCES[k] || []);
      map[k].forEach(function (item) {
        if (!list.some(function (e) { return e.url === item.url; })) list.push(item);
      });
    });
  })();
var ONLINE_SOURCES = [{"title": {"yi": "שטיינבערגער און שווארץ", "en": "Steinberger & Schwartz"}, "items": [{"yi": "יד ושם: אברהם צבי (אדאלף) שטיינבערגער הי\"ד, דף עד", "en": "Yad Vashem: Avraham Tzvi (Adolf) Steinberger הי\"ד, Page of Testimony", "url": "https://collections.yadvashem.org/en/names/498404"}, {"yi": "יד ושם: ר' אברהם צבי שטיינבערגער הי\"ד, א זכרון זייט אין א ספר", "en": "Yad Vashem: R' Avraham Tzvi Steinberger הי\"ד, memorial page in a sefer", "url": "https://collections.yadvashem.org/en/names/14308142"}, {"yi": "יד ושם: רבקה (שווארץ) שטיינבערגער הי\"ד, דף עד", "en": "Yad Vashem: Rivka (Schwartz) Steinberger הי\"ד, Page of Testimony", "url": "https://collections.yadvashem.org/en/names/566537"}, {"yi": "יד ושם: רבקה (שווארץ) שטיינבערגער הי\"ד, צווייטער דף עד", "en": "Yad Vashem: Rivka (Schwartz) Steinberger הי\"ד, second Page of Testimony", "url": "https://collections.yadvashem.org/en/names/566538"}, {"yi": "יד ושם: ישראל משה שטיינבערגער, דער זון וואס האט איינגעגעבן דעם דף עד", "en": "Yad Vashem: Yisrael Moshe Steinberger, the son who submitted the Page of Testimony", "url": "https://collections.yadvashem.org/en/names/16695518"}, {"yi": "יד ושם: זאב (וואלף) שטיינבערגער הי\"ד", "en": "Yad Vashem: Wolf Zeev Steinberger הי\"ד", "url": "https://collections.yadvashem.org/en/names/1679552"}, {"yi": "יד ושם: שלמה שטיינבערגער הי\"ד", "en": "Yad Vashem: Schlomo Steinberger הי\"ד", "url": "https://collections.yadvashem.org/en/names/1426056"}, {"yi": "יד ושם: בן ציון שטיינבערגער הי\"ד", "en": "Yad Vashem: Bencijon Steinberger הי\"ד", "url": "https://collections.yadvashem.org/en/names/13817054"}, {"yi": "יד ושם: שמואל צבי (שאמו) שווארץ הי\"ד", "en": "Yad Vashem: Samu Shmuel Tzvi Schwarz הי\"ד", "url": "https://collections.yadvashem.org/en/names/711817"}, {"yi": "יד ושם: סערענא שווארץ הי\"ד, די ווייב פון שמואל", "en": "Yad Vashem: Serena Schwarz הי\"ד, wife of Samuel", "url": "https://collections.yadvashem.org/en/names/491944"}, {"yi": "יד ושם: חיים שווארץ הי\"ד", "en": "Yad Vashem: Chaim Schwarz הי\"ד", "url": "https://collections.yadvashem.org/en/names/3581685"}, {"yi": "יד ושם: אייזיק לייב שווארץ הי\"ד", "en": "Yad Vashem: Aizik Leib Schwarz הי\"ד", "url": "https://collections.yadvashem.org/en/names/1982467"}, {"yi": "יד ושם: ליפא שווארץ הי\"ד", "en": "Yad Vashem: Lipa Schwarz הי\"ד", "url": "https://collections.yadvashem.org/en/names/634925"}, {"yi": "יד ושם: פרידא שווארץ הי\"ד", "en": "Yad Vashem: Frieda Schwarz הי\"ד", "url": "https://collections.yadvashem.org/en/names/496731"}]}, {"title": {"yi": "איימער", "en": "Eimer"}, "items": [{"yi": "יד ושם: נפתלי (נאנדאר) איימער הי\"ד, דף עד", "en": "Yad Vashem: Naftali (Nandor) Eimer הי\"ד, Page of Testimony", "url": "https://collections.yadvashem.org/en/names/13540774"}, {"yi": "יד ושם: צבי איימער הי\"ד, א זכרון זייט אין א ספר", "en": "Yad Vashem: Tzvi Eimer הי\"ד, memorial page in a sefer", "url": "https://collections.yadvashem.org/en/names/10202766"}, {"yi": "יד ושם: אסתר (גינצלער) איימער הי\"ד, א זכרון זייט אין א ספר", "en": "Yad Vashem: Ester (Gintzler) Eimer הי\"ד, memorial page in a sefer", "url": "https://collections.yadvashem.org/en/names/10202755"}]}, {"title": {"yi": "זאפיר", "en": "Zafir"}, "items": [{"yi": "יד ושם: אפרים צבי זאפיר (קארעי, רומעניע), טאטע: דוד דוב, ווייב: העניא; איבערגעגעבן דורך אליעזר זאב זאפיר", "en": "Yad Vashem: Efraim Tzvi Zafir (Carei, Romania), father David Dov, wife Henia; submitted by Eliezer Zeev Zafir", "url": "https://collections.yadvashem.org/en/names/13231448"}, {"yi": "סאטמארער קדושים ליסטע (szatmar.us)", "en": "Satu Mare Martyrs List (szatmar.us)", "url": "https://szatmar.us/db/Martirok.html"}]}, {"title": {"yi": "ווייס", "en": "Weiss"}, "items": [{"yi": "יד ושם: אילאנקא ליבע פריעדמאן (ווייס) הי\"ד, דף עד", "en": "Yad Vashem: Ilonka Libe Friedmann (Weisz) הי\"ד, Page of Testimony", "url": "https://collections.yadvashem.org/en/names/15315924"}, {"yi": "יד ושם: אגי פריעדמאן הי\"ד, טאכטער פון אילאנקא ליבע", "en": "Yad Vashem: Agi Friedmann הי\"ד, daughter of Ilonka Libe", "url": "https://collections.yadvashem.org/en/names/15315925"}, {"yi": "יד ושם: יענאקע פריעדמאן הי\"ד, זון פון אילאנקא ליבע", "en": "Yad Vashem: Jenoke Friedmann הי\"ד, son of Ilonka Libe", "url": "https://collections.yadvashem.org/en/names/15315926"}, {"yi": "יד ושם: זשוזשיקא פריעדמאן הי\"ד, טאכטער פון אילאנקא ליבע", "en": "Yad Vashem: Zsuzsika Friedmann הי\"ד, daughter of Ilonka Libe", "url": "https://collections.yadvashem.org/en/names/15315928"}, {"yi": "יד ושם: יאזשיקא פריעדמאן הי\"ד, זון פון אילאנקא ליבע", "en": "Yad Vashem: Jozsika Friedmann הי\"ד, son of Ilonka Libe", "url": "https://collections.yadvashem.org/en/names/15315930"}, {"yi": "סאטמארער קדושים ליסטע (szatmar.us)", "en": "Satu Mare Martyrs List (szatmar.us)", "url": "https://szatmar.us/db/Martirok.html"}]}, {"title": {"yi": "האללענדער (פריעד)", "en": "Hollender (Fried)"}, "items": [{"yi": "Geni: גאלדי שפינדל, ווייב פון ישראל משה פריעד, טאכטער פון משה שפינדל און דבורה", "en": "Geni: Goldi Spindel, wife of Yisrael Moshe Fried, daughter of Moshe Spindel and Devorah", "url": "https://www.geni.com/people/%D7%92%D7%90%D7%9C%D7%93%D7%99-%D7%A9%D7%A4%D7%99%D7%A0%D7%93%D7%9C/6000000180639968931"}]}];
  ONLINE_SOURCES.push({
    title: { yi: "זופניק (סטרופקוב), בוים (סווידניק), גוטמאן און האניג (Geni)", en: "Zupnick (Stropkov), Baum (Svidnik), Guttman & Honig (Geni)" },
    items: [
      { yi: "Geni: הרב ר' אליקים געציל זופניק זצ\"ל, אב\"ד סטרופקוב", en: "Geni: Rabbi Elyakim Getzel Zupnick zt\"l, Av Beis Din of Stropkov", url: "https://www.geni.com/people/Rabbi-Elyakim-Elikum-Szupnik/6000000026766928681" },
      { yi: "Geni: ר' יוסף לייב (יהודה) זופניק (ארום 1805-1853)", en: "Geni: R' Yosef Leib (Yehuda) Zupnick (c. 1805-1853)", url: "https://www.geni.com/people/Yosef-Zupnick-Zabnicki/6000000023980314222" },
      { yi: "Geni: ר' דוד לייב בוים מסווידניק (געבוירן 1781)", en: "Geni: R' Dovid Leib Baum of Svidnik (b. 1781)", url: "https://www.geni.com/people/R-Dovid-Leib-Baum-of-Svidnik/6000000006712095122" },
      { yi: "Geni: יושע העשיל בוים (פשעווארסק פארבינדונג)", en: "Geni: Shia Heshil Baum (Pshevorsk connection)", url: "https://www.geni.com/people/Shia-Heshil-Baum/6000000006712106266" },
      { yi: "Geni: ר' יצחק (איגנאץ) גוטמאן (1837-1886)", en: "Geni: R' Yitzchak (Ignatz) Guttmann (1837-1886)", url: "https://www.geni.com/people/Ignatz-Yitzchak-Guttmann/6000000056059675864" },
      { yi: "Geni: ר' משה האניג (1807-1904)", en: "Geni: R' Moshe Honig (1807-1904)", url: "https://www.geni.com/people/Moses-Moshe-Honig/6000000000767154004" },
      { yi: "Geni: ר' מרדכי ווייס (טאטע פון ר' יוסף חיים)", en: "Geni: R' Mordechai Weiss (father of R' Yosef Chaim)", url: "https://www.geni.com/people/x/6000000003926271685" }
    ]
  });
  function onlineSourcesHtml() {
    return '<section class="online-sources"><h3>' + (yi() ? "אנליין ארכיוו מקורות" : "Online Archival Records &amp; Sources") + '</h3>' +
      ONLINE_SOURCES.map(function (g) {
        return '<div class="os-group"><h4>' + esc(t(g.title)) + '</h4><ul>' + g.items.map(function (x) { return '<li><a href="' + esc(x.url) + '" target="_blank" rel="noopener noreferrer">' + esc(t(x)) + ' ↗</a></li>'; }).join("") + "</ul></div>";
      }).join("") + "</section>";
  }
  function sourcesBlock(id) {
    var list = POPUP_SOURCES[id]; if (!list) return "";
    return '<div class="m-sources"><h4>' + (yi() ? "ארכיוו מקורות" : "Archival sources") + '</h4><ul>' + list.map(function (x) { return '<li><a href="' + esc(x.url) + '" target="_blank" rel="noopener noreferrer">' + esc(t(x)) + " ↗</a></li>"; }).join("") + "</ul></div>";
  };
  // ---------- tree toolbar: jump-to-person search + branch filter ----------
  var NODE_COL = {}, NODE_TRACK = {};
  (function () {
    function w(items, col, tr) { items.forEach(function (it) { if (it.node) { NODE_COL[it.node.key] = col; NODE_TRACK[it.node.key] = tr; } if (it.pair) it.pair.forEach(function (q) { NODE_COL[q.key] = col; NODE_TRACK[q.key] = tr; }); if (it.tracks) it.tracks.forEach(function (x, i) { w(x, col, i); }); }); }
    D.COLUMNS.forEach(function (c) { w(c.chain, c.key, null); if (c.chain.hidden) c.chain.hidden.forEach(function (n) { NODE_COL[n.key] = c.key; }); });
  })();
  var PERSON_COL = { "matisyahu-hollender": "hollender", "chana-faiga-hollender": "zafir", "sib-shia": "shared", "sib-elyakim": "shared", "sib-mordechai": "shared", "sib-yisrael-yosef": "shared", "sib-esther-yenta": "shared", "sib-chaim-zanvil": "shared", "sib-moshe": "shared", "sib-sarah": "shared" };
  Object.keys(NODE_COL).forEach(function (k) { var n = chainNodes[k]; if (n.person && !n.detail && !PERSON_COL[n.person]) PERSON_COL[n.person] = NODE_COL[k]; });
  D.ALL_SIBLINGS.forEach(function (x) { if (!PERSON_COL[x.id]) PERSON_COL[x.id] = SIDE_BRANCH[x.side] || "shared"; });
  function branchName(b) {
    if (b === "shared") return yi() ? "משפחה" : "Family";
    var c = D.COLUMNS.find(function (x) { return x.key === b; });
    return c ? t(c.title) : b;
  }
  function treeTools() {
    var pills = [{ key: "all", label: yi() ? "אלע" : "All" }].concat(D.COLUMNS.map(function (c) { return { key: c.key, label: t(c.title) }; }));
    var ph = yi() ? "זוכט א נאמען, משפחה אדער שטאט…" : "Find a name, family or town…";
    return '<div class="tree-tools noprint">' +
      '<div class="tools-top">' +
      '<div class="psearch-wrap"><span class="psearch-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></span>' +
      '<input id="psearch" class="psearch" type="search" autocomplete="off" enterkeyhint="search" role="combobox" aria-expanded="false" aria-controls="sugg" aria-autocomplete="list" placeholder="' + esc(ph) + '" aria-label="' + esc(yi() ? "זוכן א מענטש" : "Search for a person") + '">' +
      '<button type="button" class="psearch-clear" id="psearchClear" hidden aria-label="' + esc(yi() ? "אויסמעקן" : "Clear") + '">×</button>' +
      '<div class="sugg" id="sugg" role="listbox" hidden></div></div></div>' +
      '<div class="pills branch-pills" role="group" aria-label="' + esc(yi() ? "צווייגן" : "Branches") + '">' + pills.map(function (p) { return '<button class="pill" data-branch="' + p.key + '" aria-pressed="' + (state.branch === p.key) + '" style="--b:' + COLORS[p.key === "all" ? "shared" : p.key] + '">' + (p.key !== "all" ? '<span class="pdot" aria-hidden="true"></span>' : "") + esc(p.label) + "</button>"; }).join("") + "</div></div>";
  }
  var SEARCH_INDEX = null;
  function norm(s) { return String(s || "").toLowerCase().replace(/[֑-ׇ]/g, "").replace(/["'’‘”“()★.,]/g, " ").replace(/\s+/g, " ").trim(); }
  // Spouses of the brothers and sisters (Shia on the Eisdorfer site, Yides on the Hollender site, and the in-laws)
  // get their own small card, opened from the Spouse pill, showing their husband or wife and their children.
  var KID_REL = {};
  (function () {
    var INLAW_CARDS = [
      {
        "sib": "sib-shia",
        "card": "inl-yides",
        "female": true,
        "branch": "shared",
        "role": {
          "en": "Wife of Shia Hollender",
          "yi": "ווייב פון יושע האללענדער"
        }
      },
      {
        "sib": "sib-elyakim",
        "card": "inl-henny",
        "female": true,
        "branch": "shared",
        "role": {
          "en": "Wife of Elyakim Tzvi (Hershy) Hollender",
          "yi": "ווייב פון אליקים צבי (הערשי) האללענדער"
        }
      }
    ];
    INLAW_CARDS.forEach(function (c) {
      var f = FAMILIES[c.sib]; if (!f || !f.spouse) return;
      var sp = f.spouse;
      f.spouse = Object.assign({}, sp, { open: c.card });
      EXTRA_PEOPLE[c.card] = { id: c.card, branch: c.branch, name: { yi: sp.yi, en: sp.en }, role: c.role };
      if (sp.img && !AVATARS[c.card]) AVATARS[c.card] = { src: sp.img, alt: { yi: sp.yi, en: sp.en }, caption: { yi: sp.yi, en: sp.en } };
      if (c.female && FEMALE_IDS.indexOf(c.card) < 0) FEMALE_IDS.push(c.card);
      var sx = sibling(c.sib);
      var back = { yi: "", en: "" };
      if (sx) {
        var info = D.SIDE_INFO[sx.side] || { surname: { yi: "", en: "" } };
        back = { yi: sx.name.yi + (info.surname && info.surname.yi ? " " + info.surname.yi : ""), en: (EN_EVERYDAY[c.sib] || sx.name.en) + (info.surname && info.surname.en ? " " + info.surname.en : "") };
      }
      back.open = c.sib;
      if (AVATARS[c.sib]) back.img = AVATARS[c.sib].src;
      var own = { spouse: back };
      if (f.children && f.children.length) own.children = f.children;
      FAMILIES[c.card] = own;
    });

    var KID_NAMESAKES = {
      "kid-avrum-yitzchok": {
        yi: "הייסט נאך זיין עלטער-זיידן ר' אברהם יצחק אייזדארפער ז\"ל",
        en: "Named after his great-grandfather R' Avraham Yitzchak Eisdorfer z\"l"
      },
      "kid-shloma-zev": {
        yi: "הייסט נאך זיין עלטער-זיידן ר' שלמה זאב ברייער ז\"ל",
        en: "Named after his great-grandfather Reb Shlomo Zev Breier z\"l"
      }
    };
    Object.keys(FAMILIES).forEach(function (sibId) {
      if (!/^sib-/.test(sibId)) return;
      var f = FAMILIES[sibId];
      if (!f || !f.children || !f.children.length) return;
      var sx = sibling(sibId);
      var info = (sx && D.SIDE_INFO[sx.side]) || { surname: { yi: "", en: "" } };
      var p1Yi = sx ? sx.name.yi : "";
      var p1En = sx ? (EN_EVERYDAY[sibId] || sx.name.en) : "";
      var surYi = (sibId === "sib-yides") ? "האללענדער" : (info.surname && info.surname.yi ? info.surname.yi : "");
      var surEn = (sibId === "sib-yides") ? "Hollender" : (info.surname && info.surname.en ? info.surname.en : "");
      var sp = f.spouse;
      var p2Yi = sp ? sp.yi.replace(/\s*\([^)]*\)/g, "").replace(/\s+(האללענדער|אייזדארפער|בראדי)$/, "").trim() : "";
      var p2En = sp ? sp.en.replace(/\s*\([^)]*\)/g, "").replace(/\s+(Hollender|Eisdorfer|Brody)$/, "").trim() : "";
      var parentIds = [sibId];
      if (sp && sp.open) parentIds.push(sp.open);
      var kidBranch = (sx && SIDE_BRANCH[sx.side]) || "shared";
      var assigned = [];
      f.children.forEach(function (c, idx) {
        if (!c || !c.img || c.open) return;
        var kidId = "";
        if ((sibId === "sib-shia" || sibId === "sib-yides") && c.en === "Avrum Yitzchok") kidId = "kid-avrum-yitzchok";
        else if ((sibId === "sib-shia" || sibId === "sib-yides") && c.en === "Shloma Zev") kidId = "kid-shloma-zev";
        else kidId = "kid-" + sibId.replace(/^sib-/, "") + "-" + idx;
        c.open = kidId;
        assigned.push(kidId);
        var fullYi = c.yi + (surYi ? " " + surYi : "");
        var fullEn = c.en + (surEn ? " " + surEn : "");
        var roleYi = (p1Yi && p2Yi) ? ("קינד פון " + p1Yi + " און " + p2Yi + (surYi ? " " + surYi : "")) : ("קינד פון " + p1Yi + (surYi ? " " + surYi : ""));
        var roleEn = (p1En && p2En) ? ("Child of " + p1En + " & " + p2En + (surEn ? " " + surEn : "")) : ("Child of " + p1En + (surEn ? " " + surEn : ""));
        var ep = { id: kidId, branch: kidBranch, name: { yi: fullYi, en: fullEn }, role: { yi: roleYi, en: roleEn } };
        if (KID_NAMESAKES[kidId]) ep.namesake = KID_NAMESAKES[kidId];
        EXTRA_PEOPLE[kidId] = ep;
        if (!AVATARS[kidId]) AVATARS[kidId] = { src: c.img, full: c.full || c.img, alt: { yi: fullYi, en: fullEn }, caption: c.cap || { yi: fullYi, en: fullEn } };
      });
      assigned.forEach(function (kidId) {
        KID_REL[kidId] = { parents: parentIds.slice(), siblings: assigned.filter(function (x) { return x !== kidId; }) };
      });
    });
    Object.keys(AVATARS).forEach(function (k) { var src = AVATARS[k].src; if (!AVATAR_OWNER[src] || EN_EVERYDAY[k]) AVATAR_OWNER[src] = k; });
  })();
  function searchIndex() {
    if (SEARCH_INDEX) return SEARCH_INDEX;
    var items = [], seen = {};
    function add(id, label, extra, sub) {
      var key = searchKey(id);
      if (id === "shia-yides") { if (seen[key]) { seen[key].hay += " " + norm(extra + " " + label.yi + " " + label.en); return; } label = (sibling(key) || {}).name ? { yi: sibling(key).name.yi + " " + D.SIDE_INFO.shia.surname.yi, en: sibling(key).name.en + " " + D.SIDE_INFO.shia.surname.en } : label; extra += " " + label.yi + " " + label.en; sub = null; }
      if (seen[key]) { seen[key].hay += " " + norm(extra + " " + label.en); return; }
      var it = { id: key, label: label, sub: sub || "", hay: norm(label.yi + " " + label.en + " " + extra) };
      seen[key] = it; items.push(it);
    }
    D.PEOPLE.forEach(function (p) { add(p.id, EN_EVERYDAY[p.id] ? { yi: p.name.yi, en: EN_EVERYDAY[p.id] } : p.name, [t2(p.role), t2(p.towns), t2(p.dates), t2(D.TAGS[p.id])].join(" "), p.role); });
    D.ALL_SIBLINGS.forEach(function (x) { var info = D.SIDE_INFO[x.side]; add(x.id, { yi: x.name.yi + (info.surname.yi ? " " + info.surname.yi : ""), en: EN_EVERYDAY[x.id] ? (EN_EVERYDAY[x.id] + ((x.side === "shia" || x.side === "yides") && info.surname.en ? " " + info.surname.en : "")) : x.name.en + (info.surname.en ? " " + info.surname.en : "") }, t2(info.strip) + " " + x.name.en, info.strip); });
    Object.keys(chainNodes).forEach(function (k) { var n = chainNodes[k]; if (n.detail) add(k, { yi: n.name.yi.replace(/^★\s*/, ""), en: n.name.en.replace(/^★\s*/, "") }, t2(n.tag) + " " + t2(n.detail.role), n.detail.role || n.tag); });
    Object.keys(EXTRA_PEOPLE).forEach(function (k) { var ep = EXTRA_PEOPLE[k]; add(ep.id || k, ep.name, [t2(ep.role), t2(ep.towns), t2(ep.dates)].join(" "), ep.role); });
    NAME_LINKS.forEach(function (e) { var it = seen[searchKey(e[0])]; if (it) it.hay += " " + e[1].map(norm).join(" "); });
    SEARCH_INDEX = items;
    return items;
  }
  function t2(b) { return b ? (b.yi || "") + " " + (b.en || "") : ""; }
  // the parents' sibling-list ids and the old combined Shia & Yides card all open the one canonical card
  var ID_ALIAS = { "gp-h-4": "matisyahu-hollender", "gp-z-3": "chana-faiga-hollender" };
  function canon(id) {
    if (ID_ALIAS[id]) return ID_ALIAS[id];
    if (person(id) || sibling(id)) return id;
    var n = chainNodes[id];
    if (n && n.person && !n.detail) return n.person;
    return id;
  }
  function searchPeople(q) {
    q = norm(q); if (!q) return [];
    var words = q.split(" ");
    return searchIndex().map(function (it) {
      if (!words.every(function (wd) { return (" " + it.hay).indexOf(" " + wd) >= 0; })) return null;
      var lab = norm(it.label.yi + " " + it.label.en);
      var score = lab.indexOf(q) === 0 ? 0 : lab.indexOf(q) >= 0 ? 1 : 2;
      return { it: it, score: score };
    }).filter(Boolean).sort(function (a, b) { return a.score - b.score; }).slice(0, 8).map(function (x) { return x.it; });
  }
  var suggActive = -1;
  function renderSugg() {
    var inp = document.getElementById("psearch"), box = document.getElementById("sugg"), clr = document.getElementById("psearchClear");
    if (!inp || !box) return;
    var q = inp.value;
    if (clr) clr.hidden = !q;
    if (!norm(q)) { box.hidden = true; inp.setAttribute("aria-expanded", "false"); suggActive = -1; return; }
    var res = searchPeople(q);
    suggActive = res.length ? 0 : -1;
    box.innerHTML = res.length ? res.map(function (it, i) {
      var br = PERSON_COL[it.id] || "shared";
      return '<button type="button" class="sugg-item' + (i === 0 ? " active" : "") + '" role="option" data-pick="' + esc(it.id) + '" style="--b:' + COLORS[br] + '">' + (avatarGroup(it.id, "av-sm") || '<span class="sugg-dot" aria-hidden="true"></span>') + '<span class="sugg-txt"><span class="sugg-nm">' + esc(t(it.label)) + '</span>' + (it.sub ? '<span class="sugg-sub">' + esc(t(it.sub)) + '</span>' : "") + '</span><span class="sugg-br">' + esc(branchName(br)) + "</span></button>";
    }).join("") : '<div class="sugg-empty">' + (yi() ? "גארנישט געפונען" : "No matches") + "</div>";
    box.hidden = false; inp.setAttribute("aria-expanded", "true");
  }
  function hideSugg() { var box = document.getElementById("sugg"), inp = document.getElementById("psearch"); if (box) box.hidden = true; if (inp) inp.setAttribute("aria-expanded", "false"); }
  function clearSearch() { var inp = document.getElementById("psearch"), clr = document.getElementById("psearchClear"); if (inp) inp.value = ""; if (clr) clr.hidden = true; hideSugg(); }
  function pickPerson(id) {
    clearSearch();
    var inp = document.getElementById("psearch"); if (inp) inp.blur();
    revealCard(id);
    navStack = [];
    openDetail(id);
  }
  function revealCard(id) {
    id = canon(id);
    var s = sibling(id);
    if (s && !state.sibs[s.side]) state.sibs[s.side] = true;
    var col = PERSON_COL[id];
    if (state.branch !== "all" && col && col !== "shared" && col !== state.branch) state.branch = "all";
    if (state.tab !== "tree") { state.tab = "tree"; }
    renderAll();
    var nodes = Array.prototype.slice.call(document.querySelectorAll('#tree [data-pid="' + id + '"]'));
    
    var target = nodes.filter(function (n) { return n.offsetParent !== null; })[0] || nodes[0];
    
    if (!target) return;
    var card = target.classList.contains("sibrow") ? target : target;
    card.classList.add("hl-card");
    setTimeout(function () { card.classList.remove("hl-card"); }, 3200);
    if (tpzMobile() && card.closest && card.closest("#tpzStage")) { tpzReveal(card); return; }
    try { card.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) { card.scrollIntoView(); }
  }

  // ---------- lineage relationships (walkable profile chips) ----------
  var REL = {
    "sib-shia": { parents: ["matisyahu-hollender", "chana-faiga-hollender"] },
    "matisyahu-hollender": { parents: ["yaakov-zalman-hollender", "frimet-hollender"], spouse: ["chana-faiga-hollender"], children: ["sib-shia"] },
    "chana-faiga-hollender": { parents: ["dovid-dov-zafir", "rivkah-zafir"], spouse: ["matisyahu-hollender"], children: ["sib-shia"] },
    "yaakov-zalman-hollender": { parents: ["getzil-hollender", "sarah-hollender"], spouse: ["frimet-hollender"] },
    "frimet-hollender": { parents: ["mordechai-hersh-weiss", "breindel-leah-weiss"], spouse: ["yaakov-zalman-hollender"] },
    "mordechai-hersh-weiss": { parents: ["h4b"], spouse: ["breindel-leah-weiss"], children: ["frimet-hollender"] },
    "breindel-leah-weiss": { parents: ["h4b-g"], spouse: ["mordechai-hersh-weiss"], children: ["frimet-hollender"] },
    "h4b": { parents: ["h5b-mw", "h5b-hn"], children: ["mordechai-hersh-weiss"] },
    "h5b-hn": { parents: ["h6b-mh", "h6b-sc"], children: ["h4b"] },
    "h6b-mh": { parents: ["h7b-yth"], children: ["h5b-hn"] },
    "h7b-yth": { parents: ["h8b-mgh"], children: ["h6b-mh"] },
    "h8b-mgh": { children: ["h7b-yth"] },
    "h6b-sc": { children: ["h5b-hn"] },
    "h5b-mw": { parents: ["h6b-ycw"], children: ["h4b"] },
    "h6b-ycw": { parents: ["h7b-tw"], children: ["h5b-mw"] },
    "h7b-tw": { children: ["h6b-ycw"] },
    "h4b-g": { parents: ["h5b-gp", "h5b-kl"], children: ["breindel-leah-weiss"] },
    "h5b-gp": { parents: ["h6b-yg", "h6b-st"], children: ["h4b-g"] },
    "h6b-yg": { parents: ["h7b-zup"], children: ["h5b-gp"] },
    "h7b-zup": { children: ["h6b-yg"] },
    "h6b-st": { children: ["h5b-gp"] },
    "h5b-kl": { children: ["h4b-g"] },
    "dovid-dov-zafir": { parents: ["chaim-zafir", "chaya-sarah-zafir"], spouse: ["rivkah-zafir"] },
    "rivkah-zafir": { parents: ["shia-eimer", "esther-yenta-eimer"], spouse: ["dovid-dov-zafir"] },
    "getzil-hollender": { parents: ["yisrael-moshe-hollender"], spouse: ["sarah-hollender"], children: ["yaakov-zalman-hollender"] },
    "yisrael-moshe-hollender": { parents: ["h_yz0", "h_am"], children: ["getzil-hollender"] },
    "h_yz0": { children: ["yisrael-moshe-hollender"] },
    "h_am": { children: ["yisrael-moshe-hollender"] },
    "sarah-hollender": { parents: ["h4"], spouse: ["getzil-hollender"], children: ["yaakov-zalman-hollender"] },
    "h4": { parents: ["h5f", "avraham-david-laks"], children: ["sarah-hollender"] },
    "h5f": { children: ["h4"] },
    "avraham-david-laks": { parents: ["h5b"], children: ["h4"] },
    "h5b": { parents: ["yisrael-dov-laks"], children: ["avraham-david-laks"] },
    "yisrael-dov-laks": { parents: ["h6b"], children: ["h5b"] },
    "h6b": { parents: ["h6c", "h8d"], children: ["yisrael-dov-laks"] },
    "h6c": { parents: ["buczacz-rav", "h8a", "h8c"], children: ["h6b"] },
    "buczacz-rav": { parents: ["h7b", "h8e"], children: ["h6c"] },
    "h7b": { parents: ["h7c"], children: ["buczacz-rav"] },
    "h7c": { children: ["h7b"] },
    "h8a": { parents: ["h8b"], children: ["h6c"] },
    "h8b": { children: ["h8a"] },
    "h8c": { children: ["h6c"] },
    "h8d": { children: ["h6b"] },
    "h8e": { children: ["buczacz-rav"] },
    "chaim-zafir": { parents: ["z4a"], spouse: ["chaya-sarah-zafir"], children: ["dovid-dov-zafir"] },
    "chaya-sarah-zafir": { parents: ["z4b"], spouse: ["chaim-zafir"], children: ["dovid-dov-zafir"] },
    "shia-eimer": { parents: ["z5a"], spouse: ["esther-yenta-eimer"], children: ["rivkah-zafir"] },
    "esther-yenta-eimer": { parents: ["z5b"], spouse: ["shia-eimer"], children: ["rivkah-zafir"] },
    "z4a": { parents: ["z4a-dd"], children: ["chaim-zafir"] }, "z4a-dd": { children: ["z4a"] },
    "z4b": { children: ["chaya-sarah-zafir"] },
    "z5a": { parents: ["z6a", "z6a2"], children: ["shia-eimer"] },
    "z5b": { parents: ["z6b", "z6b2"], children: ["esther-yenta-eimer"] },
    "z6a": { children: ["z5a"] },
    "z6a2": { children: ["z5a"] },
    "z6b": { children: ["z5b"] },
    "z6b2": { children: ["z5b"] }
  };
  var GP_PARENTS = { hollender: ["yaakov-zalman-hollender", "frimet-hollender"], zafir: ["dovid-dov-zafir", "rivkah-zafir"] };
  var GP_CHILD = { hollender: "matisyahu-hollender", zafir: "chana-faiga-hollender" };
  function relOf(id) {
    id = canon(id);
    var r = { parents: [], spouse: [], children: [], siblings: [] };
    var base = REL[id] || KID_REL[id] || {};
    ["parents", "spouse", "children", "siblings"].forEach(function (k) { r[k] = (base[k] || []).slice(); });
    var s = sibling(id);
    if (s) {
      var grp = siblingsOf(s.side).map(function (x) { return x.id; });
      r.siblings = grp.filter(function (x) { return x !== id; });
      if (s.side === "shia") {
        if (!r.parents.length) r.parents = ["matisyahu-hollender", "chana-faiga-hollender"];
      } else if (GP_PARENTS[s.side]) {
        r.parents = GP_PARENTS[s.side].slice();
        if (s.parent && GP_CHILD[s.side]) {
          var g = REL[GP_CHILD[s.side]] || {};
          r.spouse = (g.spouse || []).slice();
          r.children = siblingsOf("shia").map(function (x) { return x.id; });
        }
      }
    }
    var GP_MAIN = { hollender: ["yaakov-zalman-hollender", "frimet-hollender"], zafir: ["dovid-dov-zafir", "rivkah-zafir"] };
    Object.keys(GP_MAIN).forEach(function (side) {
      if (GP_MAIN[side].indexOf(id) < 0) return;
      siblingsOf(side).forEach(function (x) { var cid = x.parent ? GP_CHILD[side] : x.id; if (r.children.indexOf(cid) < 0) r.children.push(cid); });
    });
    var PAR_SIB_SIDE = { "matisyahu-hollender": "hollender", "chana-faiga-hollender": "zafir" };
    if (PAR_SIB_SIDE[id]) r.siblings = siblingsOf(PAR_SIB_SIDE[id]).filter(function (x) { return !x.parent; }).map(function (x) { return x.id; });
    if (id === "matisyahu-hollender" || id === "chana-faiga-hollender") siblingsOf("shia").forEach(function (x) { if (r.children.indexOf(x.id) < 0) r.children.push(x.id); });
    ["parents", "spouse", "children", "siblings"].forEach(function (k) {
      var out = [];
      r[k].forEach(function (x) { x = canon(x); if (x !== id && out.indexOf(x) < 0 && linkable(x)) out.push(x); });
      r[k] = out;
    });
    return r;
  }
  var REL_CHIP = {
    // parents' cards: the Child chip names their own child
    "h5f>h4": { en: "R' Mordechai Friedman z\"l", yi: "ר' מרדכי פריעדמאן ז\"ל" },
    "h5b-mw>h4b": { en: "R' Yosef Chaim HaKohen Weiss z\"l", yi: "ר' יוסף חיים הכהן ווייס ז\"ל" },
    "h5b-gp>h4b-g": { en: "R' Yitzchok Guttman z\"l", yi: "ר' יצחק גוטמאן ז\"ל" },
    "h5b-kl>h4b-g": { en: "Frimet Guttman (Klein) a\"h", yi: "פרומעט גוטמאן (קליין) ע\"ה" },
    "h6b-ycw>h5b-mw": { en: "R' Mordechai Weiss z\"l", yi: "ר' מרדכי ווייס ז\"ל" },
    "h5b-mw>h6b-ycw": { en: "R' Yosef Chaim Weiss z\"l (father of R' Mordechai)", yi: "ר' יוסף חיים ווייס ז\"ל (טאטע פון ר' מרדכי)" },
    "h6b-mh>h5b-hn": { en: "R' Alexander Aryeh Honig HaCohen z\"l", yi: "ר' אלכסנדר אריה הכהן האניג ז\"ל" },
    "h6b-sc>h5b-hn": { en: "Ida Idel Honig (Schenker) a\"h", yi: "איידא איידל האניג (שענקער) ע\"ה" },
    "h5b-hn>h6b-mh": { en: "R' Moshe & Ettel Honig (parents of R' Alexander Aryeh)", yi: "ר' משה און עטל האניג (עלטערן פון ר' אלכסנדר אריה)" },
    "h5b-hn>h6b-sc": { en: "R' Yaakov Yitzchak & Perl Schenker (parents of Ida Idel)", yi: "ר' יעקב יצחק און פערל שענקער (עלטערן פון איידא איידל)" },
    "h7b-yth>h6b-mh": { en: "R' Moshe Honig z\"l", yi: "ר' משה האניג ז\"ל" },
    "h6b-mh>h7b-yth": { en: "R' Yitzchak Tzvi & Maria Anna Honig (parents of R' Moshe)", yi: "ר' יצחק צבי און מאריא אנא האניג (עלטערן פון ר' משה)" },
    "h8b-mgh>h7b-yth": { en: "R' Yitzchak Tzvi (Herman) Honig z\"l", yi: "ר' יצחק צבי (הערמאן) האניג ז\"ל" },
    "h6b-yg>h5b-gp": { en: "R' Elyakim Getzel Guttmann z\"l", yi: "ר' אליקים געציל גוטמאן ז\"ל" },
    "h6b-st>h5b-gp": { en: "Esther Guttmann (Tischler) a\"h", yi: "אסתר גוטמאן (טישלער) ע\"ה" },
    "h5b-gp>h6b-yg": { en: "R' Yitzchak & Sarah Guttmann (parents of R' Elyakim Getzel)", yi: "ר' יצחק און שרה גוטמאן (עלטערן פון ר' אליקים געציל)" },
    "h5b-gp>h6b-st": { en: "R' Shmuel & Fani Tischler (parents of Esther)", yi: "ר' שמואל און פאני טישלער (עלטערן פון אסתר)" },
    "h7b-zup>h6b-yg": { en: "R' Yitzchak Guttmann z\"l", yi: "ר' יצחק גוטמאן ז\"ל" },
    "h_yz0>yisrael-moshe-hollender": { en: "R' Yisrael Moshe Hollender הי\"ד", yi: "ר' ישראל משה האללענדער הי\"ד" },
    "h_am>yisrael-moshe-hollender": { en: "Alta Mentza Golda Hollender הי\"ד", yi: "אלטא מענצא גאלדא האללענדער הי\"ד" },
    "avraham-david-laks>h4": { en: "Gittel (Laks)", yi: "גיטל (לאקס)" },
    "h5b>avraham-david-laks": { en: "Mekubal R' Avraham David Laks הי\"ד", yi: "המקובל ר' אברהם דוד לאקס הי\"ד" },
    "h4b>h5b-hn": {"en":"R' Alexander Aryeh & Ida Idel Honig (parents of Faiga)","yi":"ר' אלכסנדר אריה און איידא איידל האניג (עלטערן פון פייגא)"},
    "h5b-hn>h4b": {"en":"Faiga Weiss (Honig) a\"h","yi":"פייגא ווייס (האניג) ע\"ה"},
    "h4b>mordechai-hersh-weiss": { en: "R' Mordechai Tzvi (Hersh) Weiss z\"l", yi: "ר' מרדכי צבי (הערש) ווייס ז\"ל" },
    "h4b-g>breindel-leah-weiss": { en: "Breindel Leah Weiss (Guttman) a\"h", yi: "בריינדל לאה ווייס (גוטמאן) ע\"ה" },
    "z4a-dd>z4a": { en: "R' Ephraim Tzvi Zafir z\"l", yi: "ר' אפרים צבי זאפיר ז\"ל" },
    "z4a>chaim-zafir": { en: "R' Chaim Zafir z\"l", yi: "ר' חיים זאפיר ז\"ל" },
    "z4b>chaya-sarah-zafir": { en: "Baba Chaya Sarah (Gross) Zafir a\"h", yi: "באבא חיה שרה (גראס) זאפיר ע\"ה" },
    "z5a>shia-eimer": { en: "R' Shia Eimer z\"l", yi: "ר' יהושע איימער ז\"ל" },
    "z5b>esther-yenta-eimer": { en: "Esther Yenta (Steinberger) Eimer a\"h", yi: "אסתר יענטא (שטיינבערגער) איימער ע\"ה" },
    "z6a>z5a": { en: "R' Tzvi Eimer הי\"ד", yi: "ר' צבי איימער הי\"ד" },
    "z6a2>z5a": { en: "Feiga Eimer הי\"ד", yi: "פייגא איימער הי\"ד" },
    "z6b>z5b": { en: "R' Avraham Tzvi Steinberger הי\"ד", yi: "ר' אברהם צבי שטיינבערגער הי\"ד" },
    "z6b2>z5b": { en: "Rivkah (Schwartz) Steinberger הי\"ד", yi: "רבקה (שווארץ) שטיינבערגער הי\"ד" },
    "yisrael-moshe-hollender>h_yz0": { en: "R' Yaakov Zalman Fried (R' Yisrael Moshe's father)", yi: "ר' יעקב זלמן פריעד (ר' ישראל משה'ס טאטע)" },
    "yisrael-moshe-hollender>h_am": { en: "R' Avraham Moshe Schpindel (Alta Mentza Golda's father)", yi: "ר' אברהם משה שפינדל (אלטא מענצא גאלדא'ס טאטע)" },
    "mordechai-hersh-weiss>h4b": { en: "R' Yosef Chaim HaKohen Weiss (R' Mordechai Hersh's father)", yi: "ר' יוסף חיים הכהן ווייס (ר' מרדכי הערש'ס טאטע)" },
    "breindel-leah-weiss>h4b-g": { en: "R' Yitzchok & Frimet Guttman (Breindel Leah's parents)", yi: "ר' יצחק און פרומעט גוטמאן (בריינדל לאה'ס עלטערן)" },
    "chaim-zafir>z4a": { en: "R' Ephraim Tzvi & Henya Zafir (R' Chaim's parents)", yi: "ר' אפרים צבי און העניא זאפיר (ר' חיים'ס עלטערן)" },
    "chaya-sarah-zafir>z4b": { en: "R' Eliezer Zev (Gross) & Chana Feiga (Pasternak) (Baba Chaya Sarah's parents)", yi: "ר' אליעזר זאב (גראס) און חנה פייגא (פאסטערנאק) (באבא חיה שרה'ס עלטערן)" },
    "shia-eimer>z5a": { en: "R' Tzvi & Feiga Eimer הי\"ד (R' Shia's parents)", yi: "ר' צבי און פייגא איימער הי\"ד (ר' יהושע'ס עלטערן)" },
    "esther-yenta-eimer>z5b": { en: "R' Avraham Tzvi & Rivkah הי\"ד (Esther Yenta's parents)", yi: "ר' אברהם צבי און רבקה הי\"ד (אסתר יענטא'ס עלטערן)" },
    "z5a>z6a": { en: "R' Naftali Eimer (R' Tzvi's father)", yi: "ר' נפתלי איימער (ר' צבי'ס טאטע)" },
    "z5a>z6a2": { en: "R' Yitzchak Isaac (Feiga's father)", yi: "ר' יצחק אייזיק (פייגא'ס טאטע)" },
    "z5b>z6b": { en: "R' Yisrael Moshe & Freida Steinberger (R' Avraham Tzvi's parents)", yi: "ר' ישראל משה און פריידא שטיינבערגער (ר' אברהם צבי'ס עלטערן)" },
    "z5b>z6b2": { en: "R' Zev Dov & Chaya Schwartz (Rivkah's parents)", yi: "ר' זאב דוב און חיה שווארץ (רבקה'ס עלטערן)" }
  };
  function chipLabel(id) {
    var s0 = personLabel(id).replace(/^★\s*/, "");
    return s0;
  }
  function relChipText(from, to) { var o = REL_CHIP[from + ">" + to]; return o ? t(o) : chipLabel(to); }
  // parent cards show every known child: the direct-line child plus that child's brothers and sisters.
  var REL_ARROW_DOWN = '<svg class="rel-ico rel-arrow" viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" focusable="false"><path d="M12 4v15M5.5 12.5 12 19l6.5-6.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function cardSiblingGroups(id) {
    var p = person(id);
    if (p && p.siblingGroups) return p.siblingGroups;
    var n = chainNodes[id];
    if (n && n.detail && n.detail.siblingGroups) return n.detail.siblingGroups;
    return null;
  }
  function cardSiblings(id) {
    var p = person(id);
    if (p) return p.siblings || null;
    var n = chainNodes[id];
    if (n && n.detail) return n.detail.siblings || null;
    return null;
  }
  // Couple cards whose siblings list belongs to only ONE spouse: those brothers and sisters are children of that spouse's parents only.
  var SPOUSE_SIBS_OF = {};
  var KIDS_SKIP_PULL = {};
  var KIDS_EXTRA = {
    "avraham-david-laks": [
      { yi: "ר' יהוסף לאקס", en: "R' Yehosef Laks" }
    ]
  };
  function kidsOf(id, childIds) {
    var out = childIds.map(function (x) { return { id: x }; });
    var seenIds = childIds.slice(), seenNames = [];
    function add(sb) {
      if (sb.open) {
        var oid = canon(sb.open);
        if (seenIds.indexOf(oid) >= 0 || oid === id) return;
        seenIds.push(oid);
        if (linkable(oid)) { out.push({ id: oid }); return; }
      }
      var key = String(sb.en || sb.yi || "").toLowerCase().replace(/\(.*?\)/g, "").replace(/[^a-z\u0590-\u05ff]+/g, " ").trim();
      if (seenNames.indexOf(key) >= 0) return;
      seenNames.push(key);
      out.push({ text: sb });
    }
    if (!KIDS_SKIP_PULL[id]) childIds.forEach(function (c) {
      var groups = cardSiblingGroups(c);
      if (groups) {
        groups.forEach(function (g) { if (g.forParent && g.forParent !== id) return; (g.siblings || []).forEach(add); });
        // A grouped list (half-siblings) sits beside the plain siblings list; include those too unless they belong to the other spouse's parents.
        var plain = cardSiblings(c);
        if (plain && plain.length && !(SPOUSE_SIBS_OF[c] && SPOUSE_SIBS_OF[c].parent !== id)) plain.forEach(add);
        return;
      }
      var sibs = cardSiblings(c);
      if (!sibs || !sibs.length) return;
      if (SPOUSE_SIBS_OF[c] && SPOUSE_SIBS_OF[c].parent !== id) return;
      sibs.forEach(add);
    });
    (KIDS_EXTRA[id] || []).forEach(add);
    return out;
  }
  function relChips(id, famRows) {
    famRows = famRows || "";
    var r = relOf(id);
    var groups = [
      ["parents", { yi: "עלטערן", en: "Parents" }, '<svg class="rel-ico rel-arrow" viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" focusable="false"><path d="M12 20V5M5.5 11.5 12 5l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'],
      ["spouse", { yi: "מאן אדער ווייב", en: "Spouse" }, '<svg class="rel-ico rel-arrow" viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" focusable="false"><circle cx="9.2" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="14.8" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>'],
      ["children", { yi: "קינדער", en: "Children" }, '<svg class="rel-ico rel-arrow" viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" focusable="false"><path d="M12 4v15M5.5 12.5 12 19l6.5-6.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'],
      ["siblings", { yi: "געשוויסטער", en: "Siblings" }, '<svg class="rel-ico rel-arrow" viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" focusable="false"><path d="M4 12h16M8.5 7.5 4 12l4.5 4.5M15.5 7.5 20 12l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>']
    ];
    var rows = groups.filter(function (g) { return r[g[0]].length; }).map(function (g) {
      var ids = r[g[0]];
      var lbl = t(g[1]);
      if (g[0] === "spouse" && yi()) lbl = spouseLabelYi(id);
      if (g[0] === "children" && ids.length === 1) lbl = yi() ? "קינד" : "Child";
      if (g[0] === "parents" && ids.length === 1) lbl = yi() ? "עלטערן" : "Parents";
      var kids = g[0] === "children" ? kidsOf(id, ids) : null;
      if (kids) { if (kids.length === 1) lbl = yi() ? "קינד" : "Child"; else if (kids.length > 1) lbl = yi() ? "קינדער" : "Children"; }
      var chipsHtml = kids ? kids.map(function (k) {
        if (k.text) return '<span class="rel-chip rel-kid-plain">' + esc(t(k.text)) + "</span>";
        var x = k.id;
        var av2 = avatarGroup(x, "av-xs");
        return '<button type="button" class="rel-chip" data-walk="' + esc(x) + '" style="--b:' + COLORS[PERSON_COL[x] || "shared"] + '">' + av2 + '<span>' + esc(relChipText(id, x)) + "</span></button>";
      }).join("") : null;
      return '<div class="rel-row"' + (g[0] === "children" ? ' data-rel="children"' : '') + '><div class="rel-k"><span class="rel-ico" aria-hidden="true">' + (/^<svg/.test(g[2]) ? g[2] : esc(g[2])) + "</span>" + esc(lbl) + '</div><div class="rel-v">' + (chipsHtml !== null ? chipsHtml : ids.map(function (x) {
        var av = avatarGroup(x, "av-xs");
        var br = PERSON_COL[x] || "shared";
        return '<button type="button" class="rel-chip" data-walk="' + esc(x) + '" style="--b:' + COLORS[br] + '">' + av + '<span>' + esc(relChipText(id, x)) + "</span></button>";
      }).join("")) + "</div></div>";
    });
    if (famRows) {
      // Sibling spouse and children sit right after Parents and above Siblings, inside the one Family section.
      var at = rows.length;
      var sibIdx = -1, k = 0;
      groups.forEach(function (g) { if (!r[g[0]].length) return; if (g[0] === "siblings" && sibIdx < 0) sibIdx = k; k++; });
      if (sibIdx >= 0) at = sibIdx;
      rows.splice(at, 0, famRows);
    }
    if (!rows.length) return "";
    return '<div class="rels"><div class="rels-title">' + (yi() ? "משפחה" : "Family") + "</div>" + rows.join("") + "</div>";
  }
  function noStars(x) { return String(x || "").replace(/★\s*/g, "").replace(/\s{2,}/g, " ").trim(); }

  // Quiet subtitle under the name: branch, generation / role, Tzadik, with repeats dropped.
  function heroSub(d, tz) {
    function clean(x) { return String(x || "").replace(/★/g, "").replace(/\s+/g, " ").trim(); }
    function key(x) { return clean(x).toLowerCase().replace(/^\d+x\s+/, "").replace(/[^0-9a-z֐-׿]+/g, " ").trim(); }
    function same(a, b) { a = key(a); b = key(b); if (!a || !b) return false; if (a === b) return true; var sa = a.split(" ")[0], sb = b.split(" ")[0]; if (sa.length >= 4 && sa === sb) return true; return (" " + a + " ").indexOf(" " + b + " ") >= 0 || (" " + b + " ").indexOf(" " + a + " ") >= 0; }
    function genLevel(x) { x = clean(x); if (!x) return -1; if (/^(our children|אונזערע קינדער)$/i.test(x)) return 0; if (/^(parents|טאטע און מאמע)$/i.test(x) || /^(parents|טאטע און מאמע) \(/i.test(x)) return 1; if (/grand(parents|father|mother)|^זיידע \(|^באבע \(|^זיידעס און באבעס$/i.test(x)) return 2; var en = /^(\d)x great-grand/i.exec(x); if (en) return 3 + parseInt(en[1], 10); if (/^great-grand/i.test(x) || /^עלטער-זיידע|^עלטער-באבע/.test(x)) return 3; if (/^עלטער-עלטער-/.test(x)) return 4; if (/^אור-עלטער-עלטער-/.test(x)) return 5; if (/^אור-עלטער-זיידע|^אור-עלטער-באבע/.test(x)) return 5; return -1; }
    function isSib(x) { return /siblings?\b|געשוויסטער/i.test(x); }
    var branch = clean(branchName(d.branch));
    var badge = clean(d.badge);
    var roleParts = clean(d.role).split(/\s*·\s*/).map(clean).filter(Boolean);
    var out = [];
    // branch first (the generic "Family" label only when nothing else describes the person)
    if (d.branch && d.branch !== "shared") out.push(branch); else if (!badge && !roleParts.length && branch) out.push(branch);
    var keepBadge = !!badge;
    if (badge && roleParts.length) {
      if (roleParts.some(function (r) { return same(r, badge); })) keepBadge = false;
      var bg = genLevel(badge);
      if (bg >= 1 && roleParts.some(function (r) { return genLevel(r) === bg; })) keepBadge = false;
      if (isSib(badge) && roleParts.some(isSib)) { keepBadge = false; var si = roleParts.findIndex(isSib); if (badge.length > roleParts[si].length) roleParts[si] = badge; }
    }
    if (keepBadge && badge) {
      // a sibling-group badge like "Hollender, Shia's father's siblings" carries more than the generic "Hollender siblings" role
      out.push(badge);
    }
    roleParts.forEach(function (r) { if (out.indexOf(r) < 0) out.push(r); });
    // drop the branch name when the next part already starts with it ("Hollender · Hollender siblings")
    if (out.length > 1 && out[0] === branch && key(out[1]).indexOf(key(branch)) === 0) out.shift();
    if (tz && !out.some(function (o) { return /tzadik|צדיק/i.test(o); })) out.push(yi() ? "צדיק" : "Tzadik");
    return out;
  }
  // ---------- detail modal ----------
  var navStack = [], currentDetail = null;
  function openDetail(id, keepStack) {
    if (!keepStack) navStack = [];
    id = canon(id);
    var p = person(id), s = sibling(id), n = chainNodes[id];
    var d = { branch: "shared" };
    if (p) {
      d = { id: p.id, branch: p.branch, name: enName(p.id) || t(p.name), role: t(p.role), dates: t(p.dates), yahrzeit: t(p.yahrzeit), towns: t(p.towns), namesake: t(p.namesake), story: t(p.story), siblings: p.siblings, siblingsTitle: p.siblingsTitle, siblingGroups: p.siblingGroups, siblingsPartial: p.siblingsPartial, image: p.image, badge: t(D.GEN_SHORT[p.gen]) };
    } else if (s) {
      var info = D.SIDE_INFO[s.side];
      d = { id: s.id, branch: SIDE_BRANCH[s.side], name: enName(s.id) || (t(s.name) + (t(info.surname) ? " " + t(info.surname) : "")), role: (siblingRole(s) === null ? t(info.label) : siblingRole(s)) + (s.parent ? t(info.highlight) : ""), story: t(s.story) || t(info.parents), towns: t(s.towns), namesake: t(s.namesake), image: s.image, badge: "" };
    } else if (n && n.detail) {
      d = { id: n.key, branch: "shared", name: t(n.name), role: t(n.detail.role), story: t(n.detail.story), siblings: n.detail.siblings, siblingsTitle: n.detail.siblingsTitle, siblingGroups: n.detail.siblingGroups, dates: (/^(w_rap|w_man1|w_man2|h5b-hn)$/.test(n.key) && n.detail.dates) ? t(n.detail.dates) : "", yahrzeit: (/^(w_rap|w_man1|w_man2)$/.test(n.key) && n.detail.yahrzeit) ? t(n.detail.yahrzeit) : "" };
      // find column branch
      D.COLUMNS.forEach(function (c) { var found = false; (function w(items) { items.forEach(function (it) { if (it.node && it.node.key === n.key) found = true; if (it.pair) it.pair.forEach(function (q) { if (q.key === n.key) found = true; }); if (it.tracks) it.tracks.forEach(w); }); })(c.chain); if (found) d.branch = c.key; });
    } else if (n && n.person) { return openDetail(n.person, true); }
    else if (EXTRA_PEOPLE[id]) { var ep = EXTRA_PEOPLE[id]; d = { id: ep.id, branch: ep.branch, name: t(ep.name), role: t(ep.role), dates: t(ep.dates), towns: t(ep.towns), namesake: t(ep.namesake), story: t(ep.story) }; }
    else return;
    var img = d.image || (d.id ? imageFor(d.id) : null);
    var cp = d.id ? couplePortraits(d.id) : null;
    var pav = d.id ? avatarObj(d.id) : null;
    if (pav && (MODERN_PORTRAIT.indexOf(d.id) >= 0 || !img)) img = pav;
    function hav(a, cap) { return '<span class="av av-zoom" data-zoom="' + esc(a.full || a.src) + '" data-cap="' + esc(cap || "") + '" role="button" tabindex="0" title="' + esc(cap || "") + '"><img src="' + esc(a.src) + '" alt="' + esc(cap || "") + '"></span>'; }
    var av = pav ? hav(pav, avCap(pav, t(pav.alt) || d.name)) : "";
    if (cp && cp.length > 1) av = '<span class="avpair">' + cp.map(function (a) { return hav(a, avCap(a, t(a.caption) || t(a.alt))); }).join("") + "</span>";
    else if (cp && cp.length === 1) av = hav(cp[0], t(cp[0].caption) || t(cp[0].alt) || d.name);
    var tz = /★/.test(d.name) || /★/.test(d.role || "") || (d.id && chainIsTzadik(d.id));
    var sub = heroSub(d, tz);
    var h = '<div class="m-hero' + (av ? "" : " no-av") + '">' + (av ? '<div class="m-portrait">' + av + "</div>" : "") +
      '<div class="m-name">' + esc(noStars(d.name)) + "</div>" +
      (sub.length ? '<div class="m-sub">' + sub.map(function (x, i) { return (i ? '<span class="m-sub-dot" aria-hidden="true">·</span>' : "") + (/^(Tzadik|צדיק)$/.test(x) ? '<span class="m-sub-tz"><span aria-hidden="true">★</span> ' + esc(x) + "</span>" : linkPeople(x, d.id, "span")); }).join("") + "</div>" : "") + "</div>";
    var facts = "";
    if (d.dates) facts += '<div class="m-line m-dates">' + esc(d.dates) + "</div>";
    if (d.yahrzeit) facts += '<div class="m-line"><b>' + (yi() ? "יארצייט: " : "Yahrzeit: ") + "</b>" + esc(d.yahrzeit) + "</div>";
    if (d.towns) facts += '<div class="m-line"><b>' + (yi() ? "ערטער: " : "Places: ") + "</b>" + esc(d.towns) + "</div>";
    if (d.namesake) facts += '<div class="m-line"><b>' + (yi() ? "נאמען: " : "Namesake: ") + "</b>" + linkPeople(d.namesake, d.id, "span") + "</div>";
    if (facts) h += '<div class="m-facts">' + facts + "</div>";
    if (d.story) h += '<div class="m-story">' + linkPeople(d.story, d.id, "span") + "</div>";
    h += relChips(d.id, (s || EXTRA_PEOPLE[d.id]) ? familyBlock(d.id) : "");
    if (d.siblingGroups && d.siblingGroups.length) {
      d.siblingGroups.forEach(function (g) {
        if (!g.siblings || !g.siblings.length) return;
        h += '<div class="m-sibs"><div class="m-sibs-title">' + esc(g.title ? t(g.title) : (yi() ? "געשוויסטער" : "Siblings")) + '</div><div class="m-sibs-list">' +
          g.siblings.map(function (sb) { return sb.open ? '<button type="button" class="msib-chip msib-open" data-walk="' + esc(sb.open) + '">' + esc(t(sb)) + '</button>' : '<span class="msib-chip">' + esc(t(sb)) + '</span>'; }).join("") +
          '</div></div>';
      });
    }
    if (d.siblings && d.siblings.length) {
      h += '<div class="m-sibs"><div class="m-sibs-title">' + esc(d.siblingsTitle ? t(d.siblingsTitle) : (yi() ? "געשוויסטער" : "Siblings")) + '</div><div class="m-sibs-list">' +
        d.siblings.map(function (sb) { return sb.open ? '<button type="button" class="msib-chip msib-open" data-walk="' + esc(sb.open) + '">' + esc(t(sb)) + '</button>' : '<span class="msib-chip">' + esc(t(sb)) + '</span>'; }).join("") +
        '</div></div>';
    }
    var normSrc = function (u) { return String(u || "").split("?")[0].replace(/^\.\//, "").replace(/(^|\/)av-/, "$1"); };
    var shownSrc = {};
    // New round-avatar portraits whose full booklet page is already in this pop-up: keep them in the header only, not as big boxes.
    var HEADER_ONLY = { "mordechai-hersh-weiss": ["photos/av-mordechai-hersh-weiss.jpg", "photos/mordechai-hersh-weiss-portrait.jpg"], "breindel-leah-weiss": ["photos/av-breindel-leah-weiss.jpg"], "esther-yenta-eimer": ["photos/av-esther-yenta-eimer.jpg", "photos/esther-yenta-eimer-portrait.jpg"], "chaim-zafir": ["photos/av-chaim-zafir.jpg"], "chaya-sarah-zafir": ["photos/av-chaya-sarah-zafir.jpg"] };
    (HEADER_ONLY[d.id] || []).forEach(function (u) { shownSrc[normSrc(u)] = true; });
    var px = POPUP_PHOTOS[d.id];
    if (px) {
      px.forEach(function (a) { shownSrc[normSrc(a.src)] = true; });
      h += '<div class="m-strip-title">' + (yi() ? "בילדער" : "Photos") + '</div><div class="m-photos m-strip">' + px.map(function (a) { return '<figure><img loading="lazy" decoding="async" src="' + esc(a.src) + '" alt="' + esc(t(a.title)) + '" data-zoom="' + esc(a.src) + '" data-cap="' + esc(t(a.title)) + (a.sub ? ", " + esc(t(a.sub)) : "") + '"><figcaption>' + linkPeople(t(a.title), d.id, "span") + (a.sub ? '<div class="arch-note">' + linkPeople(t(a.sub), d.id, "span") + '</div>' : "") + (a.url ? '<a class="srclink" href="' + esc(a.url) + '" target="_blank" rel="noopener">' + (yi() ? "מקור: Library of Congress ↗" : "Source: Library of Congress ↗") + '</a>' : "") + '</figcaption></figure>'; }).join("") + "</div>";
    }
    var cpExtra = cp ? cp.filter(function (a) { return !shownSrc[normSrc(a.src)]; }) : [];
    if (cpExtra.length > 1 && (!img || cpExtra.some(function (a) { return MODERN_SRC.indexOf(a.src) >= 0; }))) {
      cpExtra.forEach(function (a) { shownSrc[normSrc(a.src)] = true; });
      h += '<div class="m-couple">' + cpExtra.map(function (a) { return '<figure><img src="' + esc(a.src) + '" alt="' + esc(t(a.alt)) + '" data-zoom="' + esc(a.src) + '"><figcaption>' + linkPeople(avCap(a, t(a.caption)), d.id, "span") + "</figcaption></figure>"; }).join("") + "</div>";
    } else if (img && !shownSrc[normSrc(img.src)] && !(d.id && (/^sib-/.test(d.id) || /^inl-/.test(d.id) || /^kid-/.test(d.id) || PARENT_PROFILE_IDS.indexOf(d.id) >= 0) && pav && img.src === pav.src)) {
      
      shownSrc[normSrc(img.src)] = true;
      h += '<div class="m-img"><img src="' + esc(img.src) + '" alt="' + esc(t(img.alt)) + '" data-zoom="' + esc(img.src) + '"><div class="m-cap">' + linkPeople(avCap(img, t(img.caption)), d.id, "span") + "</div></div>";
      cpExtra.forEach(function (a) { if (!shownSrc[normSrc(a.src)]) { shownSrc[normSrc(a.src)] = true; h += '<div class="m-img"><img src="' + esc(a.src) + '" alt="' + esc(t(a.alt)) + '" data-zoom="' + esc(a.src) + '"><div class="m-cap">' + linkPeople(avCap(a, t(a.caption)), d.id, "span") + "</div></div>"; } });
    } else if (cpExtra.length === 1 && !shownSrc[normSrc(cpExtra[0].src)]) {
      var only = cpExtra[0];
      shownSrc[normSrc(only.src)] = true;
      h += '<div class="m-img"><img src="' + esc(only.src) + '" alt="' + esc(t(only.alt)) + '" data-zoom="' + esc(only.src) + '"><div class="m-cap">' + linkPeople(avCap(only, t(only.caption)), d.id, "span") + "</div></div>";
    }
    h += sourcesBlock(d.id);
    var m = document.getElementById("modal");
    m.classList.remove("town-sheet");
    m.classList.add("person-sheet");
    currentTownSheet = null;
    m.style.setProperty("--b", COLORS[d.branch] || COLORS.shared);
    m.querySelector(".m-body").innerHTML = h;
    currentDetail = d.id;
    var back = m.querySelector(".sheet-back");
    back.hidden = !navStack.length;
    back.innerHTML = '<span aria-hidden="true">' + (yi() ? "→" : "←") + '</span><span class="sbtn-lbl">' + esc(yi() ? "צוריק" : "Back") + "</span>";
    back.setAttribute("aria-label", yi() ? "צוריק" : "Back");
    m.querySelector(".close").setAttribute("aria-label", yi() ? "פארמאכן" : "Close");
    m.querySelector(".sheet-title").textContent = "";
    m.setAttribute("aria-label", d.name);
    m.querySelector(".m-scroll").scrollTop = 0;
    document.getElementById("overlay").hidden = false;
    document.body.classList.add("sheet-open");
  }
  // Town pop-up: tapping a town dot or label on the Roots Map opens that town's card details in the same sheet as a person's profile.
  var currentTownSheet = null;
  function openTownSheet(id) {
    var tw = D.TOWNS.find(function (x) { return x.id === id; });
    if (!tw) return;
    navStack = [];
    currentDetail = null;
    currentTownSheet = id;
    var brs = townBranches(id);
    var name = t(tw.name) || t(MAP_SHORT[id]);
    var region = t(tw.category);
    var line = t(MAP_LINE[id]);
    var note = t(tw.note);
    var detail = t(tw.detail);
    var badges = brs.map(function (b) { return '<span class="bbadge tp-badge" style="--b:' + COLORS[b] + '"><span class="pdot" aria-hidden="true"></span>' + esc(branchShort(b)) + '</span>'; }).join("");
    var h = '<div class="town-pop" style="--b:' + (townColor(id)) + '">' +
      '<div class="tp-head"><span class="tp-dot" aria-hidden="true"></span><div class="tp-titles"><h2 class="tp-name">' + esc(name) + '</h2>' +
      (region ? '<div class="tp-region">' + esc(region) + '</div>' : "") + '</div></div>' +
      (badges ? '<div class="tp-badges">' + badges + '</div>' : "") +
      (line ? '<p class="tp-line">' + linkPeople(line, null, "span") + '</p>' : "") +
      (detail && detail !== line ? '<p class="tp-detail">' + linkPeople(detail, null, "span") + '</p>' : "") +
      (note && note !== line && note !== detail ? '<p class="tp-note">' + linkPeople(note, null, "span") + '</p>' : "") +
      (tw.people && t(tw.people) ? '<p class="tp-people">' + linkPeople(t(tw.people), null, "span") + '</p>' : "") +
      ((MAP_PEOPLE[id] || []).length ? '<div class="tp-fam"><div class="tp-fam-title">' + esc(yi() ? "משפחה" : "Family") + '</div>' + mapChips(id) + '</div>' : "") +
      '</div>';
    var m = document.getElementById("modal");
    m.classList.add("town-sheet");
    m.classList.remove("person-sheet");
    m.style.setProperty("--b", townColor(id));
    m.querySelector(".m-body").innerHTML = h;
    var back = m.querySelector(".sheet-back");
    back.hidden = true;
    m.querySelector(".close").setAttribute("aria-label", yi() ? "פארמאכן" : "Close");
    m.querySelector(".sheet-title").textContent = noStars(t(MAP_SHORT[id]) || name);
    m.setAttribute("aria-label", name);
    m.querySelector(".m-scroll").scrollTop = 0;
    document.getElementById("overlay").hidden = false;
    document.body.classList.add("sheet-open");
  }
  function chainIsTzadik(id) {
    if (chainNodes[id] && chainNodes[id].tzadik) return true;
    return Object.keys(chainNodes).some(function (k) { var n = chainNodes[k]; return n.person === id && !n.detail && n.tzadik; });
  }
  function walkTo(id) {
    id = canon(id);
    if (currentDetail && currentDetail !== id) navStack.push(currentDetail);
    openDetail(id, true);
  }
  function sheetBack() {
    var prev = navStack.pop();
    if (prev) openDetail(prev, true);
  }
  function closeDetail() { currentTownSheet = null; document.getElementById("modal").classList.remove("town-sheet"); document.getElementById("overlay").hidden = true; document.body.classList.remove("sheet-open"); navStack = []; currentDetail = null; }

  function printTitle(k) {
    var tb = TABS.find(function (x) { return x.key === k; });
    return '<div class="print-title"><h2>' + esc(yi() ? tb.yi : tb.en) + "</h2></div>";
  }

  function renderAll() {
    renderHeader();
    TABS.forEach(function (tb) { document.getElementById("panel-" + tb.key).hidden = state.tab !== tb.key; });
    dtpSchedule();
    renderTree(); renderStories(); renderGallery(); renderDates(); if (state.tab === "map") renderMap();
  }

  // On touch screens the tap areas around pins and labels are enlarged, so crowded towns can overlap.
  // Pick whichever town's own pin or label is closest to where the finger landed.
  function nearestMapTown(e) {
    var eu = e.target.closest && e.target.closest(".roots-eu");
    if (!eu || typeof e.clientX !== "number" || (e.clientX === 0 && e.clientY === 0)) return null;
    var best = null, bestD = Infinity;
    function consider(id, r, isPin) {
      var dx, dy;
      if (isPin) {
        // distance to the pin center, so a selected pin's slightly bigger dot never swallows a neighbor
        dx = (r.left + r.right) / 2 - e.clientX;
        dy = (r.top + r.bottom) / 2 - e.clientY;
      } else {
        dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right);
        dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
      }
      var d = Math.sqrt(dx * dx + dy * dy) + (isPin ? 0 : 0.5);
      if (d < bestD) { bestD = d; best = id; }
    }
    eu.querySelectorAll(".rp-town[data-marker]").forEach(function (el) { consider(el.getAttribute("data-marker"), el.querySelector(".rp-dot").getBoundingClientRect(), true); });
    eu.querySelectorAll(".rp-label[data-mlabel]").forEach(function (el) { if (el.style.display !== "none") consider(el.getAttribute("data-mlabel"), el.getBoundingClientRect(), false); });
    return bestD <= 26 ? best : null;
  }
  document.addEventListener("click", function (e) {
    if (e.target.closest("#psearchClear")) { clearSearch(); var pi = document.getElementById("psearch"); if (pi) pi.focus(); return; }
    var pk = e.target.closest("[data-pick]");
    if (pk) { pickPerson(pk.getAttribute("data-pick")); return; }
    if (!e.target.closest(".psearch-wrap")) hideSugg();
    var wk = e.target.closest("[data-walk]");
    if (wk) { walkTo(wk.getAttribute("data-walk")); return; }
    if (e.target.closest(".sheet-back")) { sheetBack(); return; }
    var pl = e.target.closest("[data-open]");
    if (pl && pl.classList.contains("plink")) {
      // an inline name inside an open pop-up walks there (with Back); a name inside a clickable row (Dates) opens it directly
      if (pl.classList.contains("inline-person")) {
        e.preventDefault(); e.stopPropagation();
        var ovI = document.getElementById("overlay");
        if (!ovI.hidden && currentDetail && pl.closest("#modal")) walkTo(pl.dataset.open); else { navStack = []; openDetail(pl.dataset.open); }
        return;
      }
      document.getElementById("lb").hidden = true;
      var ov0 = document.getElementById("overlay");
      if (!ov0.hidden && currentDetail) walkTo(pl.dataset.open); else openDetail(pl.dataset.open);
      return;
    }
    var pc = e.target.closest("[data-place]");
    if (pc && !e.target.closest("[data-open]")) {
      if (pc.closest(".roots-eu") && (pc.classList.contains("rp-town") || pc.classList.contains("rp-label"))) {
        var tid = nearestMapTown(e) || pc.getAttribute("data-place");
        focusPlace(tid, true, true);
        openTownSheet(tid);
        return;
      }
      focusPlace(pc.getAttribute("data-place"), true); return;
    }
    var b = e.target.closest("button, img, [data-zoom]");
    // A photo inside a clickable card or row (no zoom of its own) should open that card, not swallow the tap
    if (b && b.tagName === "IMG" && b.dataset.zoom == null && !b.dataset.open) {
      var host = b.closest("button[data-open], [data-open], [data-zoom]");
      if (host) b = host;
    }
    if (!b) return;
    if (b.dataset.tab) { state.tab = b.dataset.tab; renderAll(); window.scrollTo({ top: 0 }); return; }
    if (b.dataset.tpz) {
      if (b.dataset.tpz === "in") tpzZoomBy(1.4, null, null, true);
      else if (b.dataset.tpz === "out") tpzZoomBy(1 / 1.4, null, null, true);
      else tpzFit(true);
      return;
    }
    if (b.dataset.branch) { state.branch = b.dataset.branch; tpz.key = null; renderTree(); return; }
    if (b.dataset.mapbranch) { state.mapBranch = b.dataset.mapbranch; state.town = null; renderMap(); return; }
    if (b.dataset.sib) { state.sibs[b.dataset.sib] = !state.sibs[b.dataset.sib]; renderTree(); return; }
    if (b.dataset.open) { if (e.sibRowHandled) return; navStack = []; openDetail(b.dataset.open); return; }
    if (b.dataset.town) { selectTown(b.dataset.town); return; }
    if (b.dataset.gf) { state.gfilter = b.dataset.gf; renderGallery(); return; }
    if (b.dataset.df) { state.dfilter = b.dataset.df; renderDates(); return; }
    if (b.dataset.lb != null) {
      var list = visibleGallery().map(function (g) { return { src: g.src, cap: t(g.title) + ", " + t(g.caption) }; });
      var ppl = visibleGallery().map(galleryPeople);
      list.forEach(function (x, j) { x.people = ppl[j]; x.g = visibleGallery()[j]; });
      openLb(null, null, list, +b.dataset.lb); return;
    }
    if (b.dataset.zoom) { openLb(b.dataset.zoom, b.dataset.cap || b.alt); return; }
    if (b.id === "langBtn") { state.lang = yi() ? "en" : "yi"; try { localStorage.setItem("fh-lang", state.lang); } catch (e2) {} closeDetail(); renderAll(); return; }
    if (b.id === "printBtn") { window.print(); return; }
    if (b.classList.contains("close")) { closeDetail(); return; }
    if (b.classList.contains("x")) { document.getElementById("lb").hidden = true; return; }
    if (b.classList.contains("prev")) { stepLb(yi() ? 1 : -1); return; }
    if (b.classList.contains("next")) { stepLb(yi() ? -1 : 1); return; }
  });
  // Sibling rows: open directly on the row's own click/tap (works on the first touch on iPhone)
  document.addEventListener("click", function (e) {
    var r = e.target && e.target.closest && e.target.closest(".sibrow[data-open]");
    if (r) { e.sibRowHandled = true; navStack = []; openDetail(r.dataset.open); }
  }, true);
  document.getElementById("overlay").addEventListener("click", function (e) { if (e.target.id === "overlay") closeDetail(); });
  document.getElementById("lb").addEventListener("click", function (e) { if (e.target.id === "lb") document.getElementById("lb").hidden = true; });
  document.addEventListener("input", function (e) { if (e.target && e.target.id === "psearch") renderSugg(); });
  document.addEventListener("focusin", function (e) { if (e.target && e.target.id === "psearch" && e.target.value) renderSugg(); });
  document.addEventListener("keydown", function (e) {
    if (e.target && e.target.id === "psearch") {
      var box = document.getElementById("sugg");
      var items = box && !box.hidden ? Array.prototype.slice.call(box.querySelectorAll(".sugg-item")) : [];
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        if (items.length) { e.preventDefault(); suggActive = (suggActive + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length; items.forEach(function (x, i) { x.classList.toggle("active", i === suggActive); }); items[suggActive].scrollIntoView({ block: "nearest" }); }
        return;
      }
      if (e.key === "Enter") { e.preventDefault(); if (items.length) pickPerson(items[Math.max(0, suggActive)].getAttribute("data-pick")); return; }
      if (e.key === "Escape") { if (box && !box.hidden) { hideSugg(); } else { e.target.value = ""; renderSugg(); } return; }
    }
    if (e.key === "Escape") { if (!document.getElementById("lb").hidden) document.getElementById("lb").hidden = true; else closeDetail(); }
    if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches('span.inline-person[data-open]')) { e.preventDefault(); e.target.click(); return; }
    if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches('[role="button"][data-zoom]')) { e.preventDefault(); openLb(e.target.dataset.zoom, e.target.dataset.cap || ""); }
    var lb = document.getElementById("lb");
    if (!lb.hidden && e.key === "ArrowLeft") stepLb(-1);
    if (!lb.hidden && e.key === "ArrowRight") stepLb(1);
  });

  // ---------- Dates tab (yahrzeits and birthdays, by the Hebrew calendar) ----------
  var DATE_EVENTS = [
    { type: "yahrzeit", open: "sarah-hollender", m: "Nisan", d: 26, name: { yi: "שרה האללענדער (פריעדמאן) ע\"ה", en: "Sarah Hollender (Friedman) a\"h" }, heb: { yi: "כ\"ו ניסן", en: "26 Nissan" } },
    { type: "yahrzeit", open: "getzil-hollender", m: "Kislev", d: 21, name: { yi: "ר' אליקים צבי (געציל) האללענדער ז\"ל", en: "R' Elyakim Tzvi (Getzil) Hollender z\"l" }, heb: { yi: "כ\"א כסלו", en: "21 Kislev" } },
    { type: "yahrzeit", open: "chaim-zafir", m: "Sivan", d: 21, name: { yi: "ר' חיים זאפיר ז\"ל", en: "R' Chaim Zafir z\"l" }, heb: { yi: "כ\"א סיון", en: "21 Sivan" } },
    { type: "yahrzeit", open: "chaya-sarah-zafir", m: "Kislev", d: 28, name: { yi: "באבא חיה שרה (גראס) זאפיר ע\"ה", en: "Baba Chaya Sarah (Gross) Zafir a\"h" }, heb: { yi: "כ\"ח כסלו", en: "28 Kislev" } },
    { type: "yahrzeit", open: "esther-yenta-eimer", m: "Nisan", d: 10, name: { yi: "אסתר יענטא (שטיינבערגער) איימער ע\"ה", en: "Esther Yenta (Steinberger) Eimer a\"h" }, heb: { yi: "י' ניסן", en: "10 Nissan" } },
    { type: "yahrzeit", open: "shia-eimer", m: "Tevet", d: 17, name: { yi: "ר' יהושע איימער ז\"ל", en: "R' Shia Eimer z\"l" }, heb: { yi: "י\"ז טבת", en: "17 Tevet" } },
    { type: "yahrzeit", open: "yisrael-moshe-hollender", m: "Kislev", d: 20, name: { yi: "ר' ישראל משה האללענדער הי\"ד", en: "R' Yisrael Moshe Hollender הי\"ד" }, heb: { yi: "כ' כסלו", en: "20 Kislev" } },
    { type: "yahrzeit", open: "yisrael-moshe-hollender", m: "Iyyar", d: 25, name: { yi: "אלטא מענצא גאלדא האללענדער הי\"ד", en: "Alta Mentza Golda Hollender הי\"ד" }, heb: { yi: "כ\"ה אייר", en: "25 Iyar" } },
    { type: "yahrzeit", open: "avraham-david-laks", m: "Elul", d: 18, name: { yi: "המקובל ר' אברהם דוד לאקס הי\"ד", en: "Mekubal R' Avraham David Laks הי\"ד" }, heb: { yi: "י\"ח אלול", en: "18 Elul" } },
    { type: "yahrzeit", open: "avraham-david-laks", m: "Kislev", d: 14, name: { yi: "חיה רחל לאקס ע\"ה", en: "Chaya Rachel Laks a\"h" }, heb: { yi: "י\"ד כסלו", en: "14 Kislev" } },
    { type: "birthday", open: "chaim-zafir", m: "Elul", d: 15, name: { yi: "ר' חיים זאפיר ז\"ל", en: "R' Chaim Zafir z\"l" }, heb: { yi: "ט\"ו אלול", en: "15 Elul" }, born: 5674 },
    { type: "birthday", open: "chaya-sarah-zafir", m: "Av", d: 26, name: { yi: "באבא חיה שרה (גראס) זאפיר ע\"ה", en: "Baba Chaya Sarah (Gross) Zafir a\"h" }, heb: { yi: "כ\"ו אב", en: "26 Av" }, born: 5682 },
    { type: "birthday", open: "sarah-hollender", m: "Shevat", d: 14, name: { yi: "שרה האללענדער (פריעדמאן) ע\"ה", en: "Sarah Hollender (Friedman) a\"h" }, heb: { yi: "י\"ד שבט", en: "14 Shevat" }, born: 5689 },
    { type: "birthday", open: "h4b", m: "Av", d: 2, name: { yi: "ר' יוסף חיים הכהן ווייס ז\"ל", en: "R' Yosef Chaim HaKohen Weiss z\"l" }, heb: { yi: "ב' אב", en: "2 Av" }, born: 5634 },
    {"type":"birthday","open":"h4b","m":"Cheshvan","d":8,"name":{"yi":"פייגא ווייס (האניג) ע\"ה","en":"Faiga Weiss (Honig) a\"h"},"heb":{"yi":"ח' חשון","en":"8 Cheshvan"},"born":5641},
    { type: "birthday", open: "h4b-g", m: "Tamuz", d: 16, name: { yi: "ר' יצחק גוטמאן ז\"ל", en: "R' Yitzchok Guttman z\"l" }, heb: { yi: "ט\"ז תמוז", en: "16 Tammuz" }, born: 5649 },
    { type: "yahrzeit", open: "h5b-mw", m: "Shevat", d: 5, name: { yi: "שיינדל ווייס ע\"ה", en: "Shindel Weiss a\"h" }, heb: { yi: "ה' שבט", en: "5 Shevat" }, note: { yi: "מאמע פון ר' יוסף חיים הכהן ווייס", en: "Mother of R' Yosef Chaim HaKohen Weiss" } },
    { type: "yahrzeit", open: "mordechai-hersh-weiss", m: "Tishrei", d: 11, name: { yi: "ר' מרדכי צבי (הערש) הכהן ווייס ז\"ל", en: "R' Mordechai Tzvi (Hersh) HaKohen Weiss z\"l" }, heb: { yi: "י\"א תשרי", en: "11 Tishrei" }, note: { yi: "טאטע פון באבע פרומעט (ווייס)", en: "Father of Baba Frimet (Weiss)" } },
    { type: "yahrzeit", open: "breindel-leah-weiss", m: "Sivan", d: 11, name: { yi: "בריינדל לאה ווייס (גוטמאן) ע\"ה", en: "Breindel (Brandel) Leah Weiss (Guttman) a\"h" }, heb: { yi: "י\"א סיון", en: "11 Sivan" }, note: { yi: "מאמע פון באבע פרומעט (ווייס)", en: "Mother of Baba Frimet (Weiss)" } },
    {"type":"yahrzeit","open":"h6b-mh","m":"Tevet","d":5,"name":{"yi":"ר' משה האניג ז\"ל","en":"R' Moshe Honig z\"l"},"heb":{"yi":"ה' טבת","en":"5 Tevet"},"note":{"yi":"טאטע פון ר' אלכסנדר אריה הכהן האניג","en":"Father of R' Alexander Aryeh Honig HaCohen"}},
    {"type":"yahrzeit","open":"h6b-mh","m":"Tishrei","d":11,"name":{"yi":"עטל האניג (גראסמאן) ע\"ה","en":"Ettel Honig (Grossman) a\"h"},"heb":{"yi":"י\"א תשרי","en":"11 Tishrei"},"note":{"yi":"מאמע פון ר' אלכסנדר אריה הכהן האניג","en":"Mother of R' Alexander Aryeh Honig HaCohen"}},
    {"type":"yahrzeit","open":"h5b-gp","m":"Sivan","d":17,"name":{"yi":"ר' אליקים געציל גוטמאן ז\"ל","en":"R' Elyakim Getzel Guttmann z\"l"},"heb":{"yi":"י\"ז סיון","en":"17 Sivan"},"note":{"yi":"טאטע פון ר' יצחק גוטמאן","en":"Father of R' Yitzchok Guttman"}},
    {"type":"yahrzeit","open":"h5b-gp","m":"Cheshvan","d":27,"name":{"yi":"אסתר גוטמאן (טישלער) ע\"ה","en":"Esther Guttmann (Tischler) a\"h"},"heb":{"yi":"כ\"ז חשון","en":"27 Cheshvan"},"note":{"yi":"מאמע פון ר' יצחק גוטמאן","en":"Mother of R' Yitzchok Guttman"}},
    {"type":"yahrzeit","open":"h6b-yg","m":"Tishrei","d":21,"name":{"yi":"ר' יצחק גוטמאן ז\"ל","en":"R' Yitzchak Guttmann z\"l"},"heb":{"yi":"כ\"א תשרי","en":"21 Tishrei"},"note":{"yi":"טאטע פון ר' אליקים געציל גוטמאן","en":"Father of R' Elyakim Getzel Guttmann"}},
    {"type":"yahrzeit","open":"h6b-yg","m":"Adar1","d":29,"name":{"yi":"שרה גוטמאן ע\"ה","en":"Sarah Guttmann a\"h"},"heb":{"yi":"כ\"ט אדר א'","en":"29 Adar I"},"note":{"yi":"מאמע פון ר' אליקים געציל גוטמאן","en":"Mother of R' Elyakim Getzel Guttmann"}},
    {"type":"yahrzeit","open":"h6b-st","m":"Tevet","d":8,"name":{"yi":"ר' שמואל טישלער ז\"ל","en":"R' Shmuel Tischler z\"l"},"heb":{"yi":"ח' טבת","en":"8 Tevet"},"note":{"yi":"טאטע פון אסתר גוטמאן (טישלער)","en":"Father of Esther Guttmann (Tischler)"}},
    {"type":"yahrzeit","open":"h6b-st","m":"Iyyar","d":25,"name":{"yi":"פאני טישלער (קופפערשטיין) ע\"ה","en":"Fani Tischler (Kupferstein) a\"h"},"heb":{"yi":"כ\"ה אייר","en":"25 Iyar"},"note":{"yi":"מאמע פון אסתר גוטמאן (טישלער)","en":"Mother of Esther Guttmann (Tischler)"}},
    {"type":"yahrzeit","open":"h7b-zup","m":"Nisan","d":14,"name":{"yi":"ר' יוסף לייב (יהודה) זופניק ז\"ל","en":"R' Yosef Leib (Yehuda) Zupnick z\"l"},"heb":{"yi":"י\"ד ניסן","en":"14 Nissan"},"note":{"yi":"טאטע פון ר' יצחק גוטמאן","en":"Father of R' Yitzchak Guttmann"}}
  ];
  // ---------- Dates tab grouped by steady Hebrew months (Tishrei to Elul), no Gregorian months, no ages ----------
  var HEB_MONTH_ORDER = [
    { keys: ["Tishrei"], yi: "תשרי", en: "Tishrei" },
    { keys: ["Cheshvan", "Heshvan"], yi: "חשון", en: "Cheshvan" },
    { keys: ["Kislev"], yi: "כסלו", en: "Kislev" },
    { keys: ["Tevet"], yi: "טבת", en: "Tevet" },
    { keys: ["Shevat", "Shvat"], yi: "שבט", en: "Shevat" },
    { keys: ["Adar1", "Adar", "Adar2"], yi: "אדר", en: "Adar" },
    { keys: ["Nisan", "Nissan"], yi: "ניסן", en: "Nissan" },
    { keys: ["Iyyar", "Iyar"], yi: "אייר", en: "Iyar" },
    { keys: ["Sivan"], yi: "סיון", en: "Sivan" },
    { keys: ["Tamuz", "Tammuz"], yi: "תמוז", en: "Tammuz" },
    { keys: ["Av"], yi: "אב", en: "Av" },
    { keys: ["Elul"], yi: "אלול", en: "Elul" }
  ];
  function hebMonthIndex(m) {
    for (var i = 0; i < HEB_MONTH_ORDER.length; i++) if (HEB_MONTH_ORDER[i].keys.indexOf(m) >= 0) return i;
    return HEB_MONTH_ORDER.length;
  }
  function adarRank(m) { return m === "Adar1" ? 0 : m === "Adar2" ? 2 : 1; }
  function renderDates() {
    var host = document.getElementById("dates"); if (!host) return;
    var list = DATE_EVENTS.filter(function (ev) { return state.dfilter === "all" || (state.dfilter === "yahrzeit" ? ev.type === "yahrzeit" : ev.type === "birthday"); })
      .slice().sort(function (a, b) {
        return (hebMonthIndex(a.m) - hebMonthIndex(b.m)) || (adarRank(a.m) - adarRank(b.m)) || (a.d - b.d) || (a.type === b.type ? 0 : a.type === "yahrzeit" ? -1 : 1);
      });
    var pills = [
      { k: "all", yi: "אלע", en: "All" },
      { k: "yahrzeit", yi: "יארצייטן", en: "Yahrzeits" },
      { k: "birthday", yi: "געבורטסטעג", en: "Birthdays" }
    ];
    var h = printTitle("dates") + '<div class="dates-wrap"><div class="pills noprint dates-pills">' + pills.map(function (x) {
      return '<button class="pill" data-df="' + x.k + '" aria-pressed="' + (state.dfilter === x.k) + '" style="--b:var(--shared)">' + esc(yi() ? x.yi : x.en) + "</button>";
    }).join("") + "</div><ol class=\"dates-list\">";
    var lastMonth = -1;
    list.forEach(function (ev) {
      var mi = hebMonthIndex(ev.m);
      if (mi !== lastMonth) {
        lastMonth = mi;
        var mo = HEB_MONTH_ORDER[mi] || { yi: "", en: "" };
        h += '<li class="dates-month">' + esc(yi() ? mo.yi : mo.en) + "</li>";
      }
      var kind = ev.type === "birthday" ? (yi() ? "געבורטסטאג" : "Birthday") : (yi() ? "יארצייט" : "Yahrzeit");
      var col = PERSON_COL[ev.open] || "shared";
      h += '<li><button type="button" class="date-item" data-open="' + esc(ev.open) + '" style="--b:' + (COLORS[col] || COLORS.shared) + '">' +
        '<span class="date-main"><span class="date-name">' + esc(t(ev.name)) + (ev.note ? ' <span class="date-note">(' + linkPeople(t(ev.note), ev.open, "span") + ")</span>" : "") + "</span>" +
        '<span class="date-sub"><span class="date-kind date-kind-' + ev.type + '">' + esc(kind) + "</span></span></span>" +
        '<span class="date-badge">' + esc(t(ev.heb)) + "</span></button></li>";
    });
    h += "</ol></div>";
    host.innerHTML = h;
  }

  // ---------- ASS98: desktop tree panning (drag + edge arrows), desktop >= 768px only ----------
  var dtp = { left: null, right: null, fadeL: null, fadeR: null, down: false, dragging: false, pid: null, sx: 0, sl: 0, suppress: false, raf: 0 };
  function dtpDesktop() { return window.innerWidth >= 768; }
  function dtpHost() { return document.getElementById("tree"); }
  function dtpOverlayOpen() {
    var ov = document.getElementById("overlay"), lb = document.getElementById("lb");
    return (ov && !ov.hidden) || (lb && !lb.hidden);
  }
  // Distance scrolled away from the visual LEFT edge (works for LTR and for RTL negative / legacy positive scrollLeft).
  function dtpFromLeft(host) {
    var max = host.scrollWidth - host.clientWidth, sl = host.scrollLeft;
    if (getComputedStyle(host).direction !== "rtl") return sl;
    return sl <= 0 ? sl + max : sl;
  }
  function dtpMakeBtn(side) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "dtp-arrow dtp-" + side + " noprint";
    b.hidden = true;
    var d = side === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7";
    b.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>';
    b.addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation();
      var host = dtpHost(); if (!host) return;
      host.scrollBy({ left: side === "left" ? -380 : 380, behavior: "smooth" });
    });
    document.body.appendChild(b);
    var f = document.createElement("div");
    f.className = "dtp-fade dtp-" + side + " noprint";
    f.setAttribute("aria-hidden", "true");
    f.hidden = true;
    document.body.appendChild(f);
    return [b, f];
  }
  function dtpInit() {
    if (dtp.left) return;
    var a = dtpMakeBtn("left"), c = dtpMakeBtn("right");
    dtp.left = a[0]; dtp.fadeL = a[1]; dtp.right = c[0]; dtp.fadeR = c[1];
    var host = dtpHost();
    if (host) {
      host.addEventListener("scroll", dtpSchedule, { passive: true });
      host.addEventListener("pointerdown", dtpDown);
      host.addEventListener("dragstart", function (e) { if (dtpDesktop()) e.preventDefault(); });
      host.addEventListener("click", function (e) {
        if (dtp.suppress) { dtp.suppress = false; e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
      }, true);
    }
    window.addEventListener("pointermove", dtpMove);
    window.addEventListener("pointerup", dtpUp);
    window.addEventListener("pointercancel", dtpUp);
    window.addEventListener("resize", dtpSchedule);
    window.addEventListener("scroll", dtpSchedule, { passive: true });
    var mo = new MutationObserver(dtpSchedule);
    ["overlay", "lb"].forEach(function (id) { var n = document.getElementById(id); if (n) mo.observe(n, { attributes: true, attributeFilter: ["hidden"] }); });
    var pt = document.getElementById("panel-tree"); if (pt) mo.observe(pt, { attributes: true, attributeFilter: ["hidden"] });
  }
  function dtpSchedule() { if (dtp.raf) return; dtp.raf = requestAnimationFrame(function () { dtp.raf = 0; dtpUpdate(); }); }
  function dtpUpdate() {
    dtpInit();
    var host = dtpHost(); if (!host) return;
    var panel = document.getElementById("panel-tree");
    var overflow = host.scrollWidth - host.clientWidth;
    var active = dtpDesktop() && panel && !panel.hidden && overflow > 2;
    host.classList.toggle("dtp-pan", !!active);
    var showL = false, showR = false;
    if (active && !dtpOverlayOpen()) {
      var fl = dtpFromLeft(host);
      showL = fl > 2;
      showR = fl < overflow - 2;
    }
    dtp.left.hidden = !showL; dtp.fadeL.hidden = !showL;
    dtp.right.hidden = !showR; dtp.fadeR.hidden = !showR;
    dtp.left.setAttribute("aria-label", yi() ? "רוקט לינקס" : "Scroll left");
    dtp.right.setAttribute("aria-label", yi() ? "רוקט רעכטס" : "Scroll right");
    // keep the arrows over the middle of the visible tree area
    var hr = host.getBoundingClientRect();
    var top = Math.max(hr.top, 0), bot = Math.min(hr.bottom, window.innerHeight);
    var mid = Math.round((top + bot) / 2);
    dtp.left.style.top = mid + "px"; dtp.right.style.top = mid + "px";
    dtp.fadeL.style.top = Math.round(top) + "px"; dtp.fadeR.style.top = Math.round(top) + "px";
    dtp.fadeL.style.bottom = Math.round(Math.max(0, window.innerHeight - bot)) + "px";
    dtp.fadeR.style.bottom = dtp.fadeL.style.bottom;
  }
  function dtpDown(e) {
    dtp.suppress = false;
    if (!dtpDesktop() || e.pointerType !== "mouse" || e.button !== 0) return;
    var host = dtpHost();
    if (!host || host.scrollWidth - host.clientWidth <= 2) return;
    if (e.target.closest && e.target.closest(".tree-tools, input, textarea, select, .sugg")) return;
    var hr = host.getBoundingClientRect();
    if (e.clientY > hr.top + host.clientHeight) return; // on the horizontal scrollbar
    dtp.down = true; dtp.dragging = false; dtp.pid = e.pointerId; dtp.sx = e.clientX; dtp.sl = host.scrollLeft;
  }
  function dtpMove(e) {
    if (!dtp.down || e.pointerId !== dtp.pid) return;
    var host = dtpHost(); if (!host) return;
    var dx = e.clientX - dtp.sx;
    if (!dtp.dragging) {
      if (Math.abs(dx) <= 6) return;
      dtp.dragging = true;
      host.classList.add("dtp-dragging");
      try { host.setPointerCapture(e.pointerId); } catch (err) {}
    }
    host.scrollLeft = dtp.sl - dx;
    e.preventDefault();
  }
  function dtpUp(e) {
    if (!dtp.down || (e && e.pointerId !== dtp.pid)) return;
    var host = dtpHost();
    dtp.down = false;
    if (dtp.dragging) {
      dtp.dragging = false;
      dtp.suppress = true;
      setTimeout(function () { dtp.suppress = false; }, 0);
      if (host) { host.classList.remove("dtp-dragging"); try { host.releasePointerCapture(dtp.pid); } catch (err) {} }
    }
    dtpSchedule();
  }

  renderAll();
  dtpInit(); dtpSchedule();
})();
