# Aurora Glass

Frosted-Glass-Theme für RemNote (Light und Dark Mode).

- Schwebende Glas-Karten für Sidebar, Header und Dokument mit Backdrop-Blur
- Langsam driftender Aurora-Hintergrund (GPU-beschleunigt)
- Buttons mit Shimmer-Sweep, Lift beim Hover und federndem Press-Effekt
- Flashcards: leuchtender "Antwort zeigen"-Button, farbcodierte Bewertungs-Buttons
- Glas-Menüs, Tooltips, Suche und Formatierungsleiste mit Einblend-Animationen
- Respektiert "Bewegung reduzieren" des Betriebssystems
- Reines CSS, keine Berechtigungen, keine Netzwerkzugriffe

Alle Farben, Radien, Blur-Stärken und Zeiten liegen als Variablen in `:root` (Light) und `.dark` (Dark).
Notfall-Deaktivierung: https://www.remnote.com/notes?disableCustomCSS

## Entwicklung

```bash
npm install
npm run build   # erzeugt AuroraGlassPlugin.zip
```

`src/base.css` ist die Stylesheet-Quelle, `theme-standalone.css` die identische Kopie für die Variante ohne Einstellungen.
