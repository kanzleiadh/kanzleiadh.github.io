// Einträge der Suche (Strg + K). Rechtsgebiete kommen aus _data/rechtsgebiete.yml,
// Anwälte aus allen Seiten mit "person:" im Front Matter.
const ninja = document.querySelector('ninja-keys');

const go = (url) => () => {
  window.location.href = url;
};

ninja.data = [
  { id: 'seite-start', title: 'Startseite', section: 'Seiten', handler: go("/") },
  { id: 'seite-rechtsgebiete', title: 'Rechtsgebiete – Übersicht', section: 'Seiten', handler: go("/rechtsgebiete/") },
  { id: 'seite-rechtsanwaelte', title: 'Rechtsanwälte', section: 'Seiten', handler: go("/rechtsanwaelte/") },
  { id: 'seite-kontakt', title: 'Kontakt & Anfahrt', section: 'Seiten', keywords: 'adresse anfahrt öffnungszeiten', handler: go("/kontakt/") },
  {
    id: "rg-rechtsgebiete-allgemeines-zivilrecht",
    title: "Allgemeines Zivilrecht",
    keywords: "Streit um Kaufvertrag, Handwerkerleistung oder offene Forderung? Wir vertreten Ihre Interessen – außergerichtlich und vor Gericht.",
    section: 'Rechtsgebiete',
    handler: go("/rechtsgebiete/allgemeines-zivilrecht/"),
  },
  {
    id: "rg-rechtsgebiete-arbeitsrecht",
    title: "Arbeitsrecht",
    keywords: "Kündigung, Abmahnung oder Aufhebungsvertrag – wir vertreten Arbeitnehmer und Arbeitgeber.",
    section: 'Rechtsgebiete',
    handler: go("/rechtsgebiete/arbeitsrecht/"),
  },
  {
    id: "rg-rechtsgebiete-auslaenderrecht",
    title: "Ausländerrecht",
    keywords: "Aufenthaltstitel, Familiennachzug oder Einbürgerung – wir begleiten Sie bei Verfahren vor der Ausländerbehörde.",
    section: 'Rechtsgebiete',
    handler: go("/rechtsgebiete/auslaenderrecht/"),
  },
  {
    id: "rg-rechtsgebiete-bank-und-kapitalmarktrecht",
    title: "Bank- \u0026 Kapitalmarktrecht",
    keywords: "Geldanlage, Gebühren, Kredit oder Versicherung – wir vertreten Sie bei Streit mit Banken und Versicherern.",
    section: 'Rechtsgebiete',
    handler: go("/rechtsgebiete/bank-und-kapitalmarktrecht/"),
  },
  {
    id: "rg-rechtsgebiete-miet-und-wohnungseigentumsrecht",
    title: "Miet- \u0026 WEG-Recht",
    keywords: "Mieterhöhung, Kündigung, Nebenkosten, WEG – wir vertreten Vermieter, Mieter und Wohnungseigentümer.",
    section: 'Rechtsgebiete',
    handler: go("/rechtsgebiete/miet-und-wohnungseigentumsrecht/"),
  },
  {
    id: "rg-rechtsgebiete-verkehrsrecht",
    title: "Verkehrsrecht",
    keywords: "Verkehrsunfall, Bußgeldbescheid oder Führerschein in Gefahr? Ein Fachanwalt für Verkehrsrecht vertritt Sie.",
    section: 'Rechtsgebiete',
    handler: go("/rechtsgebiete/verkehrsrecht/"),
  },
  {
    id: "rg-rechtsgebiete-verwaltungsrecht",
    title: "Verwaltungsrecht",
    keywords: "Antrag abgelehnt oder belastender Bescheid erhalten? Wir prüfen Widerspruch und Klage.",
    section: 'Rechtsgebiete',
    handler: go("/rechtsgebiete/verwaltungsrecht/"),
  },
  {
    id: "ra-rechtsanwaelte-dr-steffen-dey",
    title: "Dr. Steffen Dey",
    keywords: "Verkehrsrecht Arbeitsrecht Zivilrecht",
    section: 'Rechtsanwälte',
    handler: go("/rechtsanwaelte/dr-steffen-dey/"),
  },
  {
    id: "ra-rechtsanwaelte-sascha-froehlig",
    title: "Sascha Fröhlig",
    keywords: "Mietrecht Wohnungseigentumsrecht Verkehrsrecht Verwaltungsrecht Ausländerrecht Zivilrecht",
    section: 'Rechtsanwälte',
    handler: go("/rechtsanwaelte/sascha-froehlig/"),
  },
  {
    id: 'anrufen',
    title: "Anrufen: 069 / 829937-0",
    keywords: 'telefon anruf termin',
    section: 'Kontakt',
    handler: go("tel:+496982993700"),
  },
  { id: 'impressum', title: 'Impressum', section: 'Rechtliches', handler: go("/impressum/") },
  { id: 'datenschutz', title: 'Datenschutz', section: 'Rechtliches', handler: go("/datenschutz/") },
];
