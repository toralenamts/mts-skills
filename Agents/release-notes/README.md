# Cursor Agent - Release Notes Generator

Agent Cursor pour générer automatiquement des release notes et newsletters professionnelles pour vos utilisateurs finaux.

## 🎯 Qu'est-ce que cet agent ?

Cet agent transforme vos informations techniques (commits Git, changelogs) en contenu accessible et engageant pour vos utilisateurs finaux. Il génère :

- 📧 **Newsletters email** (HTML)
- 📝 **Blog posts**
- 🐙 **GitHub Releases**
- 📱 **Posts réseaux sociaux**

**Règle fondamentale** : L'agent écrit toujours pour les **utilisateurs finaux**, jamais pour les développeurs, et **ne JAMAIS invente de chiffres**.

## 📦 Contenu

- **release-notes.md** - Guide complet pour l'agent (instructions, templates, bonnes pratiques)
- **scripts/generate-release-notes.ts** - Script de génération automatique depuis Git
- **scripts/README.md** - Documentation du script

## 🚀 Installation

### Étape 1 : Extraire l'archive

```bash
cd ~
tar -xzf cursor-agent-release-notes.tar.gz
```

### Étape 2 : Vérifier

```bash
ls ~/cursor-agent-release-notes/
# Devrait afficher :
# README.md
# release-notes.md
# scripts/
```

## 💡 Utilisation

### Option A : Utilisation directe avec Cursor AI

**Dans le chat Cursor :**

```text
@~/cursor-agent-release-notes/release-notes.md

Voici les changements de la version 3.25.0 :
- Gestion unifiée des périodes
- Guide utilisateur plus accessible  
- Corrections de bugs dans les diagrammes

Génère une newsletter email HTML pour nos utilisateurs.
```

L'agent transformera automatiquement ces informations en newsletter utilisateur.

### Option B : Depuis un repo Git

#### 1. Générer les notes brutes depuis Git

```bash
cd /chemin/vers/votre-projet
node ~/cursor-agent-release-notes/scripts/generate-release-notes.js 3.25.0 v3.24.0 --save
```

Cela crée `RELEASE_NOTES_3.25.0.md` avec les commits techniques.

#### 2. Transformer en newsletter avec Cursor

Dans Cursor, ouvrez le fichier généré et dites :

```text
@RELEASE_NOTES_3.25.0.md
@~/cursor-agent-release-notes/release-notes.md

Transforme ces notes techniques en une newsletter email HTML 
pour nos utilisateurs finaux.
```

### Option C : Depuis un changelog existant

```text
@CHANGELOG.md
@~/cursor-agent-release-notes/release-notes.md

Transforme ce changelog en newsletter email HTML pour la version 3.25.0.
```

## 📋 Exemple de workflow complet

### 1. Générer les notes brutes (optionnel)

```bash
# Depuis le dernier tag
node scripts/generate-release-notes.js 3.25.0 --save

# Depuis un tag spécifique
node scripts/generate-release-notes.js 3.25.0 v3.24.3 --save
```

Cela crée `RELEASE_NOTES_3.25.0.md`

### 2. Transformer avec Cursor AI

```text
@RELEASE_NOTES_3.25.0.md 
@~/cursor-agent-release-notes/release-notes.md

Transforme ces notes techniques en newsletter email HTML 
accessible pour nos utilisateurs finaux.
```

### 3. Publier

- GitHub Release
- Blog d'entreprise
- Newsletter email
- Réseaux sociaux

## 🎨 Formats de commits recommandés

Pour de meilleures release notes, utilisez le format **Conventional Commits** :

```bash
feat(scope): description
fix(scope): description
perf(scope): description
docs(scope): description
```

**Exemples :**

```bash
feat(auth): add OAuth2 support
fix(api): handle null values in response
perf(db): optimize database queries
docs(readme): update installation instructions
```

Le script détecte automatiquement ces formats et organise les commits par catégorie.

## 📊 Exemple de sortie

L'agent génère des newsletters comme celle-ci :

```markdown
# 🚀 Version 3.25.0

## 🎯 Nouveautés
- Vous pouvez maintenant exporter vos données en CSV

## 🐛 Corrections
- Correction du bug empêchant la sauvegarde des filtres

## ⚡ Améliorations
- Amélioration de la vitesse de chargement des tableaux de bord
```

## 🔧 Personnalisation

### Modifier le guide

Le fichier `release-notes.md` peut être adapté :

- Ajouter vos propres templates
- Ajuster le ton selon votre audience
- Inclure des exemples spécifiques à votre projet

### Modifier le script

Le script TypeScript/JavaScript est entièrement personnalisable :

- Ajouter/supprimer des catégories de commits
- Changer les emojis
- Modifier le format de sortie
- Ajouter des liens vers issues
- Générer en plusieurs langues

## 📚 Documentation complète

Consultez `release-notes.md` pour :

- ✅ Structure recommandée des release notes
- ✅ Principes d'écriture (orientée utilisateur vs technique)
- ✅ Transformation des commits techniques → langage utilisateur
- ✅ Templates complets pour blog posts et emails
- ✅ **Règles strictes : Ne JAMAIS inventer de chiffres**
- ✅ Semantic Versioning (MAJOR.MINOR.PATCH)
- ✅ Formats de sortie (email, blog, GitHub, réseaux sociaux)
- ✅ Multi-langues
- ✅ Checklist avant release
- ✅ Exemples réels

Consultez `scripts/README.md` pour :

- ✅ Installation du script
- ✅ Utilisation détaillée
- ✅ Intégration CI/CD (GitHub Actions, GitLab)
- ✅ Personnalisation
- ✅ Exemples avec package.json

## 🧪 Tester rapidement

### Test 1 : Lire le guide

```bash
cat ~/cursor-agent-release-notes/release-notes.md
```

### Test 2 : Générer des notes (dans un projet Git)

```bash
cd ~/mon-projet-git
mkdir -p scripts
cp ~/cursor-agent-release-notes/scripts/generate-release-notes.ts scripts/

# Générer
npx ts-node scripts/generate-release-notes.ts 1.0.0
```

### Test 3 : Utiliser avec Cursor

Dans Cursor, ouvrir un projet et dans le chat :

```text
@~/cursor-agent-release-notes/release-notes.md

Voici les changements :
- Ajout de l'export CSV
- Correction de bugs

Génère une newsletter email HTML.
```

## 💡 Cas d'usage

### Pour les développeurs

- Générer automatiquement des release notes depuis Git
- Gagner du temps sur la rédaction
- Standardiser le format des releases

### Pour les Product Managers

- Transformer des notes techniques en contenu user-friendly
- Guide pour blog posts et communications utilisateurs
- Checklist avant publication

### Pour les équipes

- Conventions partagées
- Process reproductible
- Documentation cohérente

## ⚠️ Règles importantes

L'agent suit ces règles strictes :

1. **Ne JAMAIS inventer de chiffres** (pourcentages, compteurs)
2. **Écrire pour les utilisateurs finaux**, pas pour les développeurs
3. **Transformer le jargon technique** en langage accessible
4. **Adapter le ton** selon le format (email, blog, GitHub)

## 🤝 Partager avec l'équipe

Vous pouvez partager ce dossier avec vos collègues :

```bash
# Créer une archive
cd ~
tar -czf cursor-agent-release-notes.tar.gz cursor-agent-release-notes/

# Partager le fichier .tar.gz
# Vos collègues l'extraient dans leur HOME
```

Ou créer un repo Git :

```bash
cd ~/cursor-agent-release-notes
git init
git add .
git commit -m "feat: initial release notes agent"
# Pousser sur GitHub/GitLab
```

## 🔄 Mise à jour

Si vous recevez une version mise à jour :

```bash
# Sauvegarder vos personnalisations si nécessaire
cp ~/cursor-agent-release-notes/release-notes.md ~/release-notes-backup.md

# Extraire la nouvelle version
cd ~
tar -xzf cursor-agent-release-notes-v2.tar.gz
```

## ❓ Questions fréquentes

**Q: Le script fonctionne avec quels formats de commits ?**  
R: Conventional Commits (feat, fix, etc.) ET commits normaux (classés comme "autres").

**Q: Faut-il Node.js/TypeScript installé ?**  
R: Pour le script oui. Pour utiliser l'agent avec Cursor non (fichier markdown uniquement).

**Q: Ça marche avec quel outil de versioning ?**  
R: Git uniquement pour le script. L'agent Cursor fonctionne avec n'importe quelle source d'information.

**Q: Peut-on personnaliser les emojis/format ?**  
R: Oui, le script et le guide sont entièrement modifiables.

**Q: L'agent peut-il inventer des chiffres de performance ?**  
R: **NON**. L'agent ne doit JAMAIS inventer de chiffres. Il utilise uniquement des données réelles ou supprime les sections avec chiffres.

## 📞 Support

- Lire `release-notes.md` pour les concepts et instructions complètes
- Lire `scripts/README.md` pour l'utilisation du script
- Tester le script sur un petit projet pour comprendre

## 🎉 C'est parti

Vous avez maintenant tout pour créer des release notes professionnelles automatiquement ! 🚀

---

**Version :** 1.0  
**Date :** 27 janvier 2026  
**Compatibilité :** Cursor AI, tous IDE avec Markdown
