# HR-automaation atlas

Dataohjattu staattinen verkkosivusto AImasterin HR-automaation atlakselle.

## Kehitys

```bash
npm install
npm run dev
```

Vite käynnistää paikallisen kehityspalvelimen ja näyttää URL:n terminaalissa.

## Sisällön päivittäminen

Pysyvä oletusdata on tiedostossa `src/atlas-data.js`.

Yhden prosessin skeema:

```js
{
  c: "A",
  n: 1,
  t: "Prosessin nimi",
  s: 9,
  what: "Mitä automatisoidaan.",
  why: "Miksi pisteytys on tämä.",
  tools: ["Työkalu", "Toimittaja"],
  pilot: "Pilotin ehdotus.",
  risks: "Keskeiset riskit.",
  save: "Säästö tai arvo.",
  fin: ["Suomi-spesifi sääntelykoukku"]
}
```

Selaimessa voi myös:

- hakea ja suodattaa prosesseja
- avata korttien tarkemmat tiedot
- ladata datan JSON- tai CSV-muodossa
- tuoda JSON-tiedoston katseltavaksi ilman koodimuutosta
- palauttaa oletusdatan

JSON-tuonti tallentuu selaimen `localStorage`-muistiin. Jos tuotu data halutaan tuotantoon, lataa se JSON:na ja päivitä sama sisältö `src/atlas-data.js`-tiedostoon.

## Julkaisu

Sivusto on staattinen. Sen voi julkaista esimerkiksi Verceliin, Netlifyyn, GitHub Pagesiin tai mille tahansa palvelimelle, joka hostaa Viten buildin.

```bash
npm run build
```

Valmis julkaistava sisältö syntyy `dist`-kansioon.
