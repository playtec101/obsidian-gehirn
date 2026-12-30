# Architektur und Datenfluss

[Zur Übersicht](../README.md) · [Aufbauplan](getting-started.md) · [Prüfmethodik](evaluation.md)

## 1. Vom Original zur Quelle

```text
Scanner / geeignete digitale Belege / ausgewählte E-Mail-Eingänge
                           │
                     Paperless-ngx
               OCR · Quelldokument · Metadaten
                           │
Obsidian-Notizen ──→ Bibliothekar (BB) ──→ lokaler Wort-/Zahl-Index
                           │                       │
                           └──────── typisierte Quellenfelder
                                                   │
            Belegbare Abfrage / exakte Berechnung / Fundstelle
                                                   │
                    Notiz-Chat und interaktiver 3D-Explorer
```

Das Original bleibt die maßgebliche Quelle. OCR ist ein Hilfsmittel und kann falsch oder unvollständig sein. Zuordnungen erfolgen nur, wenn Inhalt, Quelle und relevante Angaben eindeutig belegt sind. Andernfalls bleibt der Fall offen zur Prüfung. Ein stabiler interner Quellenverweis verknüpft zusätzliche Auswertungen mit dem Original, ohne eine Zweitkopie als Ersatz für das Dokument zu erzeugen.

## 2. Zwei getrennte Aufgaben: Finden und Antworten

- Der Wort-/Zahl-Index findet relevante Quellen und berücksichtigt exakte Begriffe, Beträge, Datumsangaben und Kennungen.
- **Typisierte Felder** sind aus bestätigten Quellen abgeleitete, maschinenlesbare Angaben, beispielsweise ein Datum, ein Betrag mit Währung oder ein Dokumenttyp. Sie erweitern denselben bestehenden Index; es gibt keine zusätzliche parallele Wissensdatenbank.
- Für klar definierte Fragen liefert eine deterministische Abfrage oder Berechnung eine Antwort und ihren Quellenverweis. Sie benötigt dafür nicht zwingend ein generatives KI-Modell.
- Bei fehlenden, widersprüchlichen oder mehrdeutigen Angaben gibt es keinen scheinbar exakten Wert. Eine Fundstellenliste oder eine Rückfrage ist besser als eine erfundene Antwort.
- Ein lokales Sprachmodell kann bei Formulierung, freien Fragen und komplexeren Fällen helfen, ersetzt aber nicht die Prüfung von Quellen und Zahlen. Externe KI ist nicht vorausgesetzt für die eindeutigen lokalen Abfragen. Ein MCP-Zugang kann freigegebene Suchergebnisse für Assistenten vermitteln; die lokale, belegte Abfrage bleibt vom jeweiligen KI-Anbieter getrennt.

### Eng begrenzte kostenlose Beratung als letzter Ausweg

Primär bleiben belegt-regelbasierte Abfragen und lokale Modelle maßgeblich. Wenn diese Kette keine Lösung liefert **und** eine bezahlte KI nicht verfügbar ist, kann als letzte Option ein kostenloses externes Cloudflare-Workers-AI-Modell eine reine Beratung abgeben. Nur anonyme kategoriale Merkmale werden übermittelt, keine Originaldokumente, OCR-Texte, Notizinhalte, personenbezogenen Details oder konkreten Belegwerte. Ein unabhängiger lokaler Prüfer muss den Vorschlag an der Originalquelle bestätigen; die externe Antwort ist niemals selbst die Evidenz. Es gibt höchstens fünf solche Aufrufe täglich. Wenn der überprüfte kostenlose Zugang ausläuft oder die Bedingungen nicht sicher erfüllt sind, bleibt der Weg deaktiviert und der Fall offen. Das ist keine allgemeine Ersatz-KI und keine Zusage dauerhaft kostenloser oder zuverlässiger Verfügbarkeit.

### Neutrales Datenmodell zur Erklärung (nicht die private Produktionsschematik)

| Konzept | Fiktives Beispiel | Zweck |
|---|---|---|
| Quellenreferenz | `DEMO-EIN-01` | Stabiler Verweis auf genau eine Demoquelle |
| Dokumentart | `einkauf` | Abfragebereich einschränken |
| Datum | `2026-01-15` | Chronologie eindeutig auswerten |
| Betrag in kleinster Währungseinheit | `1234` | Rechnen ohne Rundungsfehler |
| Währung | `EUR` | Einheit explizit halten |
| Belegstelle | `Gesamtbetrag` | Nachvollziehbarkeit der Antwort |

Das Beispiel ist vollständig synthetisch und erläutert das Prinzip, nicht die tatsächlichen Tabellen oder Schnittstellen der privaten Installation. In einem realen Aufbau müssen Zuordnung, Einheiten, Quellenrevision und Berechtigungen zusammen geprüft werden.

## 3. Der 3D-Explorer ist Navigation, kein bloßes Bild

Die Startansicht verwendet die tatsächlichen Hauptordner des freigegebenen Wissensbestands. Es gibt keine feste Zahl von Bereichen und keine künstliche fachliche Umsortierung der Originale. Klick auf einen Ordner zeigt seine unmittelbaren Unterordner und direkt enthaltenen Dateien. Weitere Unterordner lassen sich beliebig tief öffnen. Der Pfad oben und ein Zurück-Knopf führen zur übergeordneten Ebene. Einzelne Dateien haben ihre ursprünglichen Referenzen, und vorhandene Verknüpfungen bleiben erhalten.

Der Bibliothekar kann als zentrale, visuelle Einstiegsebene dienen. Die Größe und Lage von Bereichen in der eigentlichen Darstellung beruhen auf verfügbarer Struktur und beobachteten Beziehungen; die Visualisierung soll keine Wissensqualität aus Knotengröße ableiten. Die Datenautobahn zeigt in der privaten Installation beobachtete Vorgänge. In der [öffentlich mitgelieferten Demo](../demo/README.md) ist eine Animation ausdrücklich nur eine synthetische Darstellung, keine Live-Telemetrie.

## 4. Zugriff und Reproduzierbarkeit

- Der Browser sieht nur die für seine Sitzung freigegebenen Quellen; die Anzeige ist keine zusätzliche Berechtigungsprüfung und darf keine Daten erweitern.
- Originale, abgeleitete Felder und die Verknüpfung zwischen beiden müssen getrennt prüfbar sein. Eine Aktualisierung des Index soll die ursprüngliche Quellenreferenz nicht verändern.
- Protokolle enthalten nur das für Diagnose und Nachvollziehbarkeit Notwendige. Private Daten und Geheimnisse gehören weder in ein öffentliches Repo noch in Beispieldateien.
- Änderungen an Modell, Index oder Extraktionsregeln werden vor dem Einsatz anhand unabhängiger, tatsächlich vorhandener Quellen separat gemessen. Sie dürfen andere vorhandene Funktionen nicht stillschweigend verschlechtern.

Die öffentlich verfügbaren Texte sind eine Architekturübersicht. Private Implementierungsdetails, konkrete Serverkonfigurationen, Quellpfade, Rechte und Dokumente sind bewusst nicht enthalten.
