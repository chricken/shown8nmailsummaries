# Zweck

Stell Dir vor, Du hast einen Wirkflow in n8n, der neue Mails in einem bewertet und Zusammenfassungen schreibt.
Diese Zusammenfassungen sollen dann in einer Übersicht angezeigt werden.

Diese App stellt die Übersicht dar.

# Aufbau
Dies ist ein Node-Server, der einen bestimmten Ordner ausliest und die Dateien in diesem Ordner analysiert.

Die Dateien in dem Ordner sind im JSON-Format und stellen die Mails dar.

Der Ordner mit den Mails wird über eine JSON-Datei eingelesen.

Später soll dieses Tool in meinem Webserver als Modul bereitgestellt werden.