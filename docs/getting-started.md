# Neutraler Aufbauplan für ein lokales Wissensarchiv

[Zur Übersicht](../README.md) · [Architektur](architecture.md)

Diese Schritte helfen beim Entwurf einer eigenen Installation. Sie sind bewusst unabhängig von konkreten privaten Serverpfaden, Adressen oder Zugangsdaten. Das Repository stellt noch keinen vollständigen Produktions-Installer bereit. Prüfe bei Softwareinstallation stets die aktuellen offiziellen Anleitungen und Systemanforderungen der jeweiligen Projekte.

## Voraussetzungen

- Ein Rechner oder NAS, auf dem die geplanten Dienste zuverlässig verfügbar sind, mit ausreichendem Speicher für Originale, OCR und einen Index. Ein dedizierter Grafikprozessor ist für die deterministischen Abfragen nicht nötig; der lokale Sprachmodellbetrieb hängt von Größe und Hardware ab.
- Ein regelmäßiges Backup deiner Originaldokumente und Notizen, inklusive überprüfter Wiederherstellung. Ein Index kann neu aufgebaut werden; Originale sind nicht ersetzbar.
- Eine klare Regel, welche Personen und Dienste welche Quellen lesen oder ändern dürfen. Halte den Zugriff zunächst privat im eigenen Netz; veröffentliche keinen ungesicherten Dokumenten- oder Modellserver.

## Schrittweise umsetzen

### 1 · Wissensbasis

Erstelle eine eigene Obsidian-Wissensbasis mit Markdown-Dateien. Nutze tatsächlich benötigte Ordner und Unterordner, nicht eine vorgegebene Zahl von Themen. Teste mit eigenen unkritischen Dateien, ob Pfad, Titel, Links und Anhänge korrekt erhalten bleiben. Erfinde keine produktiven Belege und verwende für öffentliche Beispiele ausschließlich ausdrücklich synthetische Daten.

Offizielle Webseite: [Obsidian](https://obsidian.md/).

### 2 · Dokumenteneingang und OCR

Richte Paperless-ngx getrennt ein und gib dem Scanner bzw. ausgewählten E-Mail-Eingängen nur die erforderlichen Rechte. Prüfe zunächst echte, bereits vorliegende Dokumente (datiert, Original unverändert, OCR sichtbar). Weise nur eindeutige Dokumentarten, Referenzen und Zielbereiche automatisch zu. Markiere unklare Fälle zur Prüfung; lösche keine Quelle aufgrund eines unsicheren OCR- oder Modellergebnisses.

Offizielle Dokumentation: [Paperless-ngx](https://docs.paperless-ngx.com/).

### 3 · Lokale Suche und verknüpfte Originale

Verbinde die für deinen Anwendungsfall berechtigten Notiz- und Dokumentquellen über einen lokalen Suchindex. Verwende stabile Quellenreferenzen, prüfe Dokument- und Notizpfade auf Gültigkeit und halte Suchtreffer an die jeweilige Quellenberechtigung gebunden. Benutze vorhandene Indexstrukturen, bevor du zusätzliche Datenbanken aufbaust.

Definiere zunächst kleine, überprüfbare Fragefamilien: zum Beispiel das jüngste Dokument einer bestimmten Art oder einen belegten Gesamtbetrag. Ergänze eindeutige Felder in standardisierter Form. Beträge mit expliziter Währung und Datum sollten nicht erst aus einer frei formulierten KI-Antwort geraten werden müssen.

### 4 · Optional: lokales Sprachmodell

Wenn du freie Textfragen bearbeiten möchtest, vergleiche lokale Modelle auf deiner tatsächlichen Hardware. Ollama ist eine mögliche lokale Laufzeit. Entscheidend sind Antwortkorrektheit, belegte Quellen, Latenz und Ressourcenverbrauch, nicht allein die Modellgröße. Schalte ein Modell nur für die Aufgaben ein, die es nachweislich besser erfüllt; bei Unklarheit soll es keine ungesicherte Antwort liefern.

Offizielle Webseite: [Ollama](https://ollama.com/).

### 5 · Interaktive Darstellung

Baue die Navigation aus bereits freigegebenen tatsächlichen Ordnerpfaden, statt einen zweiten Wissensbestand zu erzeugen. Jeder Knoten darf nur auf eine existierende, berechtigte Quelle verweisen. Die [synthetische Explorer-Demo](../demo/README.md) zeigt öffentlich das Prinzip ohne Backend: beliebige Ordnertiefe, direkte Unterordner und Dateien, Pfadnavigation und eine einfache belegte Beispielantwort.

### 6 · Messen, bevor du mehr automatisierst

Prüfe Suche, Extraktion und Antworten getrennt auf unabhängigen echten Quellen. Kontrolliere OCR, Beträge, Währung, Chronologie, Duplikate, fehlende Zahlungen und widersprüchliche Angaben. Definiere vor dem Einsatz die gewünschten Mindestwerte für eine konkrete Fragefamilie. Kein erfolgreicher Test einzelner Finanzfälle belegt eine allgemeine Genauigkeit für alle Themen.

Details: [Prüfmethodik und tatsächlich gemessene Teilstände](evaluation.md).

## Was du aus diesem Repository direkt nutzen kannst

```sh
git clone https://github.com/playtec101/obsidian-gehirn.git
cd obsidian-gehirn
```

Öffne anschließend `demo/index.html` aus dem heruntergeladenen Verzeichnis in einem Browser. Die Demo benötigt keinen Server, keinen API-Schlüssel, keine privaten Dateien und keine externe KI. Es gibt noch keinen vollständigen Docker-Compose-Aufbau der privaten Installation in diesem Repository; die oben stehenden Schritte sind ein Entwurfs- und Prüfplan, nicht ein ausführbares Produktionsrezept.
