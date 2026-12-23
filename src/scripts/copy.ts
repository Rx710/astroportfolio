/** Kopiert den Wert aus data-copy in die Zwischenablage und meldet das Ergebnis in #notice. */
const notice = document.querySelector<HTMLElement>('#notice');
let timer: ReturnType<typeof setTimeout> | undefined;
let lastMessage = '';

function announce(message: string, duration: number) {
  if (!notice) return;
  clearTimeout(timer);
  // VoiceOver überspringt identische Meldungen; ein geschütztes Leerzeichen macht sie unterscheidbar.
  if (message === lastMessage) message += '\u00A0';
  lastMessage = message;
  notice.textContent = '';
  requestAnimationFrame(() => (notice.textContent = message));
  timer = setTimeout(() => (notice.textContent = ''), duration);
}

document.addEventListener('click', async (event) => {
  const button = (event.target as Element).closest<HTMLButtonElement>('button[data-copy]');
  if (!button) return;
  const text = button.dataset.copy!;
  try {
    await navigator.clipboard.writeText(text);
    announce('E-Mail-Adresse kopiert', 2300);
  } catch {
    // Ohne Zugriff auf die Zwischenablage (z. B. ohne HTTPS) die Adresse zum Abschreiben zeigen.
    announce(text, 6500);
  }
});
