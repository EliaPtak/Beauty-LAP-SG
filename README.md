# Beauty Lab St. Gallen – Website

Alle Dateien liegen direkt in einem Ordner, ohne Unterordner.
Wichtig: Beim Hochladen auf GitHub **alle Dateien** hochladen (HTML, style.css, main.js, alle Bilder, netlify.toml).

## Auf GitHub hochladen
1. Im Repository auf „Add file → Upload files“ klicken.
2. Alle Dateien aus diesem Ordner markieren (Strg+A / Cmd+A) und hineinziehen.
3. Prüfen, dass unten alle 20 Dateien aufgelistet sind → „Commit changes“.
4. Netlify veröffentlicht automatisch neu (ca. 1 Minute).

Falls im Repository noch alte Ordner/Dateien liegen, ist das kein Problem. Die neuen Dateien ersetzen die alten.

## Netlify (falls noch nicht verbunden)
„Add new site → Import an existing project → GitHub“ → Repository wählen →
Build command leer lassen, Publish directory: `.` → „Deploy“.

## Dateien
| Datei | Inhalt |
|---|---|
| index.html | Home |
| buchen.html | Online-Buchung mit Preisliste |
| about.html | Über mich und Geschichte |
| kontakt.html | Kontakt und Formular |
| danke.html | Seite nach dem Absenden des Formulars |
| style.css | Gestaltung (Farben oben unter `:root`) |
| main.js | Menü, Animationen und **Preisliste** (`services`) |
| *.jpg / *.png | Bilder und Logo |
| netlify.toml | Netlify-Einstellungen, Weiterleitung alter Wix-Adressen |

## Kontaktformular
Nachrichten erscheinen in Netlify unter „Forms → kontakt“. Unter „Form notifications“
eine E-Mail-Benachrichtigung an Hello@yourbeautylabsg.ch einrichten.

## Noch zu prüfen
Die mit `TEXT PRÜFEN` markierten Absätze (about.html, index.html) mit dem Originaltext ersetzen.
