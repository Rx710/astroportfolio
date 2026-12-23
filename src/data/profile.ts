import portrait from '../assets/images/portrait.jpg';

/**
 * Persönliche Angaben. Projekte, Notizen, Tools und Lernthemen liegen in src/content/.
 * Die Kontaktadresse ist auf der Seite öffentlich sichtbar.
 */
export const profile = {
  name: 'Robin Mahlstädt',
  firstName: 'Robin',
  email: 'robin.mahlstaedt@outlook.de',
  /** Zwei Zeilen der Berufsbezeichnung im Hero. */
  role: ['Software-', 'entwickler'],
  jobTitle: 'Junior-Softwareentwickler',
  /** Kurzer Verfügbarkeitshinweis über der Überschrift. Bei leerem Text entfällt er. */
  status: '',
  introduction: 'Als Junior‑Entwickler baue ich Web‑Apps – von der Datenbank bis zur Benutzeroberfläche.',
  description:
    'Robin Mahlstädt, Junior-Softwareentwickler. Entdecke meine Webprojekte, probiere die Demos aus und lies meine Notizen zur Entwicklung.',
  /** Ausschnitt im Seitenverhältnis 0,86 (z. B. 1080 × 1256 Pixel). */
  portrait,
  portraitAlt: 'Schwarz-Weiß-Porträt von Robin Mahlstädt in einem schwarzen T-Shirt vor hellem Hintergrund',
  about: [
    'Die besten Ideen für kleine Tools kommen mir, wenn mich im Alltag etwas nervt.',
    'Meist fange ich mit einer Skizze an und baue dann die kleinste Version, die ich selbst nutzen kann. Gerade tüftle ich daran, wie Web-Apps schnell reagieren, auch offline funktionieren und sich mit der Tastatur bedienen lassen.',
  ],
} as const;
