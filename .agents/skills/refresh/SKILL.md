---
name: refresh
description: >-
  Aktualisiert für die language-learn-app vorhandene TODO- und README-Dateien
  anhand des aktuellen Projektstands und stößt zudem die Aktualisierung von
  Testmodus, Tutorial, Backup und dist an.
---

# Skill: Refresh (language-learn-app)

Nutze diesen Skill in der `language-learn-app`, um `README`- und `TODO`-Dateien auf den neuesten Stand zu bringen sowie Testmodus, Tutorial, Backup und `dist` zu aktualisieren.

## Ablauf

1. **TODO & README aktualisieren**
   - Suche im Workspace nach vorhandenen `README*`- und `TODO*`-Dateien (z. B. `README.md`, `TODO.md`).
   - Prüfe den aktuellen Projektstand (`git status`, `git log -n 10 --oneline`, `package.json`, Ordnerstruktur).
   - Aktualisiere veraltete Beschreibungen, Befehle und Strukturen in der `README` (Stil und unveränderte Abschnitte beibehalten).
   - Hake erledigte Aufgaben in der `TODO` ab (`[x]`), entferne hinfällige Punkte und ergänze bei Bedarf neu erkannte offene Aufgaben aus dem aktuellen Projektstand.

2. **Testmodus aktualisieren**
   - Prüfe die Implementierung und Daten/Konfiguration des Testmodus auf Vollständigkeit und Aktualität gegenüber neuen Features oder geänderten Abläufen und aktualisiere ihn bei Bedarf.

3. **Tutorial aktualisieren**
   - Prüfe das Tutorial (Texte, Schritte, Screenshots/Hinweise oder interaktive Flows) und passe es an den aktuellen Stand der App an.

4. **Backup aktualisieren**
   - Stoße die Aktualisierung/Erstellung des Backups an (z. B. über das vorhandene Backup-Skript oder den vorgesehenen Backup-Mechanismus im Projekt).

5. **dist aktualisieren**
   - Führe den Build-Prozess aus (z. B. `npm run build` oder das in `package.json` definierte Build-Skript), damit das `dist`-Verzeichnis auf dem neuesten Stand ist.

6. **Abschluss**
   - Fasse am Ende kurz und konkret zusammen, welche Änderungen an `README`, `TODO`, Testmodus, Tutorial, Backup und `dist` vorgenommen wurden bzw. ob ein Schritt übersprungen oder fehlgeschlagen ist.
