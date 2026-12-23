// Läuft synchron im <head>, bevor die Seite gezeichnet wird, damit kein falsches Farbschema und
// kein falsches Farbpaar aufblitzt.
// Der SHA-256-Hash dieses Textes steht in der Content Security Policy (astro.config.mjs).
export const colorSchemeScript =
  "try{const s=localStorage.getItem('color-scheme'),p=localStorage.getItem('palette');if(s)document.querySelector('meta[name=\"color-scheme\"]').content=s;if(p)document.documentElement.dataset.palette=p}catch{}";
