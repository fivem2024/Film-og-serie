# NORDLYS — Film og serier

En responsiv hjemmeside på dansk med et mørkt streamingdesign, originale SVG-demoplakater, søgning, genrefiltre, sortering, lokale favoritter og en HTML5-videoafspiller med afsnitsvalg.

## Udgiv på GitHub Pages

1. Upload indholdet af denne mappe til roden af `fivem2024/Film-og-serie`. `index.html` skal ligge direkte i roden.
2. Åbn repositoryets **Settings → Pages**.
3. Vælg **Deploy from a branch**, branchen **main** og mappen **/ (root)**. Klik **Save**.
4. Når GitHub er færdig med udgivelsen, er adressen https://fivem2024.github.io/Film-og-serie/ .

GitHub-vejledning: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## Tilføj dine film

Redigér `catalog.js`. Hver titel har et unikt `id`, `title`, `type` (`Film` eller `Serie`), `genre`, `year`, `duration`, `poster` og `description`. Film har et `video`-link. Serier har en `episodes`-liste med `title` og `video` for hvert afsnit. Brug HTTPS-links til MP4 eller WebM, der kan afspilles direkte i browseren. YouTube-sideadresser kan ikke bruges som MP4-links.

Læg egne plakater i `assets/` og angiv fx `poster: 'assets/min-film.jpg'`. Tilføj genrer i HTML-filens filterknapper, hvis du ønsker andre end de eksisterende. Ret hero-titel, introduktion og hero-knappernes film-id, når din fremhævede film skal ændres.

## Video og privatliv

GitHub Pages hoster hjemmesiden. Store videoer bør ligge hos en egnet video- eller lagerudbyder. GitHub Pages har bl.a. en sidegrænse på 1 GB og en blød trafikgrænse på 100 GB/måned: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

Siden har ingen loginfunktion eller adgangsbeskyttelse. Videolinks i kataloget er offentligt tilgængelige. Del kun film, billeder og beskrivelser, du har ret til at offentliggøre.

Favoritter gemmes i browserens localStorage og synkroniseres ikke mellem enheder. Skrifttyper hentes fra Google Fonts med lokale fallback-skrifttyper. Demovideoer afspilles fra en ekstern Google Storage-server; tilgængelighed afhænger af udbyderen.

## Demoindhold

Filmbeskrivelser og demoplakater er lavet til denne side. Plakaterne er illustrationer og er ikke de officielle filmplakater. Videoerne er Blender Foundation/Blender Studio-film: Big Buck Bunny (2008), Sintel (2010), Tears of Steel (2012) og Elephants Dream (2006). Se filmprojekterne og deres respektive licenser på https://studio.blender.org/films/ . Demoserien er en samling af selvstændige kortfilm, ikke en officiel serie.

## Lokal forhåndsvisning

Åbn `index.html` direkte, eller kør `python -m http.server 8000` i mappen, og besøg http://localhost:8000 . Ingen buildproces eller installation af pakker er nødvendig.
