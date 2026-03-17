## Übung

Ziel der Übungen ist es, **eine Struktur für den Quellcode** zu enwerfen, die zentrale Ideen der jeweiligen Architekturpatterns sichtbar macht.

Dabei gilt:

- Der Fokus liegt auf **Struktur und Abhängigkeiten**, nicht auf vollständiger Implementierung.
- Implementiere nur so viel Code, dass die **Rollen der Bausteine** erkennbar werden.
- **Technische Details und vollständige Implementierungen** sind nicht erforderlich.
- Verwende bei Bedarf **Stub- oder Dummy-Implementierungen**.

### Ports-and-Adapters

Wende das Muster auf die **Komponente zur Vortragsbereitstellung** von Kon-Fu an.

- Modelliere die fachliche Logik im **Kern** der Anwendung.
- Definiere die erforderlichen **eingehenden Ports** für den Zugriff auf die Fachlogik.
- Definiere die benötigten **ausgehenden Ports** für externe Funktionalität.
- Implementiere expemplarisch einzelne Anwendungsfälle.
- Verwende innerhalb des Kerns **ausschließlich Ports**, nicht deren Implementierungen.
- Stelle sicher, dass **alle Abhängigkeiten zum Kern zeigen**.

Ausgehende Adapter oder technische Infrastruktur müssen **nicht implementiert** werden. Es reicht, die Struktur der Ports und ihre Abhängigkeiten im Quellcode sichtbar zu machen.

Baue Test-Adapter falls du deinen Code mit Vitest prüfen möchtest.

### Feature-Sliced-Design

Nutze das Muster für den Entwurf einer Frontend-Struktur für die **Referentensicht** der Kon-Fu-Anwendung.

- Identifiziere relevante Aspekte, wie
  - die **Seiten** für Referenten
  - benötigte **Datenstrukturen**
  - wiederverwendbare Teile
  - etc.
- Ordne die Erkenntnisse in geeignete **Schichten und Slices**.

Implementiere eine mögliche **Projektstruktur (Schichten, Slices und Segmente)** und lege exemplarische Dateien an, die einander importieren. Die konkrete UI- oder Datenlogik muss dabei **nicht umgesetzt** werden. Hilfestellung kann die Verwendung von Steiger bieten.