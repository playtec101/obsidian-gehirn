# Prüfmethodik und nachgewiesene Ergebnisse

[Zur Übersicht](../README.md) · [Architektur](architecture.md)

## Momentaufnahme vom 30.12.2026

| Getrennter Prüfbereich | Ergebnis | Was das Ergebnis belegt |
|---|---:|---|
| Strukturierter Index bei Live-Aktivierung | 765 zulässige Quellen, 74.684 abgeleitete Felder, 0 ausstehend | Der bestehende lokale Wort-/Zahl-Index war zu diesem Zeitpunkt um maschinenlesbare Quellenfelder erweitert. |
| Klar definierte Finanz-Fragefamilien, live | 69/69 richtige Antworten mit Originalquelle | Belegte Antworten für genau diese eingegrenzten Familien. |
| Separater, unabhängiger Finanz-Quellenbestand im Teststand | 40/40 richtige Quellenfälle | Diese davon getrennten geprüften Testfälle; keine Aussage über alle freien Fragen. |
| Vorher/Nachher-Vergleich ausgewählter Live-Fälle | 20/20 unverändert | Kein beobachteter Rückschritt in diesen Vergleichsfällen, keine vollständige Regressionsabdeckung. |
| 3D-Explorer, produktive serverseitige Ausgabe | Vollständigkeit der freigegebenen Knoten und exakten Linkpaare geprüft; Ordnerstruktur bis zu tatsächlichen Dateien | Die Daten-/Navigationsstruktur blieb vollständig erhalten. Die abschließende visuelle Live-Prüfung durch den Browser ist ein eigener noch offener Schritt. |

Die Mengen sind aggregierte Momentaufnahmen. Keine realen Dokumente, Kontobeträge, persönlichen Fragen, IP-Adressen oder privaten Protokolle werden veröffentlicht.

**Keine globale Trefferquote:** Die Finanzfälle dürfen weder einfach zu einer allgemeinen Stichprobe addiert noch auf andere Themenbereiche übertragen werden. Eine Aussage „das System antwortet zu über 90 % richtig“ ist mit diesen Daten nicht nachgewiesen. Freie, mehrdeutige, mehrdokumentige und andere Fragen bleiben separat zu prüfen.

## Eng begrenzter externer Beratungsweg

Ein tatsächlicher, anonymisierter Referenzfall wurde über den streng begrenzten kostenlosen Cloudflare-Workers-AI-Beratungsweg in 1,7 Sekunden korrekt bearbeitet und unabhängig lokal bestätigt. Der Weg ist als letzter Ausweg nur bei gescheiterter lokaler Kette und nicht verfügbarer bezahlter KI aktiv; höchstens fünf Aufrufe pro Tag, ausschließlich anonyme kategoriale Merkmale, keine Rohdokumente. Nach Ablauf des nachgewiesenen kostenlosen Zugangs bleibt er gesperrt. **Ein einziger Referenzfall belegt weder eine allgemeine Genauigkeit noch typische Latenz, Verfügbarkeit oder dauerhafte Kostenlosigkeit.** Die öffentlichen Demos bleiben rein synthetisch und verwenden diesen Dienst nicht.

## Empfohlene unabhängige Prüfung

1. **Quellen finden:** Vorab bekannte richtige Originalquellen in einer unabhängigen Auswahl festlegen. Retrieval getrennt bewerten (etwa ob die Quelle unter den ersten fünf bzw. zwanzig Treffern ist).
2. **Antwort belegen:** Für tatsächlich beantwortbare Fragen vorab die erwartete Antwort und Belegstelle aus dem Original festlegen; Richtigkeit, Währung/Einheit und Quellenbezug prüfen. Eine gefundene Quelle ist noch keine richtige Antwort.
3. **Nicht beantwortbar:** Bei fehlender oder widersprüchlicher Evidenz ist „nicht eindeutig belegbar“ eine erwünschte, aber getrennt zu zählende Reaktion. Bei beantwortbaren Fragen dürfen ausgelassene Antworten nicht aus dem Nenner verschwinden.
4. **Regressionsvergleich:** Gleiche unabhängige, real vorhandene Quellen und Fragestellungen vorher und nachher vergleichen. Fehler, nicht beantwortete Fälle, Latenz und Ressourcenbedarf festhalten.
5. **Freigabe:** Eine Regel oder ein Modell erst einsetzen, wenn vorab definierte Akzeptanzkriterien für die betroffene Aufgabe erfüllt sind. Quellintegrität und Berechtigungen müssen erhalten bleiben; ein Rückweg muss möglich sein.

Die öffentliche Demo besitzt eine kleine reproduzierbare **synthetische** Beispielstruktur. Ihre Tests zeigen Navigation, Referenzen und die illustrative Abfrage; sie prüfen weder den privaten Produktionsbestand noch Modellgenauigkeit.
