# Obsidian-Gehirn · lokales KI-Wissensarchiv

**Was:** Obsidian-Notizen und Paperless-Dokumente bilden ein lokales Wissensarchiv. Ein Bibliothekar (BB) findet Quellen, wertet eindeutige Angaben aus und macht Zusammenhänge in einer interaktiven 3D-Ansicht sichtbar.

**Warum:** Dokumente sollen privat bleiben. Für eine belegte lokale Antwort muss nicht jedes Mal ein kostenpflichtiges Sprachmodell verwendet werden.

**Wie:** Die vorhandene Wort-/Zahl-Suche wird um typisierte Quellenfelder erweitert. Originale, interne IDs und Verknüpfungen bleiben erhalten. Der 3D-Explorer folgt echten Haupt- und Unterordnern bis zur Datei, ohne feste Zahl von Bereichen. Uneindeutige Fälle bleiben zur Prüfung offen.

## Anleitung und Demo

- **[Neutraler Aufbauplan](docs/getting-started.md)** – Dienste, Datenfluss, Sicherheit und Vorgehen für eine eigene Installation.
- **[3D-Explorer-Demo](demo/README.md)** – komplett synthetisch, direkt aus dem heruntergeladenen Repo im Browser öffnbar, ohne Server oder KI.
- [Architektur](docs/architecture.md) · [Prüfmethodik](docs/evaluation.md) · [Entwicklungsstand](CHANGELOG.md)
- [Bisherige öffentliche 3D-Visualisierung (fiktive Daten)](https://wissensgehirn-3d-demo.resplendentgeranium33.chatgpt.site) – ergänzende Darstellung, nicht das private Live-System.
- [Anonymisierter NAS-Hardwarevergleich](docs/hardware/README.md) – Synology DS925+ / UGREEN DXP6800 Pro; kein direkter Benchmark.

## Nachgewiesener Stand · 30.12.2026

- OCR und eindeutige Belegzuordnung, stabile Referenzen, ausgewählte digitale E-Mail-Eingänge funktionieren lokal. Unklare Fälle benötigen Prüfung.
- Strukturierter Live-Index: 765 zulässige Quellen, 74.684 abgeleitete Felder, 0 ausstehend bei Live-Aktivierung. **69/69** richtige, quellenbelegte Live-Antworten in klar begrenzten Finanz-Fragefamilien; **40/40** separate unabhängige Finanz-Quellenfälle im Teststand; **20/20** Live-Vergleichsfälle unverändert.
- 3D-Ordnerhierarchie serverseitig live; vollständige freigegebene Quellen und Linkpaare geprüft. Abschließende visuelle Live-Prüfung bleibt offen.

**Grenze:** Keine allgemeine Genauigkeit über 90 % nachgewiesen; freie und mehrdeutige Fragen bleiben in Arbeit. Die vollständige unabhängige Produktions-Bauanleitung ist noch nicht verfügbar. Dieses öffentliche Repo enthält einen neutralen Aufbauplan und eine synthetische Referenzdemo – nicht die private Installation oder deren Daten.

Referenzhardware: Synology DS925+, AMD Ryzen Embedded V1500B (4 Kerne, 8 Threads), 32 GB RAM, ohne dedizierte GPU. Home Assistant läuft als VM, weitere Dienste in Docker. Claude/ChatGPT-Sitzungen sind davon getrennt. Keine Mindesthardware-Aussage aus einem kontrollierten Benchmark.

Feedback zu lokalen Such-, Extraktions- und Prüfverfahren ist willkommen. Bitte keine privaten Dokumente, Zugangsdaten oder Serverdetails veröffentlichen.

---

**English:** Local-first knowledge archive, source-backed structured extraction and an interactive folder explorer. The public repo contains a neutral setup plan and a self-contained synthetic demo, not the private production installation. Finance evaluation results are scoped, not general question-answering accuracy.
