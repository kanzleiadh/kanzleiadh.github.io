---
permalink: /assets/js/search-data.js
---
// Einträge der Suche (Strg + K). Rechtsgebiete kommen aus _data/rechtsgebiete.yml,
// Anwälte aus allen Seiten mit "person:" im Front Matter.
const ninja = document.querySelector('ninja-keys');

const go = (url) => () => {
  window.location.href = url;
};

ninja.data = [
  { id: 'seite-start', title: 'Startseite', section: 'Seiten', handler: go({{ '/' | relative_url | jsonify }}) },
  { id: 'seite-rechtsgebiete', title: 'Rechtsgebiete – Übersicht', section: 'Seiten', handler: go({{ '/rechtsgebiete/' | relative_url | jsonify }}) },
  { id: 'seite-rechtsanwaelte', title: 'Rechtsanwälte', section: 'Seiten', handler: go({{ '/rechtsanwaelte/' | relative_url | jsonify }}) },
  { id: 'seite-kontakt', title: 'Kontakt & Anfahrt', section: 'Seiten', keywords: 'adresse anfahrt öffnungszeiten', handler: go({{ '/kontakt/' | relative_url | jsonify }}) },
  {%- for rg in site.data.rechtsgebiete %}
  {
    id: {{ rg.url | slugify | prepend: 'rg-' | jsonify }},
    title: {{ rg.title | jsonify }},
    keywords: {{ rg.teaser | strip_html | jsonify }},
    section: 'Rechtsgebiete',
    handler: go({{ rg.url | relative_url | jsonify }}),
  },
  {%- endfor %}
  {%- assign anwaelte = site.pages | where_exp: 'p', 'p.person' %}
  {%- for a in anwaelte %}
  {
    id: {{ a.url | slugify | prepend: 'ra-' | jsonify }},
    title: {{ a.title | jsonify }},
    keywords: {{ a.person.knows_about | join: ' ' | jsonify }},
    section: 'Rechtsanwälte',
    handler: go({{ a.url | relative_url | jsonify }}),
  },
  {%- endfor %}
  {
    id: 'anrufen',
    title: {{ 'Anrufen: ' | append: site.kanzlei.phone | jsonify }},
    keywords: 'telefon anruf termin',
    section: 'Kontakt',
    handler: go({{ 'tel:' | append: site.kanzlei.phone_href | jsonify }}),
  },
  { id: 'impressum', title: 'Impressum', section: 'Rechtliches', handler: go({{ '/impressum/' | relative_url | jsonify }}) },
  { id: 'datenschutz', title: 'Datenschutz', section: 'Rechtliches', handler: go({{ '/datenschutz/' | relative_url | jsonify }}) },
];
