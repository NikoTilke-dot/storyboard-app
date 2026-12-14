<p align="center">
  <img src="build/icon.png" width="96" alt="Storyboard Icon">
</p>

<h1 align="center">📚 Storyboard – Das Buch</h1>

<p align="center">
  Interaktives Storyboard als Desktop-App: Geschichten als Baum aus Kacheln aufbauen –
  vom Buch über Kapitel und Szenen bis ins Detail.
</p>

![Storyboard in der App](docs/screenshot.png)

Jede Kachel ist ein Teil deiner Geschichte. Per **Faden** (animierte Bézier-Linie) hängt
jede Kachel an ihrer Eltern-Kachel – bis zurück zur goldenen Start-Kachel **📚 Das Buch**.

## ⬇️ Download

**Für Windows (64-bit):** Die portable App aus dem
[neuesten Release](https://github.com/NikoTilke-dot/storyboard-app/releases/latest)
herunterladen (`Storyboard.exe`, ca. 110 MB) und per Doppelklick starten –
keine Installation nötig. Alle Änderungen werden automatisch in der App gespeichert.

> **Hinweis:** Die `.exe` ist nicht signiert. Windows zeigt beim ersten Start evtl.
> „Windows hat Ihren PC geschützt“ → **Weitere Infos → Trotzdem ausführen**.

## ✨ Funktionen

- **Bewegen:** Hintergrund ziehen (oder Leertaste / mittlere Maustaste) – die Fläche ist unendlich.
- **Zoomen:** Mausrad von 5 % bis 400 %, immer genau zur Mausposition (plus Slider, Buttons und Pinch auf Touch-Geräten).
- **Tochter-Kacheln:** Rechtsklick auf eine Kachel erstellt sofort eine verbundene Tochter-Kachel (automatisch benannt & nummeriert, z. B. „Szene 1.3“). Rechtsklick auf freie Fläche erstellt eine neue Kachel an der Mausposition.
- **Bearbeiten:** Titel und Text direkt in der Kachel tippen, Kachel ziehen, Größe am Griff ändern, Farbe wählen, Bild per URL einfügen.
- **Struktur:** Kopieren inkl. Unterbaum, Löschen mit Rückfrage, Undo/Redo (Strg+Z / Strg+Umschalt+Z).
- **Navigation:** „Zum Buch“ zentriert die Start-Kachel, „Alles“ zeigt das komplette Storyboard, die Karte (Minimap) unten rechts springt per Klick/Ziehen.
- **Sichern:** Auto-Speichern im App-Profil, Export/Import als JSON zum Teilen oder Sichern.

## 🛠️ Entwicklung

Voraussetzungen: [Node.js](https://nodejs.org/) (LTS oder neuer).

```bash
npm install   # Abhängigkeiten installieren (Electron)
npm start     # App im Entwicklungsmodus starten
npm run dist  # portable Windows-Exe nach dist/Storyboard.exe bauen
```

> Hinweis: Zum Starten nicht mit gesetzter Umgebungsvariable
> `ELECTRON_RUN_AS_NODE` laufen lassen (sonst startet die Electron-Binary als
> reines Node.js) – z. B. `env -u ELECTRON_RUN_AS_NODE npm start`.

### Projektstruktur

```
├── main.js           # Electron-Hauptprozess (Fenster, Shortcuts, Fensterzustand)
├── storyboard.html   # Die komplette App-Oberfläche (Vanilla HTML/CSS/JS, keine Frameworks)
├── build/icon.png    # App-Icon (erzeugt mit gen_icon.py)
├── docs/screenshot.png
└── package.json      # electron-builder-Konfiguration (portable exe)
```

Die `.exe` (ca. 110 MB) gehört nicht ins Git-Repository – sie wird über die
[Releases](https://github.com/NikoTilke-dot/storyboard-app/releases) verteilt.

## 📄 Lizenz

[MIT](LICENSE) – siehe `LICENSE`.

---

### English summary

Storyboard – Das Buch is a small Electron desktop app for building storyboards as a
tree of tiles on an infinite canvas: pan by dragging, zoom with the mouse wheel
(5–400 %, anchored at the cursor), right-click any tile to spawn a connected child
tile (“thread” back to the 📚 book start tile). Windows users can grab the portable
`Storyboard.exe` from the latest release – no installation required.
