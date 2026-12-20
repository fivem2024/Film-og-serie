# NORDLYS — Dit personlige filmunivers

En dansk filmhjemmeside med sort/rødt streamingdesign, vandrette plakatrækker, søgning, genrefiltre, sortering, lokale favoritter og en HTML5-videoafspiller. Uafhængigt projekt uden tilknytning til Netflix.

Hjemmeside: https://fivem2024.github.io/Film-og-serie/

## Brug din egen mappe

1. Klik **Mit bibliotek → Vælg mappe**.
2. Vælg den mappe, der indeholder dine film og serier. Undermapper gennemgås automatisk.
3. Filmene vises i **Dine film** og serierne i **Dine serier**. Demofilm skjules automatisk; de kan aktiveres igen i biblioteket.
4. Klik på en plakat og derefter **Afspil**.

Filerne læses med browserens mappevælger. De uploades ikke til GitHub eller andre tjenester. Vælg mappen igen efter genindlæsning eller ved et nyt besøg; siden gemmer ikke hele videofiler i browserlageret.

### Filnavne og mapper

Eksempel:

```text
Mit bibliotek/
  Film/
    The Matrix (1999).mp4
    Inception.2010.1080p.mkv
  Serier/
    Dark/
      Season 1/
        Dark.S01E01.mp4
        Dark.S01E02.mp4
      Season 2/
        Dark.S02E01.mp4
    Broen/
      S01/
        Episode 01.mp4
        Episode 02.mp4
```

S01E02 og 1x02 genkendes som serieafsnit. Sæsonmapper som `Season 1`, `Sæson 1` og `S01` understøttes også ved filnavne som `Episode 02.mp4`. Afsnit samles efter serie og placering og sorteres numerisk efter sæson/afsnit. Andre navnemønstre kan blive genkendt som film; giv filerne entydige navne for bedre resultater.

Scannerens videoformater: MP4, WebM, M4V, MOV, MKV, AVI og OGV. Genkendelse af en fil er ikke det samme som understøttelse af dens video-/lydcodec. MP4 med H.264 og AAC eller en kompatibel WebM er typisk bedst. Siden konverterer ikke videoer. MKV/AVI og HEVC/DTS kan kræve konvertering eller en medieserver afhængigt af browseren.

## Automatiske covers og beskrivelser

1. Opret en TMDB-konto og anmod om API-adgang på https://www.themoviedb.org/settings/api .
2. Kopiér **API Read Access Token**; brug ikke dit TMDB-password.
3. Indsæt token under **Mit bibliotek**, og klik **Forbind**.
4. Aktivér **Hent automatisk metadata ved import**, eller klik **Hent covers til biblioteket** efter mappevalget.

Token sendes kun til TMDB i Authorization-headeren, holdes i hukommelsen og gemmes ikke i GitHub, localStorage eller sessionStorage. Indsæt den igen efter genindlæsning. Del ikke token i offentlige filer.

Genkendte søgetitler og eventuelle årstal bruges til match; videofiler og mappestier sendes ikke til TMDB. Søgning og detaljer hentes på dansk. Hvis beskrivelsen mangler, forsøges den engelske. Årstallet kontrolleres lokalt ved automatiske match. Kun et entydigt match med samme titel/originaltitel og eventuelt årstal vælges automatisk. Ved usikre resultater skal du åbne titlen og vælge **Find cover og beskrivelse**. Samme funktion kan rette et forkert match og søge med et andet titelnavn.

Metadata og matchvalg gemmes lokalt i browseren og genbruges ved import af samme mappe. Favoritter gemmes også lokalt. Intet synkroniseres mellem enheder. Cachen kan slettes under **Om og datakilder**. **Fjern importerede titler** fjerner kun referencerne på siden, aldrig filer fra computeren.

TMDB-opslag håndterer netværksfejl, ugyldig token, manglende resultater og hastighedsbegrænsning. Hentning kan stoppes. Der kræves en gyldig token og netadgang for nye opslag. API-integrationen er testet med simulerede API-svar; end-to-end opslag kræver brugerens egen gyldige token.

API-dokumentation: https://developer.themoviedb.org/docs/authentication-application og https://developer.themoviedb.org/docs/search-and-query-for-details

This product uses the TMDB API but is not endorsed or certified by TMDB. Godkendt TMDB-logo og kreditering vises i **Om og datakilder**. Billeder og metadata tilhører deres respektive rettighedshavere. TMDB's vilkår og eventuelle kommercielle krav gælder: https://developer.themoviedb.org/docs/faq

## GitHub Pages

Repositoryet bruger `.github/workflows/static.yml`, som udgiver sitet ved push til `main`. Behold **Settings → Pages → Source: GitHub Actions**. Der kræves ingen buildproces eller serverkode. Mappescanning og afspilning foregår i browseren på den enhed, hvor mappen er valgt.

En lokal mappe bliver ikke en offentligt tilgængelig streamingserver. Til brug på andre enheder kræves en separat medieserver eller videohosting. Siden har ingen brugerkonti eller adgangsbeskyttelse.

## Statisk demokatalog

`catalog.js` indeholder Blender-demoer. Det kan også redigeres med egne HTTPS-videolinks og plakater. Film bruger `video`; serier bruger `episodes: [{title, video}]`. YouTube-sideadresser er ikke direkte videofiler. Tilføj `genres` som en liste, hvis en titel skal findes under flere genrer.

Demofilmene er Big Buck Bunny (2008), Sintel (2010), Tears of Steel (2012) og Elephants Dream (2006), fra Blender Foundation / Blender Studio. Demoplakater er originale illustrationer, ikke officielle plakater. Demoserien er en samling af selvstændige kortfilm. Filmprojekter og licenser: https://studio.blender.org/films/ . Videoeksemplerne afspilles fra en ekstern Google Storage-server. Skrifttyper hentes fra Google Fonts med lokale fallback-skrifttyper.

## Lokal forhåndsvisning

Kør `python -m http.server 8000` i denne mappe og åbn http://localhost:8000 . Ingen pakkeinstallation er nødvendig.

`library.js` genkender filnavne og samler afsnit. `metadata.js` håndterer TMDB. `app.js` styrer bibliotek, afspiller og UI. `style.css` indeholder det responsive design.
