---
title: Was passiert, wenn der lokale Speicher voll ist?
topic: Browser-APIs
order: 3
sample: true
---

Manchmal lässt sich nicht einmal eine einzelne Aufgabe speichern. Vielleicht ist der Speicherplatz aufgebraucht, vielleicht blockieren die Datenschutzeinstellungen den Zugriff.

Orbit behält deshalb eine Kopie im Arbeitsspeicher. Wenn das Speichern fehlschlägt, bleiben die Änderungen für die aktuelle Sitzung erhalten. Ein Hinweis macht das sichtbar. Im Browsertest lasse ich dafür `setItem` gezielt einen Fehler auslösen.
