# Beauty Lab St. Gallen – Website

Mehrseitige statische Website (HTML/CSS/JS, kein Build nötig) für Netlify.

## Aufbau
| Datei | Inhalt |
|---|---|
| `index.html` | Home: Startbereich, Behandlungen, Selbstliebe, Über mich (kurz) |
| `buchen.html` | Online-Buchung: alle Behandlungen mit Preisen und Dauer |
| `about.html` | About Beauty Lab: Über mich und Die Geschichte des Beauty Labs |
| `kontakt.html` | Kontakt: Adresse, E-Mail, Telefon, Social Media, Formular |
| `danke.html` | Seite nach dem Absenden des Kontaktformulars |
| `css/style.css` | Gestaltung (Farben oben unter `:root`) |
| `js/main.js` | Menü, Animationen und **Preisliste** |
| `images/` | Alle Bilder und das Logo (schwarz und weiss) |
| `netlify.toml` | Netlify-Einstellungen + Weiterleitung der alten Wix-Adressen |

## Auf GitHub + Netlify bringen
1. Auf GitHub ein neues Repository erstellen (z. B. `beautylab-website`).
2. „Add file → Upload files“ und den **Inhalt** dieses Ordners hochladen (inkl. Ordner css, js, images) → „Commit changes“.
3. Auf netlify.com: „Add new site → Import an existing project → GitHub“ → Repository wählen.
4. Build command leer lassen, Publish directory: `.` → „Deploy“.
5. Ab jetzt wird jede Änderung auf GitHub automatisch von Netlify veröffentlicht.

Schnelltest ohne GitHub: Ordner auf app.netlify.com/drop ziehen.

## Kontaktformular
Läuft über Netlify Forms. Nachrichten erscheinen in Netlify unter „Forms → kontakt“.
Unter „Form notifications“ eine E-Mail-Benachrichtigung an Hello@yourbeautylabsg.ch einrichten.

## Häufige Änderungen
- **Preise / Behandlungen:** `js/main.js` → Liste `services` oben.
- **Texte:** direkt in der jeweiligen HTML-Datei.
- **Bilder:** in `images/` mit gleichem Namen ersetzen.
- **Menü:** steht in jeder HTML-Datei oben im `<header>` (bei Änderungen in allen Dateien anpassen).

## Noch zu prüfen
Die Absätze auf „Über mich“ und „Die Geschichte des Beauty Labs“ sind mit `TEXT PRÜFEN` markiert
und sollten mit dem Originaltext ersetzt werden.
