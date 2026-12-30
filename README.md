# RG Interiéry – návrh webu, verze 2

Statický web bez sestavování: stačí otevřít `index.html` přes libovolný webový server.

Náhled: https://hofecz.github.io/rginteriery/ (vystavuje se z větve `main` přes GitHub Pages)

- `index.html` – úvodní stránka
- `realizace.html` – detail realizace
- `styl.html` – vizuální směr (písma, barvy, logo)
- `css/`, `js/`, `assets/` – styly, skripty, fotky, písma a logo
- `navrh/` – zdrojové plochy z návrhového plátna, jen pro archiv; samostatně se neotevřou

Místní náhled: `python3 -m http.server` a pak http://localhost:8000

## Před ostrým spuštěním

- Formulář zatím nic neodesílá.
- Chybí zásady ochrany osobních údajů.
- Doplnit texty označené `[… k doplnění]` a společnou fotku.
- Odstranit `<meta name="robots" content="noindex">`, který teď web skrývá před vyhledávači.

Písma Mohave a Kumbh Sans jsou pod licencí SIL OFL (`assets/fonts`).
