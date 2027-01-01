---
name: refresh
description: >-
  Aktualisiert für die language-learn-app die README anhand des aktuellen
  Projektstands und prüft zudem Testmodus, Tutorial, Backup und dist.
---

# Skill: Refresh (language-learn-app)

Nutze diesen Skill in der `language-learn-app`, um die `README` auf den neuesten Stand zu bringen sowie Testmodus, Tutorial, Backup und `dist` zu prüfen.

## Ablauf

1. **README aktualisieren**
   - Suche im Workspace nach vorhandenen `README*`-Dateien (z. B. `README.md`).
   - Prüfe den aktuellen Projektstand (`git status`, `git log -n 10 --oneline`, `package.json`, Ordnerstruktur).
   - Aktualisiere veraltete Beschreibungen, Befehle und Strukturen in der `README` (Stil und unveränderte Abschnitte beibehalten).
   - Verwalte neue Bugs, Audit-Befunde und offene Aufgaben als GitHub-Issues. Ergänze in der README nur dauerhafte Produkt-, Architektur-, Entwicklungs- und Release-Informationen sowie einen aktuellen Issue-Link, wenn vorhanden.
   - Erstelle keine neue TODO-Datei und führe keine parallele lokale Aufgabenliste.

2. **Testmodus aktualisieren**
   - Prüfe die Implementierung und Daten/Konfiguration des Testmodus auf Vollständigkeit und Aktualität gegenüber neuen Features oder geänderten Abläufen und aktualisiere ihn bei Bedarf.

3. **Tutorial aktualisieren**
   - Prüfe das Tutorial (Texte, Schritte, Screenshots/Hinweise oder interaktive Flows) und passe es an den aktuellen Stand der App an.

4. **Backup aktualisieren**
   - Stoße die Aktualisierung/Erstellung des Backups an (z. B. über das vorhandene Backup-Skript oder den vorgesehenen Backup-Mechanismus im Projekt).

5. **dist aktualisieren**
   - Führe den Build-Prozess aus (z. B. `npm run build` oder das in `package.json` definierte Build-Skript), damit das `dist`-Verzeichnis auf dem neuesten Stand ist.

6. **Abschluss**
   - Fasse am Ende kurz und konkret zusammen, welche Änderungen an `README`, Testmodus, Tutorial, Backup und `dist` vorgenommen wurden bzw. ob ein Schritt übersprungen oder fehlgeschlagen ist.
