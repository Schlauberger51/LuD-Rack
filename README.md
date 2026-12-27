# LuD Rack

Planungsprogramm für 19″-Racks: Schränke bestücken, verkabeln und in 3D ansehen. Für Mac und Windows 11, läuft komplett offline.

## Funktionen

- **Planen:** Geräte per Drag & Drop einsetzen, vorne und hinten, mehrere Schränke nebeneinander
- **Bibliothek:** rund 700 Einträge, viele mit Front- und Rückseitenfoto, über 90 mit detailliertem 3D-Modell
- **Rackwannen:** Converter und andere Kleingeräte in Wannen und Rahmen einplanen
- **Verkabeln:** Kabel zwischen Anschlüssen ziehen und als Kabelliste bearbeiten
- **Etiketten:** Kabelnummern, Gerätenamen und eigene Texte auf dem Brother PT-P700 drucken
- **Anschlüsse:** Buchsen je Gerät festlegen und auf dem Foto positionieren
- **3D-Ansicht:** drehen, zoomen, Kabel einblenden, eigene Schränke als STEP oder SVG importieren
- **Export:** PDF, Stückliste als CSV, 3D-Bild als PNG, Projekt als JSON

## Download

Die fertigen Programme liegen unter [Releases](https://github.com/Schlauberger51/LuD-Rack/releases/latest).

| System | Datei |
| --- | --- |
| Mac mit M-Chip | `LuD-Rack-Mac-Apple-Chip.zip` |
| Mac mit Intel-Prozessor | `LuD-Rack-Mac-Intel.zip` |
| Windows 11 | `LuD-Rack-Windows-11.zip` |

## Installation

Die Programme sind nicht bei Apple oder Microsoft signiert. Beim ersten Start erscheint deshalb eine Warnung.

### Mac

1. ZIP entpacken und das Programm in den Ordner „Programme“ ziehen.
2. Programm öffnen. macOS blockiert den ersten Start.
3. Unter „Systemeinstellungen → Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

### Windows 11

1. ZIP vollständig entpacken.
2. Die `.exe` im entpackten Ordner starten.
3. Bei der Warnung auf „Weitere Informationen → Trotzdem ausführen“ klicken.

## Etiketten drucken

Unterstützt wird der Brother PT-P700 am USB-Anschluss. Das Fenster öffnet sich über „Etiketten drucken“ in der Kabelliste oder im Menü „Export“. Nötig ist ein Programm-Download ab Version 1.3.6, das automatische Update älterer Programme reicht dafür nicht.

- **Mac:** Der Drucker wird direkt angesprochen, das eingelegte Band wird erkannt.
- **Windows 11:** Der Druckertreiber von Brother muss installiert sein. Die Bandbreite wird von Hand eingestellt.
- Der Modus „Editor Lite“ muss aus sein: Taste am Drucker gedrückt halten, bis ihr grünes Licht ausgeht.

Es gibt drei Formen: Fahne, Wickel und gerades Etikett. Die App merkt sich, welche Kabelnummern schon gedruckt sind.

## Updates

Das Programm sucht beim Start und danach alle vier Stunden nach einer neuen Version. Von Hand geht es im Menü über „Nach Updates suchen …“.

- Installiert wird erst nach einem Klick auf „Jetzt aktualisieren“.
- Meist werden nur die geänderten Dateien geladen und per Prüfsumme (SHA-256) kontrolliert.
- Schlägt ein Update fehl, läuft die bisherige Version weiter.
- Selten ist ein kompletter Download nötig. Das Programm öffnet dann die Download-Seite.

## Projekte und Daten

Projekte werden automatisch auf dem eigenen Rechner gespeichert und nicht hochgeladen. Ins Internet geht das Programm nur für Updates.

Für Sicherungskopien oder den Wechsel zwischen Mac und Windows das Projekt als Datei sichern. Ab Version 1.2.6 sind STEP-Schränke darin enthalten, in älteren Projektdateien fehlen sie und müssen neu importiert werden.

## Tastenkürzel

| Aktion | Mac | Windows |
| --- | --- | --- |
| Gerät suchen | `/` | `/` |
| Auswahl um 1 HE verschieben | `↑` `↓` | `↑` `↓` |
| Auswahl duplizieren | `⌘ D` | `Strg D` |
| Auswahl entfernen | `⌫` | `Entf` |
| Rückgängig | `⌘ Z` | `Strg Z` |
| Wiederholen | `⇧ ⌘ Z` | `Strg Umschalt Z` |
| Projekt sichern | `⌘ S` | `Strg S` |
| Projekt laden | `⌘ O` | `Strg O` |
| Als PDF exportieren | `⌘ P` | `Strg P` |
| Etiketten drucken | `⇧ ⌘ P` | `Strg Umschalt P` |

## Hinweise

- Maße, Gewichte und Leistungsangaben sind teilweise geschätzt. Vor Bestellung oder Einbau bitte mit dem Datenblatt des Herstellers abgleichen.
- Marken, Produktnamen und Produktbilder gehören den jeweiligen Herstellern. LuD Rack ist kein Produkt dieser Hersteller und steht in keiner Verbindung zu ihnen.

## Verwendete Software

[Electron](https://github.com/electron/electron), [three.js](https://github.com/mrdoob/three.js), [jsPDF](https://github.com/parallax/jsPDF), [fflate](https://github.com/101arrowz/fflate), [occt-import-js](https://github.com/kovacsv/occt-import-js) und [Draco](https://github.com/google/draco). Es gelten die Lizenzen der jeweiligen Projekte.
