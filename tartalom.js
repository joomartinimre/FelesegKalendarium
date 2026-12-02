// =====================================================================
//  ADVENTI KALENDÁRIUM – TARTALOM
//  Itt írod meg, mi legyen az egyes ajtók mögött.
//  Egy napot elég a saját dátuma ELŐTT kitölteni.
//
//  Minden mező opcionális:
//    cim    – az ajtó címe
//    szoveg – üzenet (új sor: \n)
//    kep    – kép elérési útja, pl. "kepek/05.jpg"
//    kupon  – beváltható kupon szövege
//    link   – { szoveg: "Hallgasd meg", url: "https://..." }
//
//  Ha egy nap üres, az ajtó mögött egy "még készül" üzenet jelenik meg.
// =====================================================================

window.TARTALOM = {
  ev: 2026,
  cimzett: "Drágám",
  alcim: "24 kis meglepetés decemberre",

  napok: {
    1: {
      cim: "Kezdődik! 🎄",
      szoveg: "Minden nap kinyithatsz egy ajtót.\nDe csak egyet, és csak a saját napján. 😉",
    },
    2: {
      cim: "Egy kupon neked",
      kupon: "Ma este én főzök, te pihensz.",
    },
    3: {
      cim: "Emlékszel?",
      szoveg: "11 hónappal ezelőtt, még azt ünnepeltem, hogy küldtél egy reel-t. Ma már azt ünneplem mindennap, hogy vagy nekem ❤️",
      kep: "kepek/01.png",
    },
    // 4: { cim: "", szoveg: "" },
    // ...
    // 24: { cim: "Boldog karácsonyt! ❤️", szoveg: "" },
  },
};
