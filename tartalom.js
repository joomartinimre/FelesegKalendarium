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
    4: {
      cim: "Szivecske",
      szoveg: "Remélem ez is olyan szerencsét fog hozni, ahogy te hozol nekem" + "\n" + "Mióta vagy, mindennap érzem, hogy megáldott a szerencse❤️ "
    },
    5: {
      cim: "Az elsők",
      szoveg: "Az első album, amiről meséltem neked, és azóta se hagytam abba a szerenádot neked❤️",
      link: { szoveg: "", url: "https://www.youtube.com/watch?v=0bUulcReyf0&list=PL5J0zI8FxiWOHU6gpMiIHLXMpKbNZhdrt&index=3"},
    },
    6: {
       cim: "Mikulás-nap 🎅",
       szoveg: "Ma a Mikulás téged kér meg valamire: segíts megtölteni a zsákját!❤️",
        link: { szoveg: "Játssz a Mikulással!", url: "mikulas.html" },
      },
    7: {
      cim: "Emlékszel?",
      szoveg: "Bár ez a kép 8.án készült, a 7-es már nekem is a szerencseszámom❤️",
      kep: "kepek/07.jpg",
    },
     8: {
      cim: "Egy kupon neked",
      kupon: "Egy lábmasszázs",
    },
     9: {
      cim: "Emlékszel?",
      szoveg: "Első alkalom, hogy találkoztam a barátaiddal",
      kep: "kepek/09.jpg",
    },
    10: {
      cim: "Édesem❤️",
      szoveg: "Egy kis apróság, hogy édesebbé tegyem a napod, ahogyan te teszed mindennap!",
    },
    11: {
      cim: "Emlékszel?",
      szoveg: "Amikor egy új kedvenc születik",
      link: { szoveg: "", url: "https://youtube.com/shorts/tWNZ1AJRLYw?feature=share"},
    },
    12: {
       cim: "Pingvin",
       szoveg: " ❤️",
        link: { szoveg: "Nyisd ki az éttermet!", url: "pingvin.html" },
      },
    13: {
      cim: "Emlékszel?",
      szoveg: "Az első közös jégkásánk❤️",
      kep: "kepek/13.jpg",
    },
    14: {
      cim: "Egy kupon neked",
      kupon: "Egy közös mozizás",
    },
    15: {
      cim: "Forduló",
      szoveg: "Boldog nyolc hónapot szerelmem! ❤️",
      kep: "kepek/15.jpg",
    },
    16: {
      cim: "Automata",
      link: { szoveg: "Tekerd meg az automatát!", url: "szeretautomata.html" }
    },
    17: {
      cim: "Emlékszel?",
      szoveg: "Amiért a mai napig mondogatom, hogy süss nekem sütit😉",
      kep: "kepek/17.jpg",
    },
    18: {
      cim: "Egy kupon neked",
      kupon: "Úgy öltöztethetsz fel ahogy akarsz!",
    },
    19: {
      cim: "Pizzéria",
      link: { szoveg: "Nyisd meg az éttermet", url: "pizzeria.html" }
    },
    20: {
      cim: "Emlékszel?",
      szoveg: "Amikor bekerültél a családba! ❤️",
      kep: "kepek/20.jpg",
    },
    21: {
      cim: "Zene",
      szoveg: "Egy kis lejátszási lista, benne fontos számokkal és bangerekkel ❤️",
      link: { szoveg: "", url: "https://www.youtube.com/watch?v=0KNbrqVeAx4&list=PLb9ZcsHjiio8"},
    },
    22: {
    cim: "A közös kis világok",
    szoveg: "Egy kis vendég érkezett hozzád. Simogasd meg, etesd meg, és figyeld, mit hoz neked. 🐾",
    link: { szoveg: "Találkozz a quokkával!", url: "quokka.html" }
    },
    23: {
      cim: "Csillagom",
      szoveg: "Boldog Névnapoooot! ❤️",
      link: { szoveg: "", url: "csillagok.html"},
    },
    24: {
      cim: "Utazás",
      szoveg: "Boldog karácsonyt! ❤️",
      link: { szoveg: "", url: "ejfel.html"},
    },
    // ...
    // 24: { cim: "Boldog karácsonyt! ❤️", szoveg: "" },
  },
};
