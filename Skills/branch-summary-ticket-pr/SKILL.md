---
name: branch-summary-ticket-pr
description: Summarizes the scope and changes of the current git branch, then produces a PM-friendly ticket (clear scope, acceptance criteria) and dev-friendly PR validation notes. Use when the user wants to document branch changes, create a ticket for product, or prepare PR description for reviewers.
---

# Résumé de branche → Ticket PM + validation PR

## Quand l’utiliser

- Tu viens de finir une branche et tu veux un **ticket clair pour le PM**.
- Tu veux une **section “validation”** pour les devs qui reviewent ta PR.
- Tu demandes explicitement un résumé de branche, un ticket, ou des infos pour la PR.

## Workflow

### 1. Analyser la branche

- Lire le nom de la branche courante et la branche de base (souvent `main` ou `master`).
- Lister les commits de la branche par rapport à la base : `git log base..HEAD --oneline` (ou équivalent).
- Obtenir le diff : `git diff base..HEAD --stat` et, si utile, des extraits de `git diff base..HEAD` pour les fichiers clés.
- Résumer en 2–3 phrases : **quoi** (feature/fix/refactor) et **où** (modules, écrans, APIs).

### 2. Rédiger le ticket PM

Utiliser le template ci‑dessous. Rester factuel, éviter le jargon technique inutile. Privilégier :

- Contexte et objectif en 1–2 phrases.
- Périmètre (écrans, parcours, types d’utilisateurs).
- Liste de modifications (comportement, libellés, règles métier).
- Critères d’acceptation sous forme de checklist.

### 3. Rédiger la partie validation pour les devs

Utiliser le template “Validation PR (dev)”. Inclure :

- Résumé technique en 2–3 lignes.
- Fichiers/zones impactés (chemins ou dossiers).
- Ce qu’il faut tester (cas nominaux, edge cases, régression).
- Points d’attention (perf, i18n, accessibilité, types, etc.) si pertinent.

---

## Template : Ticket PM

```markdown
# [Titre court et explicite]

## Contexte

[1–2 phrases : pourquoi ce travail, quel problème ou besoin.]

## Périmètre

- **Où** : [écrans, pages, onglets, APIs concernés]
- **Qui** : [utilisateur type si pertinent]

## Modifications

| Élément         | Avant / comportement actuel | Après / attendu |
| --------------- | --------------------------- | --------------- |
| [ce qui change] | …                           | …               |

(ou liste à puces si plus lisible)

## Critères d’acceptation

- [ ] [Critère 1]
- [ ] [Critère 2]
- [ ] …

## Fichiers / zones impactés (optionnel)

[Liste courte des dossiers ou briques métier, pour le PM qui veut situer.]
```

---

## Template : Validation PR (dev)

```markdown
## Résumé technique

[2–3 phrases : type de changement (feature/fix/refactor), approche prise, dépendances éventuelles.]

## Fichiers impactés

- [chemin ou groupe de fichiers]
- …

## À vérifier en review / tests

- [ ] [Scénario ou règle métier à valider]
- [ ] [Régression possible]
- [ ] [i18n / a11y / perfs si pertinent]

## Points d’attention

- [Optionnel : breaking change, migration, config, env.]
```

---

## Règles de rédaction

- **Ticket PM** : phrases courtes, pas de détails d’implémentation (noms de composants, hooks, etc.) sauf si nécessaire pour la compréhension. Privilégier le “quoi” et le “pour qui”.
- **Validation dev** : noms de fichiers, composants, hooks, types OK. Indiquer clairement quoi tester et où faire attention.
- **Branche** : si le nom de branche est explicite (ex. `fix/analysis-title-h4`), s’en servir pour le titre du ticket.
- **Commits** : s’en servir pour déduire le scope et les critères, pas pour recopier l’historique entier.

---

## Exemple de sortie

**Demande** : “Résume ma branche et fais le ticket + la validation PR.”

**Sortie attendue** : un seul message (ou un fichier) contenant :

1. **Résumé de branche** (2–3 phrases).
2. **Ticket PM** (titre + sections Contexte, Périmètre, Modifications, Critères d’acceptation).
3. **Validation PR (dev)** (Résumé technique, Fichiers impactés, À vérifier, Points d’attention).

L’agent peut proposer de sauvegarder le tout dans un fichier (ex. `docs/ticket-<branch>.md` ou dans la description de la PR).
