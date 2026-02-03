# Scripts utiles

## generate-release-notes.ts

Script TypeScript pour générer automatiquement des release notes depuis les commits Git.

### Prérequis

- Node.js et TypeScript installés
- Commits suivant le format Conventional Commits
- Git repository avec historique

### Installation

```bash
# Dans votre projet
npm install -D ts-node typescript @types/node

# Rendre le script exécutable
chmod +x ~/cursor-agents/scripts/generate-release-notes.ts
```

### Usage

```bash
# Copier le script dans votre projet
cp ~/cursor-agents/scripts/generate-release-notes.ts ./scripts/

# Générer depuis le dernier tag
npx ts-node scripts/generate-release-notes.ts 2.1.0

# Générer depuis un tag spécifique
npx ts-node scripts/generate-release-notes.ts 2.1.0 v2.0.0

# Générer depuis le début
npx ts-node scripts/generate-release-notes.ts 2.1.0 ""
```

### Exemple de sortie

```markdown
# Version 2.1.0 - 27 janvier 2026

## 🎉 Nouveautés

- **auth**: add OAuth2 support ([a1b2c3d](../../commit/a1b2c3d))
- **api**: implement rate limiting ([e4f5g6h](../../commit/e4f5g6h))

## 🐛 Corrections

- **user**: fix profile picture upload ([i7j8k9l](../../commit/i7j8k9l))
- fix memory leak in websocket ([m0n1o2p](../../commit/m0n1o2p))

---

**Nombre total de commits** : 15

**Contributeurs** : @alice, @bob, @charlie
```

### Intégration CI/CD

#### GitHub Actions

```yaml
# .github/workflows/release.yml
name: Release

on:
  push:
    tags:
      - 'v*'

jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
        with:
          fetch-depth: 0  # Récupérer tout l'historique

      - name: Get version from tag
        id: version
        run: echo "VERSION=${GITHUB_REF#refs/tags/v}" >> $GITHUB_OUTPUT

      - name: Get previous tag
        id: prev_tag
        run: echo "PREV_TAG=$(git describe --tags --abbrev=0 HEAD^)" >> $GITHUB_OUTPUT

      - name: Generate Release Notes
        run: |
          npx ts-node scripts/generate-release-notes.ts \
            ${{ steps.version.outputs.VERSION }} \
            ${{ steps.prev_tag.outputs.PREV_TAG }} > RELEASE_NOTES.md

      - name: Create Release
        uses: actions/create-release@v1
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        with:
          tag_name: ${{ github.ref }}
          release_name: Version ${{ steps.version.outputs.VERSION }}
          body_path: RELEASE_NOTES.md
```

#### GitLab CI

```yaml
# .gitlab-ci.yml
release:
  stage: deploy
  only:
    - tags
  script:
    - VERSION=${CI_COMMIT_TAG#v}
    - PREV_TAG=$(git describe --tags --abbrev=0 HEAD^)
    - npx ts-node scripts/generate-release-notes.ts $VERSION $PREV_TAG > RELEASE_NOTES.md
    - cat RELEASE_NOTES.md
  artifacts:
    paths:
      - RELEASE_NOTES.md
```

### Personnalisation

Vous pouvez modifier le script pour :

- Ajouter d'autres types de commits
- Changer les emojis
- Filtrer certains commits
- Ajouter des liens vers les issues
- Générer en plusieurs langues
- Inclure des statistiques Git

### Exemple avec package.json

Ajoutez des scripts dans votre `package.json` :

```json
{
  "scripts": {
    "release:notes": "ts-node scripts/generate-release-notes.ts",
    "release:patch": "npm version patch && npm run release:notes -- $(node -p \"require('./package.json').version\")",
    "release:minor": "npm version minor && npm run release:notes -- $(node -p \"require('./package.json').version\")",
    "release:major": "npm version major && npm run release:notes -- $(node -p \"require('./package.json').version\")"
  }
}
```

Puis simplement :

```bash
yarn release:minor
# ou
npm run release:minor
```

