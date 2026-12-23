/**
 * Farbpaare der Seite. Die Farbwerte stehen in src/styles/global.css unter [data-palette='…'].
 * Das erste Paar ist die Voreinstellung.
 */
export const palettes = ['kobalt', 'mandarine', 'lavendel', 'limette', 'rosa'] as const;
export const paletteName = (id: string) => id[0].toUpperCase() + id.slice(1);
