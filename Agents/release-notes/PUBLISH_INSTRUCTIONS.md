# Publication sur GitHub/GitLab

## 📤 GitHub (recommandé)

### Étape 1 : Créer le repository sur GitHub

1. Aller sur https://github.com/new
2. **Repository name** : `cursor-agent-release-notes`
3. **Description** : `Cursor AI agent for professional release notes generation`
4. **Visibilité** : 
   - ✅ **Public** si vous voulez le partager avec la communauté
   - ✅ **Private** pour votre équipe uniquement
5. ⚠️ **NE PAS** cocher "Initialize with README"
6. Cliquer sur "Create repository"

### Étape 2 : Pousser le code

Sur votre machine (dans le dossier cursor-agent-release-notes) :

```bash
cd ~/cursor-agent-release-notes

# Ajouter le remote GitHub
git remote add origin git@github.com:VOTRE-USERNAME/cursor-agent-release-notes.git

# Pousser le code
git push -u origin main
```

### Étape 3 : Vérifier

Aller sur `https://github.com/VOTRE-USERNAME/cursor-agent-release-notes`

Vous devriez voir :
- README.md affiché automatiquement
- release-notes.md
- scripts/

---

## 📤 GitLab (alternative)

### Étape 1 : Créer le repository sur GitLab

1. Aller sur https://gitlab.com/projects/new
2. **Project name** : `cursor-agent-release-notes`
3. **Visibility** : Private ou Public
4. ⚠️ **NE PAS** cocher "Initialize with README"
5. Cliquer sur "Create project"

### Étape 2 : Pousser le code

```bash
cd ~/cursor-agent-release-notes

# Ajouter le remote GitLab
git remote add origin git@gitlab.com:VOTRE-USERNAME/cursor-agent-release-notes.git

# Pousser le code
git push -u origin main
```

---

## 🔑 Configuration SSH (si nécessaire)

Si vous n'avez pas encore configuré SSH :

### Pour GitHub :

```bash
# Générer une clé SSH (si vous n'en avez pas)
ssh-keygen -t ed25519 -C "votre-email@example.com"

# Copier la clé publique
cat ~/.ssh/id_ed25519.pub | pbcopy

# Aller sur GitHub :
# https://github.com/settings/keys
# Cliquer "New SSH key"
# Coller la clé
```

### Pour GitLab :

```bash
# Même processus, puis aller sur :
# https://gitlab.com/-/profile/keys
```

### Tester la connexion :

```bash
# GitHub
ssh -T git@github.com

# GitLab
ssh -T git@gitlab.com
```

---

## 🌐 Alternative : HTTPS (plus simple mais moins sécurisé)

Si SSH est compliqué, utilisez HTTPS :

```bash
cd ~/cursor-agent-release-notes

# GitHub
git remote add origin https://github.com/VOTRE-USERNAME/cursor-agent-release-notes.git

# GitLab
git remote add origin https://gitlab.com/VOTRE-USERNAME/cursor-agent-release-notes.git

# Pousser (va demander username/password ou token)
git push -u origin main
```

---

## ✅ Après publication

### Votre collègue peut cloner :

```bash
# GitHub
git clone git@github.com:VOTRE-USERNAME/cursor-agent-release-notes.git ~/cursor-agent-release-notes

# Ou en HTTPS
git clone https://github.com/VOTRE-USERNAME/cursor-agent-release-notes.git ~/cursor-agent-release-notes
```

### Utilisation dans n'importe quel projet :

**Dans `.cursorrules` du projet :**

```markdown
# Release Notes

Suivre les conventions : ~/cursor-agent-release-notes/release-notes.md
```

**Dans Cursor chat :**

```
@~/cursor-agent-release-notes/release-notes.md
Génère les release notes pour cette version
```

---

## 🔄 Mettre à jour

### Vous : publier des modifications

```bash
cd ~/cursor-agent-release-notes
# Faire vos modifications...
git add .
git commit -m "feat: add new templates"
git push
```

### Votre collègue : récupérer les mises à jour

```bash
cd ~/cursor-agent-release-notes
git pull
```

---

## 🎯 Partager le lien

Une fois publié, partagez simplement le lien avec votre équipe :

```
🎉 Agent Cursor pour release notes disponible !

GitHub: https://github.com/VOTRE-USERNAME/cursor-agent-release-notes

📥 Installation :
git clone https://github.com/VOTRE-USERNAME/cursor-agent-release-notes.git ~/cursor-agent-release-notes

📖 Documentation complète dans le README
```

---

## ❓ Questions fréquentes

**Q: Public ou Private ?**
R: 
- **Public** : N'importe qui peut voir et cloner (open source)
- **Private** : Seulement vous et les collaborateurs invités

**Q: SSH ou HTTPS ?**
R:
- **SSH** : Plus sécurisé, pas besoin de mot de passe à chaque push
- **HTTPS** : Plus simple au début, mais demande authentification

**Q: Comment ajouter un collaborateur ?**
R: Sur GitHub → Settings → Collaborators → Add people

**Q: Peut-on avoir plusieurs repos d'agents ?**
R: Oui ! Créez `cursor-agent-typescript`, `cursor-agent-react`, etc.
