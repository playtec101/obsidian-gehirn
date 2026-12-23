# NAS-Hardware: anonymisierter Praxisvergleich

Zwei bestehende NAS-Installationen liefern Momentaufnahmen aus dem Alltag. Die Messungen sind **kein direkter Hardware-Benchmark** und keine Aussage über die notwendige Mindesthardware für das Obsidian-Gehirn.

![Anonymisierte Mittelwerte und beobachtete Spitzen](nas-hardware-praxisvergleich.png)

| Merkmal | Synology DS925+ | UGREEN DXP6800 Pro |
|---|---:|---:|
| Prozessor | AMD Ryzen Embedded V1500B (4 Kerne / 8 Threads) | Intel Core i5-1235U (10 Kerne / 12 Threads) |
| Arbeitsspeicher | 32 GB | 32 GB |
| Zeitraum | 15.–22.12.2026 | 20.12.2026, 23:00 – 23.12.2026, 12:28 |
| Stichprobe | 8.852 CPU-/RAM-Messwerte; 18 Stunden Messlücke | Praxisstichprobe |
| CPU Mittelwert | 29,9 % | 35 % |
| CPU Median | 23 % | 26 % |
| CPU Maximum | 100 % | 100 % |
| RAM Mittelwert | 40,1 % | 50,5 % |
| RAM Median | 39 % | nicht bekannt |
| RAM Maximum | 65 % | 82,1 % |

## Messmethodik und Grenzen

- Synology: CPU aus der Summe der DSM-CPU-Lastfelder, RAM aus DSM RealUsage.
- UGREEN: CPU-Wert aus Systemlast je Thread abgeleitet. Das ist nicht dieselbe Messgröße wie die DSM-CPU-Auslastung.
- Die Messzeiträume und Arbeitslasten unterscheiden sich. Es gab keine kontrollierte, identische Last und keine Vergleichsmessung der Antwortzeit. Spitzen sind beobachtete Maxima, keine Dauerlast.
- Aus den Daten lässt sich daher weder ein Leistungssieger noch eine Hardware-Mindestanforderung ableiten. Sie dienen lediglich der Einordnung zweier praktischer Installationen.

Die Grafik enthält ausschließlich aggregierte, anonymisierte Messwerte. Keine realen Notizen, Gerätekennungen, privaten Verläufe oder Zugangsdaten.

[Zur Projektübersicht](../../README.md)
