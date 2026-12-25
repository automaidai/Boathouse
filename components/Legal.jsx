import Link from 'next/link';
import {site} from '../lib/site';

function Provider() {
 const {name, street, locality} = site.provider;
 return <address>{name}<br/>{street}<br/>{locality}<br/><a href={'mailto:' + site.email}>{site.email}</a><br/><a href={site.phoneHref}>{site.phone}</a></address>;
}

export function Imprint() {
 return <div className="legal-stack">
  <section className="pane legal">
   <h2>Anbieter</h2><Provider/>
   <p>Vertreten durch {site.provider.representatives}, jeweils einzelvertretungsberechtigt.</p>
  </section>
  <section className="pane legal">
   <h2>Anschrift der Unterkunft</h2><address>{site.name}<br/>{site.address}</address>
  </section>
  <section className="pane legal">
   <h2>Bildnachweise</h2>
   <p>Die Nachweise für die Umgebungsaufnahmen stehen in der <Link href="/fotos-videos#bildnachweise">Fotogalerie</Link>.</p>
  </section>
 </div>;
}

export function Privacy() {
 return <div className="legal-stack">
  <section className="pane legal" id="verantwortlich">
   <h2>Verantwortliche Stelle</h2>
   <Provider/>
  </section>
  <section className="pane legal" id="hosting">
   <h2>Hosting und technische Zugriffe</h2>
   <p>Vercel Inc. stellt diese Website bereit. Beim Aufruf verarbeitet der Hostingdienst technische Angaben wie IP-Adresse, Zeitpunkt, angeforderte Ressource und Status der Anfrage. Abhängig vom Aufruf können Angaben zum Browser, zur zuvor besuchten Seite oder zu einem Fehler hinzukommen.</p>
   <p>Diese Verarbeitung dient der Auslieferung der Website, dem sicheren Betrieb, der Fehlersuche und der Abwehr von Missbrauch. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt im zuverlässigen und sicheren Betrieb der Website. Soweit technische Protokolle gespeichert werden, richtet sich ihre Aufbewahrung danach, wie lange sie für den sicheren Betrieb, die Untersuchung von Störungen oder die Abwehr von Missbrauch benötigt werden.</p>
   <p>Empfänger sind Vercel und gegebenenfalls die am Hosting beteiligten Dienstleister von Vercel. Eine Verarbeitung in den USA ist möglich. Vercel gibt an, für das EU-US Data Privacy Framework zertifiziert zu sein. Weitere Angaben zur Zertifizierung, Datenverarbeitung und Übermittlung stehen in den <a href="https://vercel.com/legal/privacy-notice">Datenschutzhinweisen von Vercel</a>.</p>
  </section>
  <section className="pane legal" id="besuch">
   <h2>Cookies und Analyse</h2>
   <p>Wir setzen keine eigenen Analyse- oder Werbetracking-Dienste ein. Auf der Kontakt- und Anreiseseite ist Google Maps eingebettet; Hinweise dazu findet ihr im Abschnitt „Google Maps und WhatsApp“. Messenger und Social-Media-Widgets sind nicht eingebettet. Die Buchungsanfrage wird nicht im lokalen Browser-Speicher abgelegt.</p>
  </section>
  <section className="pane legal" id="kontakt">
   <h2>Buchungsanfrage, E-Mail und Telefon</h2>
   <p>Wenn ihr das Buchungsformular absendet, übermittelt die Website euren Vor- und Nachnamen, eure Telefonnummer und E-Mail-Adresse sowie Reisedaten, Gästezahl und den optionalen Nachrichtentext an Make. Make trägt die Anfrage in unsere zugriffsbeschränkte Google-Tabelle ein. Eine Benachrichtigung mit euren Kontaktdaten, Reisedaten und der Gästezahl geht an unsere private Telegram-Gruppe. Wir verwenden eure Kontaktdaten für die Rückmeldung und bei Rückfragen. Das Absenden des Formulars ist eine unverbindliche Anfrage.</p>
   <p>Wenn ihr uns per E-Mail oder telefonisch kontaktiert, verarbeiten wir die mitgeteilten Daten und den Inhalt eurer Anfrage. Bei Buchungsanfragen erfolgt das zur Durchführung vorvertraglicher Maßnahmen auf eure Anfrage oder zur Vertragserfüllung (Art. 6 Abs. 1 lit. b DSGVO). Andere Anfragen bearbeiten wir auf Grundlage unseres berechtigten Interesses an einer verlässlichen Kommunikation (Art. 6 Abs. 1 lit. f DSGVO). Für die technische Übermittlung und Zustellung können die beteiligten E-Mail- und Telekommunikationsdienste Daten erhalten.</p>
   <p>Wir benötigen die Angaben, solange wir euer Anliegen bearbeiten. Danach speichern wir sie nur weiter, wenn das zur Vertragsabwicklung, wegen gesetzlicher Pflichten (Art. 6 Abs. 1 lit. c DSGVO) oder zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen (Art. 6 Abs. 1 lit. f DSGVO) erforderlich ist. Die Angabe von Kontaktdaten und Reisedaten ist freiwillig. Ohne die nötigen Angaben können wir keine konkrete Anfrage beantworten. Freitext ist optional.</p>
  </section>
  <section className="pane legal" id="externe-dienste">
   <h2>Google Maps und WhatsApp</h2>
   <p>Auf der Kontakt- und Anreiseseite ist ein Kartenausschnitt von Google Maps eingebettet. Beim Laden der Karte stellt euer Browser eine Verbindung zu Google her. Dabei erhält Google technische Daten, zum Beispiel eure IP-Adresse und Browserinformationen. Die Karte und der Routenlink enthalten die Anschrift der Unterkunft, nicht eure Buchungsdaten. Für die Verarbeitung durch Google gelten die <a href="https://policies.google.com/privacy?hl=de">Datenschutzhinweise von Google</a>.</p>
   <p>WhatsApp öffnet sich erst nach dem Anklicken des Links. Informationen über die Verarbeitung durch den Anbieter, einschließlich möglicher Drittlandübermittlungen, findet ihr in den <a href="https://www.whatsapp.com/legal/privacy-policy-eea">Datenschutzhinweisen für WhatsApp im EWR</a>. Schreibt ihr uns über WhatsApp, verarbeiten wir eure Telefonnummer, gegebenenfalls den Anzeigenamen und die Nachricht zur Bearbeitung eurer Anfrage. Zwecke, Rechtsgrundlagen und Löschkriterien entsprechen denen bei der Kontaktaufnahme per E-Mail. Ihr könnt stattdessen E-Mail oder Telefon verwenden.</p>
  </section>
  <section className="pane legal" id="rechte">
   <h2>Eure Rechte</h2>
   <p>Unter den gesetzlichen Voraussetzungen habt ihr das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit (Art. 15 bis 20 DSGVO). Gegen eine auf Art. 6 Abs. 1 lit. f DSGVO gestützte Verarbeitung könnt ihr aus Gründen eurer besonderen Situation Widerspruch einlegen (Art. 21 DSGVO). Eine etwaige Einwilligung könnt ihr jederzeit mit Wirkung für die Zukunft widerrufen.</p>
   <p>Ihr könnt euch an die oben genannte Kontaktadresse wenden oder euch bei einer Datenschutzaufsichtsbehörde beschweren (Art. 77 DSGVO), etwa bei der <a href="https://www.datenschutz-berlin.de/ueber-uns/kontakt/">Berliner Beauftragten für Datenschutz und Informationsfreiheit</a>, Alt-Moabit 59–61, 10555 Berlin.</p>
   <p>Auf dieser Website gibt es keine ausschließlich automatisierte Entscheidung mit rechtlicher oder vergleichbar erheblicher Wirkung. Buchungsanfragen werden persönlich bearbeitet.</p>
  </section>
 </div>;
}
