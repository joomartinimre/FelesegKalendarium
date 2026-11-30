# Adventi kalendárium

## Fájlok
- `index.html` – az oldal szerkezete (ehhez nem kell nyúlni)
- `style.css` – kinézet, színek, animációk
- `script.js` – működés (ajtók nyitása, hóesés, visszaszámláló)
- `tartalom.js` – az ajtók mögötti tartalom (ezt szerkeszted)
- `kepek/` – ide jönnek a képek (pl. `kepek/05.jpg`)

## Helyi kipróbálás
Nyisd meg az `index.html`-t böngészőben.
Minden ajtó kinyitásához: `index.html?elonezet` – ez csak a saját gépeden működik, élesben nem.

## Kitétel GitHub Pages-re
1. GitHub → New repository (pl. `advent`), Public.
2. Add file → Upload files → húzd be az összes fájlt (a `kepek` mappával együtt) → Commit.
3. Settings → Pages → Source: *Deploy from a branch*, Branch: `main` / `(root)` → Save.
4. 1–2 perc múlva elérhető: `https://<felhasznalonev>.github.io/advent/`

## Új tartalom később
GitHubon nyisd meg a `tartalom.js`-t → ceruza ikon → szerkeszt → Commit.
Kép: a `kepek` mappában Add file → Upload files.
Pár perc múlva frissül az oldal.
