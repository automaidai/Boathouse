# Boathouse Neu Venedig
Separate Next.js Ferienhaus-Website; keine Verbindung zu Boathouse-SmartHome.

`npm ci`, `npm run dev`, `npm run build`, `npm start`.

## Vercel
GitHub: `automaidai/Boathouse`. Die Vercel-Adresse dient zur Vorschau vor der Domain-Umstellung. `NEXT_PUBLIC_SITE_URL` steuert die kanonische Domain (Standard: https://neu-venedig.com). Indexierung bleibt standardmäßig deaktiviert. `BOATHOUSE_INDEXING=true` erst nach Bestätigung der Anbieterangaben, Datenschutz- und Buchungsbedingungen sowie nach Domain-Umstellung setzen. Keine Analytics oder eingebetteten externen Widgets. Vor Freigabe auf der Hauptdomain den tatsächlichen Hosting-/Mail-Setup, Aufbewahrung und Auftragsverarbeitung, mögliche Register-/Steuerangaben sowie die Anwendbarkeit der Verbraucherschlichtungsinformationen prüfen. Anbieter- und Objektadresse sind absichtlich getrennt.

Preise und Verfügbarkeit werden zurzeit per E-Mail bestätigt. Das Formular erstellt clientseitig eine E-Mail-Vorlage; es sendet oder bucht nichts. Kein angebundenes Buchungssystem auf der abgelösten WordPress-Seite nachweisbar.

## Prüfung
Mit laufender Website: `node scripts/smoke.mjs http://localhost:3000`. Der Test prüft Seiten, verlinkte Bilder, Metadaten, Registrierung, getrennte Anschriften und den Buchungsablauf ohne Formular-Übermittlung.

## Bilder
Eigene Hausfotos und zwei Logos stammen aus dem Projektchat; das weiße Logo aus der bisherigen Website. Zwei Adobe-Stock-Stimmungsbilder wurden im Projektchat bereitgestellt. Commons-Umgebungsbilder mit Attribution auf Umgebung und Galerie, einzeln gemäß auf der jeweiligen Dateiseite angegebener Lizenz:
- [Neu-Venedig-001.JPG](https://commons.wikimedia.org/wiki/File:Neu-Venedig-001.JPG) von Fridolin freudenfett, CC BY-SA 3.0 (verkleinerte WebP-Fassung ebenfalls CC BY-SA 3.0).
- [Müggelsee Berlin.jpg](https://commons.wikimedia.org/wiki/File:M%C3%BCggelsee_Berlin.jpg) von Brücke-Osteuropa, CC0 1.0.

### Hintergrundvideo der Startseite

„Silhouettes of Swaying Reeds“ von David Roberts (Pexels): https://www.pexels.com/video/silhouettes-of-swaying-reeds-4794683/  
[Pexels-Lizenz](https://www.pexels.com/license/). Das lizenzierte Motiv dient als atmosphärische Illustration; es wird nicht als Aufnahme vom Müggelsee ausgegeben. Lokal eingebundene, stumme 10-Sekunden-Schleifen im Quer- und Hochformat mit Standbildern. Die Haus- und Umgebungsbilder sind davon getrennt.
