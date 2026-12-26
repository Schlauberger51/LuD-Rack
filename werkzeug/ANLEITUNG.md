# Bibliothek aktualisieren

Quelle ist die Webseite des Planers; hier liegt nur, was daraus gebaut wird. `quelle.json` hält den zuletzt übernommenen Stand fest.

1. Stand der Quelle mit `version` in `quelle.json` vergleichen. Gleich: fertig.
2. Dateiliste der Quelle als Text ablegen, je Zeile `pfad sha256` (die ersten 8 Zeichen reichen), dann `python3 werkzeug/update.py plan LISTE`.
3. Jede Datei unter „zu laden“ holen und mit `python3 werkzeug/update.py setzen PFAD DATEI` übernehmen. `index.html` immer laden, auch wenn sie nicht genannt ist.
4. `python3 werkzeug/update.py bauen STAND` baut die Seite, prüft sie im Browser und zählt die Version hoch.
5. `python3 werkzeug/update.py hochladen` lädt erst die Dateien, dann `version.json`. Erst danach melden die Apps das Update.

Bricht `umbau.py` mit `AssertionError` ab, wurde die Stelle in der Quelle geändert: die gesuchte Textstelle dort anpassen. Schlägt die Prüfung fehl, nicht hochladen.

Geräte-Nummern dürfen sich nie verschieben, sonst zeigen gespeicherte Projekte falsche Geräte.
Das Programm selbst (Electron) wird hier nicht gebaut; `shell` in `version.json` deshalb nicht ändern.
