# Boathouse Neu Venedig
Separate Next.js Ferienhaus-Website; keine Verbindung zu Boathouse-SmartHome.

`npm ci`, `npm run dev`, `npm run build`, `npm start`.

## Vercel
GitHub: `automaidai/Boathouse`. Die Vercel-Adresse dient zur Vorschau vor der Domain-Umstellung. `NEXT_PUBLIC_SITE_URL` steuert die kanonische Domain (Standard: https://neu-venedig.com). Indexierung bleibt standardmäßig deaktiviert. `BOATHOUSE_INDEXING=true` erst nach Bestätigung der Anbieterangaben, Datenschutz- und Buchungsbedingungen sowie nach Domain-Umstellung setzen. Keine eigenen Analytics. Auf `/kontakt-anreise` ist ein kompakter Google-Maps-Ausschnitt mit dem verifizierten Standort der Unterkunft eingebettet; die Datenschutzhinweise beschreiben diese Einbindung. Vor Freigabe auf der Hauptdomain den tatsächlichen Hosting-/Mail-Setup, Aufbewahrung und Auftragsverarbeitung, mögliche Register-/Steuerangaben sowie die Anwendbarkeit der Verbraucherschlichtungsinformationen prüfen. Anbieter- und Objektadresse sind absichtlich getrennt.

Die Unterseite `/online-buchen` zeigt den Verfügbarkeitskalender und sendet unverbindliche Anfragen über den vorhandenen serverseitigen Buchungsworkflow (`BOATHOUSE_BOOKING_WEBHOOK`, `BOATHOUSE_BOOKING_API_KEY`). Eine Anfrage blockiert keine Nächte. Vor jeder Weiterleitung wird die Verfügbarkeit serverseitig frisch geprüft. Dies ist keine verbindliche Reservierung; eine gleichzeitige manuelle Bestätigung in der Tabelle kann weiterhin eine persönliche Klärung erfordern.

## Prüfung
Mit laufender Website: `node scripts/smoke.mjs http://localhost:3000`. Der Test prüft Seiten, verlinkte Bilder, Metadaten, Registrierung, getrennte Anschriften und den Buchungsablauf ohne Formular-Übermittlung.

## Bilder
Eigene Hausfotos und zwei Logos stammen aus dem Projektchat; das weiße Logo aus der bisherigen Website. Zwei Adobe-Stock-Stimmungsbilder wurden im Projektchat bereitgestellt. Commons-Umgebungsbilder mit Attribution auf Umgebung und Galerie, einzeln gemäß auf der jeweiligen Dateiseite angegebener Lizenz:
- [Neu-Venedig-001.JPG](https://commons.wikimedia.org/wiki/File:Neu-Venedig-001.JPG) von Fridolin freudenfett, CC BY-SA 3.0 (verkleinerte WebP-Fassung ebenfalls CC BY-SA 3.0).
- [Müggelsee Berlin.jpg](https://commons.wikimedia.org/wiki/File:M%C3%BCggelsee_Berlin.jpg) von Brücke-Osteuropa, CC0 1.0.

### Hintergrundvideo der Startseite

„Silhouettes of Swaying Reeds“ von David Roberts (Pexels): https://www.pexels.com/video/silhouettes-of-swaying-reeds-4794683/  
[Pexels-Lizenz](https://www.pexels.com/license/). Das lizenzierte Motiv dient als atmosphärische Illustration; es wird nicht als Aufnahme vom Müggelsee ausgegeben. Lokal eingebundene, stumme 10-Sekunden-Schleifen im Quer- und Hochformat mit Standbildern. Die Haus- und Umgebungsbilder sind davon getrennt.



## Verfügbarkeitskalender

Vier Monate am Desktop (2 × 2), ein Monat auf dem Handy; monatlich vorwärts/rückwärts blättern. Aufenthalte sind halboffene Intervalle `[Anreise, Abreise)`: Abreisetage blockieren keine Nacht. Bestätigte Buchungen am gleichen Abreisetag sind als neue Anreise möglich.

Datenquelle: bestehendes Google Sheet `Buchungsanfragen`, Tab `Anfragen`, ID `1FoCS9L46vp3rGuXlePwf-eUIa0mF2CYhYHhPd5sKkkA`. Das Sheet bleibt privat. Der Apps-Script-Dienst liest ausschließlich Spalten B–D (Status, Anreise, Abreise) und liefert nur Anreise-/Abreiseintervalle. Keine Gastnamen, Kontaktdaten oder Nachrichten gelangen an den Kalender.

- Blockierend: **Bestätigt, Gebucht, Belegt, Blockiert, Eigennutzung, Reserviert** (Groß-/Kleinschreibung egal).
- Nicht blockierend: **Neu, Anfrage, Offen, Storniert, Abgelehnt, Abgesagt**.
- Unbekannte Statuswerte oder fehlerhafte Belegungsdaten stoppen die Anzeige; sie werden nicht als frei interpretiert.

### Einrichtung

1. Im an die Tabelle gebundenen Apps-Script-Projekt `scripts/availability.gs` einfügen. `appsscript.json` aus `scripts/availability-manifest.json` übernehmen (Sheets API v4, ausschließlich `spreadsheets.readonly`). Bestehenden Anfrage-Dienst nicht ersetzen.
2. Als Web-App bereitstellen: ausführen als Eigentümer; Zugriff für jeden. Der öffentliche Dienst liefert ausschließlich die für den Kalender vorgesehenen Belegungsintervalle. Google-Autorisierung vom Eigentümer durchführen lassen. Google erteilt dem Dienst lesenden Tabellenzugriff; der Code verwendet ausschließlich die fest hinterlegte Buchungstabelle und kann weder Tabellen ändern noch teilen.
3. Die zurückgegebene `/macros/s/.../exec`-URL als `BOATHOUSE_AVAILABILITY_URL` in Vercel für Preview und Production hinterlegen und neu deployen. Keine `NEXT_PUBLIC_`-Variable verwenden.
4. Zunächst mit vorhandenen `Neu`-Anfragen testen: sie blockieren nichts. Für echte Belegungen Status in `Bestätigt` ändern; eigene Sperren mit Status `Blockiert` eintragen. Anreise/Abreise müssen gültige Tabellen-Datumswerte oder `YYYY-MM-DD` sein.

Kalender und Anfrageprüfung nutzen `no-store`; bei Ausfall erscheinen neutrale Tage und die Anfrage wird nicht versendet. Der vorhandene Mailkontakt bleibt erreichbar. Der öffentliche Kalender bucht selbst nichts und blockiert nach einer Anfrage keine Tage.

Prüfungen: `node --test scripts/availability.test.mjs`; außerdem `npm run build` und `node scripts/smoke.mjs http://localhost:3000`. Versandtests nur gegen einen isolierten Test-WebHook, um keine echten Gastgeber-Benachrichtigungen auszulösen.
