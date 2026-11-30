(() => {
  const T = window.TARTALOM || { ev: new Date().getFullYear(), napok: {} };
  const EV = T.ev;

  // Előnézet: csak helyi gépen (?elonezet) – élesben nincs hatása.
  const helyi = ["localhost", "127.0.0.1", ""].includes(location.hostname);
  const ELONEZET = helyi && new URLSearchParams(location.search).has("elonezet");
  if (ELONEZET) {
    const j = document.createElement("div");
    j.className = "elonezet-jel"; j.textContent = "ELŐNÉZET – minden ajtó nyitható";
    document.body.appendChild(j);
  }

  // Tárolás (megnyitott ajtók)
  const KULCS = "advent-nyitott-" + EV;
  const olvas = () => { try { return new Set(JSON.parse(localStorage.getItem(KULCS) || "[]")); } catch { return new Set(); } };
  const ment = (s) => { try { localStorage.setItem(KULCS, JSON.stringify([...s])); } catch {} };
  const nyitott = olvas();

  // Fejléc
  document.getElementById("cim").textContent = T.cimzett ? `${T.cimzett}, boldog adventet!` : "Adventi kalendárium";
  document.getElementById("alcim").textContent = T.alcim || "";

  const ma = new Date();
  const maiNap = new Date(ma.getFullYear(), ma.getMonth(), ma.getDate());
  const nyithato = (n) => ELONEZET || maiNap >= new Date(EV, 11, n);
  const napokHatra = (n) => Math.round((new Date(EV, 11, n) - maiNap) / 86400000);
  const maiE = (n) => maiNap.getTime() === new Date(EV, 11, n).getTime();

  const karacsony = new Date(EV, 11, 24);
  const hatra = Math.round((karacsony - maiNap) / 86400000);
  document.getElementById("szamlalo").textContent =
    hatra > 0 ? `Még ${hatra} nap karácsonyig ✨` : hatra === 0 ? "Ma van szenteste! ❤️" : "Boldog karácsonyt! ❤️";

  // Ajtók fix, "kevert" sorrendben
  const sorrend = [7,14,3,21,10,1,18,24,5,12,16,9,2,20,13,23,6,11,19,4,15,22,8,17];
  const racs = document.getElementById("racs");
  const axolotl = `<svg viewBox="0 0 24 24" width="1em" height="1em" style="vertical-align:-0.15em" aria-hidden="true" focusable="false"><ellipse cx="12" cy="14.5" rx="7" ry="5.3" fill="#f3b6c6"/><circle cx="12" cy="9" r="5" fill="#f7cbd6"/><path d="M7.3 6.3c-2-1.1-3.1.5-2 2.1M6.6 7.9c-1.5 0-2 1.4-1 2.4" stroke="#e38fa6" stroke-width="1.2" stroke-linecap="round" fill="none"/><path d="M16.7 6.3c2-1.1 3.1.5 2 2.1m-1.3-.5c1.5 0 2 1.4 1 2.4" stroke="#e38fa6" stroke-width="1.2" stroke-linecap="round" fill="none"/><circle cx="9.6" cy="8.6" r="1" fill="#4a1026"/><circle cx="14.4" cy="8.6" r="1" fill="#4a1026"/><path d="M10 11.4q2 1.3 4 0" stroke="#c9607f" stroke-width="1" stroke-linecap="round" fill="none"/><ellipse cx="6.8" cy="18" rx="1.6" ry="1" fill="#f3b6c6"/><ellipse cx="17.2" cy="18" rx="1.6" ry="1" fill="#f3b6c6"/></svg>`;
  const ikonok = ["🎁","🐧","❤️","🐱","🎄","🐶","⭐", axolotl];

  sorrend.forEach((n) => {
    const b = document.createElement("button");
    b.className = "ajto";
    b.dataset.nap = n;
    b.setAttribute("aria-label", `${n}. december`);
    b.innerHTML = `<div class="belseje">${ikonok[n % ikonok.length]}</div><div class="lap"><span class="szam">${n}</span></div>`;
    if (!nyithato(n)) b.classList.add("zarva");
    else if (nyitott.has(n)) b.classList.add("latott");
    if (maiE(n) && !nyitott.has(n)) b.classList.add("ma");
    b.addEventListener("click", () => kattint(b, n));
    racs.appendChild(b);
  });

  let aktivAjto = null;

  function kattint(b, n) {
    if (!nyithato(n)) {
      const h = napokHatra(n);
      uzen(h === 1 ? "Holnap nyílik! Még egy kis türelem 😉" : `Ez még ${h} nap múlva nyílik 😉`);
      b.classList.remove("razkod"); void b.offsetWidth; b.classList.add("razkod");
      return;
    }
    if (b.classList.contains("nyitva")) { mutat(n); return; }
    aktivAjto = b;
    b.classList.add("nyitva", "latott"); b.classList.remove("ma");
    if (!ELONEZET) { nyitott.add(n); ment(nyitott); }
    setTimeout(() => mutat(n), 650);
  }

  function el(tag, cls, szoveg) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (szoveg != null) e.textContent = szoveg;
    return e;
  }

  const hatter = document.getElementById("hatter");
  const kartya = document.getElementById("kartya");

  function mutat(n) {
    const d = (T.napok && T.napok[n]) || null;
    kartya.innerHTML = "";
    const x = el("button", "bezar", "×");
    x.setAttribute("aria-label", "Bezárás");
    x.onclick = zar;
    kartya.append(x, el("div", "nap", `December ${n}.`));

    if (!d || Object.keys(d).length === 0) {
      kartya.append(el("h2", null, "Ez a meglepetés még készül… 🎁"),
                    el("p", null, "Nézz vissza kicsit később!"));
    } else {
      if (d.cim) kartya.append(el("h2", null, d.cim));
      if (d.kep) { const i = el("img"); i.src = d.kep; i.alt = d.cim || ""; kartya.append(i); }
      if (d.szoveg) kartya.append(el("p", null, d.szoveg));
      if (d.kupon) {
        const k = el("div", "kupon");
        k.append(el("small", null, "Kupon"), el("strong", null, d.kupon));
        kartya.append(k);
      }
      if (d.link && d.link.url) {
        const a = el("a", "gomb", d.link.szoveg || "Megnyitás");
        a.href = d.link.url; a.target = "_blank"; a.rel = "noopener";
        kartya.append(a);
      }
    }
    hatter.classList.add("lathato");
    x.focus();
  }
  function zar() {
    hatter.classList.remove("lathato");
    if (aktivAjto) { aktivAjto.classList.remove("nyitva"); aktivAjto = null; }
  }
  hatter.addEventListener("click", (e) => { if (e.target === hatter) zar(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") zar(); });

  let uzIdo;
  function uzen(s) {
    const u = document.getElementById("uzenet");
    u.textContent = s; u.classList.add("lathato");
    clearTimeout(uzIdo); uzIdo = setTimeout(() => u.classList.remove("lathato"), 2200);
  }

  // Hóesés
  const c = document.getElementById("ho"), ctx = c.getContext("2d");
  let pelyhek = [];
  function meret() {
    c.width = innerWidth * devicePixelRatio; c.height = innerHeight * devicePixelRatio;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    const db = Math.min(120, Math.floor(innerWidth / 10));
    pelyhek = Array.from({ length: db }, () => ({
      x: Math.random() * innerWidth, y: Math.random() * innerHeight,
      r: Math.random() * 2.2 + .6, v: Math.random() * .6 + .25, s: Math.random() * Math.PI * 2,
    }));
  }
  function rajzol() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.fillStyle = "rgba(255,255,255,.75)";
    for (const p of pelyhek) {
      p.y += p.v; p.s += .01; p.x += Math.sin(p.s) * .3;
      if (p.y > innerHeight + 5) { p.y = -5; p.x = Math.random() * innerWidth; }
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    requestAnimationFrame(rajzol);
  }
  addEventListener("resize", meret);
  meret();
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) rajzol();
})();
