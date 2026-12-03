# Beauty Lab St. Gallen – Website mit Login zum Bearbeiten

Alle Dateien liegen direkt in einem Ordner, ohne Unterordner (22 Dateien).

---

## Schritt 1 – Auf GitHub hochladen
1. Im Repository „Add file → Upload files“.
2. Alle Dateien aus diesem Ordner markieren (Strg+A / Cmd+A) und hineinziehen.
3. Prüfen, dass **22 Dateien** aufgelistet sind (auch `admin.html` und `inhalte.json`) → „Commit changes“.

## Schritt 2 – Netlify mit GitHub verbinden (falls noch nicht geschehen)
„Add new project → Import an existing project → GitHub“ → Repository wählen →
Build command leer lassen, Publish directory: `.` → „Deploy“.

## Schritt 3 – Login einrichten (einmalig)
In Netlify, im Projekt:
1. **Project configuration → Identity → „Enable Identity“**.
2. Unter **Registration**: „Invite only“ wählen (damit sich niemand Fremdes registrieren kann).
3. Unter **Services → Git Gateway**: „Enable Git Gateway“.
4. Oben im Projekt auf **Identity → „Invite users“** → eigene E-Mail-Adresse eingeben.
5. Einladungs-Mail öffnen → Link klicken → es öffnet sich die Website mit einem Fenster
   → **Passwort festlegen**. Danach wirst du automatisch zum Bearbeitungsbereich weitergeleitet.

> Falls der Branch in GitHub nicht `main` heisst (z. B. `master`), in `admin.html`
> die Zeile `branch: "main"` entsprechend anpassen.

## Schritt 4 – Inhalte bearbeiten
- Adresse: **deine-website.netlify.app/admin**
- Mit E-Mail + Passwort anmelden.
- „Website-Inhalte → Texte & Kontakt“ öffnen.
- Texte, Kontaktdaten oder **Behandlungen & Preise** ändern (hinzufügen, löschen, Reihenfolge ziehen).
- Oben auf **„Veröffentlichen / Publish“** klicken.
- Nach ca. 1 Minute ist die Änderung online.

Die Kundin (Ralu) kann ebenfalls eingeladen werden (Schritt 3.4) und dann selbst Preise ändern.

---

## Was ist wo?
| Datei | Inhalt |
|---|---|
| index.html | Home |
| buchen.html | Online-Buchung mit Preisliste |
| about.html | Über mich und Geschichte |
| kontakt.html | Kontakt und Formular |
| danke.html | Seite nach dem Formular |
| admin.html | Login- und Bearbeitungsbereich |
| inhalte.json | **Alle bearbeitbaren Texte, Kontaktdaten und Preise** |
| style.css | Gestaltung (Farben unter `:root`) |
| main.js | Menü, Animationen, lädt die Inhalte |
| *.jpg / *.png | Bilder und Logo |
| netlify.toml | Netlify-Einstellungen und Weiterleitungen |

## Kontaktformular
Nachrichten erscheinen in Netlify unter „Forms → kontakt“. Unter „Form notifications“
eine E-Mail-Benachrichtigung an Hello@yourbeautylabsg.ch einrichten.

## Noch zu prüfen
Die Texte „Über mich“ und „Geschichte“ sind sinngemäss nachgeschrieben.
Am einfachsten im Login-Bereich mit dem Originaltext ersetzen.
