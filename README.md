# Aurora Glass 2.0

Frosted Glass für RemNote Desktop und Web. Das Plugin und das eigenständige Theme verwenden dieselbe CSS-Quelle. Nur eine Variante gleichzeitig aktivieren.

## Lokal testen

Mit Node.js 20.20 oder neuer im Projektordner:

    npm ci
    npm run dev

In RemNote unter Settings → Plugins and Themes → Build → Develop from localhost die Adresse http://127.0.0.1:8080 eingeben. Die Entwicklungsversion heißt Aurora Glass (dev). Änderungen an src/styles werden von Webpack direkt erfasst. Bei Bedarf RemNote neu laden.

## Einstellungen

Das Plugin bietet Indigo, Violett, Rose, Türkis und Bernstein, RemNotes Originalschrift oder JetBrains Mono, Glas-Deckkraft (0–200), Animationen (Lebendig, Ruhig, Aus) und Lichtpunkte. Bei reduzierter Bewegung im Betriebssystem entfallen die Theme-Animationen. Eine Mindestdeckkraft schützt besonders Menüs. Der Partikel-Schalter wirkt nur bei aktiven Animationen.

Das reine Theme verwendet die Standardeinstellungen. Zum privaten CSS-Test nur den Inhalt von theme-standalone.css in einen leeren Custom-CSS-Block kopieren. Kein Marketplace-Upload nötig.

## Entwicklung

    npm test
    npm run build

npm test prüft Typen, Konfiguration und Kontraste der Primärverläufe und erzeugt theme-standalone.css. npm run build erzeugt AuroraGlassPlugin.zip und AuroraGlassTheme.zip. Die ZIPs sind getrennte Alternativen.

Farben: src/lib/palettes.ts. Einstellungen und Zusammenstellung: src/lib/compose.ts. Maße, Ebenen, Zeiten: src/styles/tokens.css. Oberflächen und Interaktionen sind nach Komponenten in src/styles getrennt. Nicht die generierte CSS-Datei bearbeiten.

Manueller Test: Hell/Dunkel wechseln, Practice und Exam-Namen prüfen, vier und fünf Bewertungsbuttons vergleichen, per Tastatur durch Cmd+K navigieren, lange Einstellungen scrollen und alle Bewegungsmodi testen. RemNote-interne Selektoren können sich ändern.

## Hinweise

JetBrains Mono ist im Plugin unter SIL OFL 1.1 enthalten (assets/fonts/OFL.txt bzw. OFL.txt). Keine externen Schriftabrufe.

- Projekt: https://github.com/HerrHopster/remnote-aurora-glass
- RemNote: https://plugins.remnote.com/custom-css
- Schrift: https://github.com/JetBrains/JetBrainsMono
- Designinspiration: https://github.com/ryuliberti/remnote-enhanced-ui und https://github.com/mdeguzis/remnote-sakura-theme
