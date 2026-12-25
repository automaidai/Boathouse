const streetAddress = 'Rotkehlchenweg 472';
const postalCode = '12589';
const locality = 'Berlin';

export const site = {
  name: 'Boathouse Neu Venedig',
  origin: process.env.NEXT_PUBLIC_SITE_URL || 'https://neu-venedig.com',
  index: process.env.BOATHOUSE_INDEXING === 'true',
  provider: {
    name: 'New Venice GbR',
    street: 'Im Haselwinkel 3',
    locality: '12589 Berlin',
    representatives: 'Dominique Pötzsch und Gregor Fietze',
  },
  email: 'boathouse@neu-venedig.com', phone: '+49 177 1737480',
  phoneHref: 'tel:+491771737480',
  wa: 'https://wa.me/491771737480',
  streetAddress, postalCode, locality,
  address: `${streetAddress}, ${postalCode} ${locality}`,
  description: '104 m² im Boho-Stil, bis zu acht Schlafplätze und direkter Wasserzugang: Entdecke das Boathouse in Berlin Neu Venedig nahe dem Müggelsee.',
};
export const images = {
  wohnkueche: ['Wohnküche mit Kochinsel und Blick in den Garten','Haus'],
  garten: ['Garten des Boathouse mit Blick zum Wasser','Draußen'],
  schlafzimmer: ['Schlafzimmer mit Fenster und warmen Naturtönen','Haus'],
  'schlafzimmer-dach': ['Schlafzimmer im Dachgeschoss','Haus'],
  duschbad: ['Bad mit ebenerdiger Dusche','Haus'],
  badewanne: ['Badezimmer mit Wanne','Haus'],
  eingang: ['Eingangsbereich und Treppe','Haus'],
  kanal: ['Kanal in Berlin Neu Venedig','Umgebung'],
  mueggelsee: ['Blick auf den Großen und Kleinen Müggelsee','Umgebung'],
  'see-stimmung': ['Schilf und stilles Wasser im Morgenlicht','Stimmungsbilder'],
  'wasser-abend': ['Abendlicht über dem Wasser','Stimmungsbilder'],
}
export const pages = {
  unterkunft: {
    title:'Unterkunft', label:'Das Ferienhaus', heading:'Ein Haus zum Ankommen.',
    intro:'104 m², warme Naturmaterialien und Platz für bis zu acht Gäste. Ob gemeinsames Frühstück an der Kochinsel oder ein ruhiger Morgen im Schlafzimmer: Hier habt ihr Raum für eure Auszeit.',
    image:'wohnkueche', groups:[
      ['Wohnen & Schlafen',['Master Bedroom mit Queen-Size-Bett und Wasserblick','Zweites Schlafzimmer mit flexibler Doppel- oder Einzelbett-Aufteilung','Drittes Schlafzimmer im Dachgeschoss mit drei Dachfenstern','Wohnbereich mit Schlafcouch, Echtholz-Esstisch, 75-Zoll-TV, Thermomix','Smart Home im gesamten Haus','Klimaanlage']],
      ['Zwei Bäder',['Haupt-Bad mit raumhoher Regenwald Dusche','Zweites Bad mit eingelassener Badewanne und Steinwaschbecken','alle Bäder im Boho-Surf Stil','Premium Badausstattung']],
      ['Gut zu wissen',['Waschmaschine und Einbauschrank im Flur','Klimaanlage','Smart Home im gesamten Haus','Kinder willkommen','Hunde willkommen','Nichtraucherhaus','1 PKW Stellplatz']],
    ], photos:['schlafzimmer','schlafzimmer-dach','eingang'], next:['/ausstattung','Ausstattung entdecken'],
  },
  ausstattung: {
    title:'Ausstattung', label:'Drinnen & draußen', heading:'Alles für eure Zeit am Wasser.',
    intro:'Offene Wohnküche, bodentiefe Fenster und eine überdachte Terrasse. Der Garten und der Kanal sind nur ein paar Schritte vom Esstisch entfernt.',
    image:'garten', groups:[
      ['Küche & Essen',['Kochinsel und Echtholz-Esstisch für bis zu acht Personen','Induktions-Kochfeld und Backofen','Geschirrspüler und Kühl-Gefrier-Kombination','Thermomix','Kaffeemaschine','Smart Home Hub']],
      ['Wohnbereich',['Große Couch, auch als Schlafcouch nutzbar','75-Zoll LED-TV','JBL Bluetooth Soundanlage','kostenfreies WLAN im gesamten Haus','bodentiefe Fenster mit Wasserblick']],
      ['Garten & Wellness',['Überdachte Terrasse mit Grill','Outdoor Sitzgruppe','Badesteg & Bootshaus','Feuerstelle und Grillplatz','Solar-Außendusche','Whirlpool für bis zu vier Personen als kostenpflichtiges Extra']],
    ], photos:['duschbad','badewanne','wohnkueche'], next:['/wassererlebnisse','Wassererlebnisse ansehen'],
  },
  'fotos-videos': {
    title:'Fotogalerie', label:'Einblicke', heading:'Das Boathouse in Bildern.',
    intro:'Hier seht ihr das Haus, den Garten und die Umgebung. Die Stimmungsbilder sind separat gekennzeichnet.',
  },
  'umgebung-aktivitaeten': {
    title:'Umgebung & Aktivitäten', label:'Berlin-Rahnsdorf', heading:'Berlins grüne Seite.',
    intro:'Neu Venedig liegt im Südosten Berlins zwischen Kanälen und Bootshäusern. Zum Müggelsee ist es nicht weit; Friedrichshagen und die Köpenicker Altstadt sind schöne Ziele für einen Ausflug.',
    image:'kanal',
    photos:['mueggelsee'], next:['/wassererlebnisse','Raus aufs Wasser'],
  },
  wassererlebnisse: {
    title:'Wassererlebnisse', label:'Vom eigenen Steg', heading:'Ablegen und treiben lassen.',
    intro:'Das private Bootshaus liegt direkt am Kanal. Wer lieber im Wasser als darauf unterwegs ist, kommt über die Badeleiter am Grundstück hinein.',
    image:'garten', groups:[
      ['Auf dem Wasser',['15-PS-Motorboot, Zweierkanu und zwei SUPs als kostenpflichtige Extras','Verfügbarkeit, Einweisung und die jeweils geltenden Regeln vor der Fahrt mit uns klären']],
      ['Danach ans Ufer',['Solar-Außendusche und Feuerstelle','Whirlpool als kostenpflichtiges Extra']],
    ], next:['/online-buchen','Aufenthalt anfragen'],
  },
  'preise-verfuegbarkeit': {
    title:'Preise & Verfügbarkeit', label:'Aufenthalt planen', heading:'Was kostet eure Auszeit?',
    intro:'Nennt uns eure Reisedaten und Gästezahl. Ihr erhaltet ein Angebot mit Preis, möglichen Extras und den Bedingungen für euren Aufenthalt.',
    groups:[['So erhaltet ihr ein Angebot',['Wunschtermin und Anzahl der Gäste angeben','Wenn gewünscht: Whirlpool oder Wasserfahrzeuge anfragen','Erst mit unserer Bestätigung wird aus einer Anfrage eine Buchung']]],
    next:['/online-buchen','Wunschtermin anfragen'],
  },
  'online-buchen': {
    title:'Verfügbarkeit & Anfrage', label:'Aufenthalt planen', heading:'Wann kommt ihr ans Wasser?',
    intro:'Findet euren freien Zeitraum im Kalender und schickt uns eine unverbindliche Anfrage für eure Zeit im Boathouse.',
  },
  'kontakt-anreise': {
    title:'Kontakt & Anreise', label:'Schreibt uns', heading:'So erreicht ihr uns.',
    intro:'Fragen zum Haus, zu einem Termin oder zur Anreise? Meldet euch direkt beim Boathouse.',
    image:'garten',
  },
  faq: {
    title:'FAQ', label:'Gut zu wissen', heading:'Die wichtigsten Fragen.',
    intro:'Von den Schlafplätzen über die Extras bis zur Buchungsanfrage: Hier findet ihr die Antworten für eure Planung.',
  },
  gaestebewertungen: {
    title:'Gästebewertungen', label:'Gästestimmen', heading:'Eure Zeit im Boathouse.',
    intro:'Auf dieser Website sind noch keine Gästebewertungen veröffentlicht. Wenn ihr schon bei uns wart, freuen wir uns über eure Rückmeldung.',
  },
  impressum: {title:'Impressum',heading:'Impressum',label:'Rechtliches',intro:'Anbieterangaben zur Website Boathouse Neu Venedig.'},
  datenschutz: {title:'Datenschutz',heading:'Datenschutz',label:'Rechtliches',intro:'Hier erfahrt ihr, welche personenbezogenen Daten beim Besuch der Website und bei einer Kontaktaufnahme verarbeitet werden.'},
  agb: {title:'Buchungsbedingungen',heading:'Buchungsbedingungen',label:'Rechtliches',intro:'Über diese Website kommt keine verbindliche Buchung zustande. Fragt die geltenden Bedingungen vor einer Buchung direkt beim Boathouse an.'},
  mehr: {title:'Mehr',heading:'Alles auf einen Blick.',label:'Boathouse entdecken',intro:'Vom ersten Einblick bis zur Anreise: alle Bereiche des Boathouse.'},
};
export const faq = [
 ['Für wie viele Gäste ist das Haus gedacht?', 'Im Boathouse gibt es bis zu acht Schlafplätze. Zum Haus gehören drei Schlafräume, zwei Bäder und eine Schlafcouch im Wohnbereich.'],
 ['Liegt das Haus direkt am Wasser?', 'Ja. Garten, Badesteg und Bootshaus liegen direkt am Kanal in Neu Venedig.'],
 ['Welche Extras kann ich anfragen?', 'Whirlpool, Motorboot, Kanu und SUP stehen als kostenpflichtige Zusatzangebote zur Verfügung. Fragt sie für euren Termin mit an.'],
 ['Kann ich sofort online buchen?', 'Ihr könnt eine unverbindliche Anfrage über das Formular absenden. Preis, Verfügbarkeit und Bedingungen bestätigt das Boathouse persönlich.'],
 ['Sind Kinder willkommen?', 'Ja. Weil das Grundstück direkt ans Wasser grenzt, sollten Kinder dort beaufsichtigt werden.'],
 ['Gibt es WLAN?', 'Ja, WLAN steht im Haus zur Verfügung.'],
];
const hiddenPages = new Set(['preise-verfuegbarkeit','agb']);
export function isPagePublished(slug) {
  return Object.hasOwn(pages, slug) && !hiddenPages.has(slug);
}
export const noIndexPages = new Set(['mehr','impressum','datenschutz','agb','gaestebewertungen']);
const social = '/images/social.jpg';
export function metadataFor(title, description, path='/', image=social){
  return {
    title,description,
    alternates:{canonical:path},
    robots:site.index?{index:true,follow:true}:{index:false,follow:true},
    openGraph:{title,description,url:path,type:'website',locale:'de_DE',siteName:site.name,images:[{url:image,width:1200,height:630,alt:site.name}]},
    twitter:{card:'summary_large_image',title,description,images:[image]},
  };
}

