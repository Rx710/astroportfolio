import portrait from '../assets/images/portrait-cutout.png';
import shareImage from '../assets/images/share.jpg';

/**
 * Persönliche Angaben. Projekte, Notizen, Tools und Lernthemen liegen in src/content/.
 * Die Kontaktadresse ist auf der Seite öffentlich sichtbar.
 */
/** Eckdaten unter „Über mich“, z. B. { label: 'Standort', value: 'Musterstadt' }. Leere Liste: entfällt. */
const facts: { label: string; value: string }[] = [];

/** Profile und Lebenslauf, z. B. { label: 'GitHub', url: 'https://github.com/…' }. Erscheinen bei „Über mich“ und im Kontakt. */
const links: { label: string; url: string }[] = [];

export const profile = {
  name: 'Robin Mahlstädt',
  firstName: 'Robin',
  lastName: 'Mahlstädt',
  email: 'robin.mahlstaedt@outlook.de',
  jobTitle: 'Junior-Softwareentwickler',
  /** Kurzer Verfügbarkeitshinweis unter der Einleitung. Bei leerem Text entfällt er. */
  status: '',
  introduction: 'Ich baue Web‑Apps, von der Datenbank bis zur Benutzeroberfläche.',
  description:
    'Robin Mahlstädt, Junior-Softwareentwickler. Entdecke meine Webprojekte, probiere die Demos aus und lies meine Notizen zur Entwicklung.',
  /** Freigestelltes PNG mit transparentem Hintergrund, 1080 × 1256 Pixel. */
  portrait,
  portraitAlt: 'Schwarz-Weiß-Porträt von Robin Mahlstädt in einem schwarzen T-Shirt',
  /** Vorschaubild beim Teilen der Seite, 1200 × 630 Pixel. */
  shareImage,
  facts,
  links,
  about: [
    'Die besten Ideen für kleine Tools kommen mir, wenn mich im Alltag etwas nervt.',
    'Meist fange ich mit einer Skizze an und baue dann die kleinste Version, die ich selbst nutzen kann. Gerade tüftle ich daran, wie Web-Apps schnell reagieren, auch offline funktionieren und sich mit der Tastatur bedienen lassen.',
  ],
} as const;
