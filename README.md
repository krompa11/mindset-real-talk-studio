# mindset.real.talk Content Studio

Web-App fuer deinen Instagram-Account `mindset.real.talk` mit lokalem Betrieb und Render-Deployment.

## Features

- Content-Generator fuer Hooks, Reel-/Post-/Story-/Karussell-Texte, Caption, CTA und Hashtags
- Themenvorschlaege und taeglicher Content-Radar
- Bildideen, Videoideen und Keywords pro Thema
- Optionaler OpenAI Live-Modus ueber die Responses API
- Buttons fuer neue Varianten, haertere Version, emotionalere Version, englische Version und viralere Hook
- Copy-Buttons fuer jede Sektion
- Lokales Speichern von Ideen inkl. Favoriten
- Mobile-friendly Premium-UI in Schwarz, Weiss und Gold
- Render-Blueprint fuer schnelles Online-Deployment

## Starten

1. Im Projektordner ausfuehren:

```powershell
npm start
```

2. Dann im Browser oeffnen:

`http://localhost:4173`

## OpenAI Live-Modus

Es gibt zwei Wege:

1. Sicher empfohlen: API-Key beim Serverstart setzen

```powershell
$env:OPENAI_API_KEY="sk-..."
npm start
```

2. Alternativ: Server normal starten und den API-Key direkt in der App in das Feld `OpenAI API-Key` eintragen.

Standardmodell fuer Live-Generierung ist `gpt-5-mini`.

## Online-Deployment mit Render

Die App ist fuer Render vorbereitet. Dateien dafuer:

- `package.json`
- `render.yaml`
- `.env.example`

### Vorgehen

1. Dieses Projekt in ein GitHub-Repository pushen.
2. Bei Render `New +` > `Blueprint` waehlen.
3. GitHub-Repo verbinden.
4. Render erkennt `render.yaml` automatisch.
5. Beim ersten Setup den Secret-Wert fuer `OPENAI_API_KEY` eintragen.
6. Deploy starten.

Danach bekommst du eine `*.onrender.com`-URL, die du direkt auf deinem iPhone oeffnen kannst.

### Wichtiger Hinweis

Der in `render.yaml` gesetzte Plan ist `free`, damit du sofort starten kannst. Free-Webservices koennen bei Inaktivitaet schlafen. Wenn du willst, dass die App auf dem iPhone jederzeit ohne Aufwachzeit reagiert, stelle spaeter in Render auf einen bezahlten Web-Service-Plan um.

## Dateien

- `index.html` - App-Struktur
- `styles.css` - UI und Responsive Design
- `app.js` - Generator-Logik, Themenbibliothek, Copy-, Save- und Favoritenfunktionen
- `server.js` - leichter Node-Server fuer lokal und Deployment
- `render.yaml` - Render-Blueprint fuer den Online-Deploy
