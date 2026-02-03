# Exemples d’usage

## Déclencheurs typiques

- "Résume ma branche et fais-moi un ticket PM + validation PR"
- "Génère le ticket et la section pour les devs qui vont review ma PR"
- "Scope et modifs de la branche actuelle, format ticket + détail dev"

## Exemple de résumé de branche (sortie agent)

**Branche** : `update-analysis-details-card`  
**Résumé** : Mise à jour de la carte "Détail de l’analyse" sur la page Diagnostic et l’onglet Diagnostic événement : titre en 14px avec icône FlagFill, tri par icônes (SortDesc / SortAlphabetAsc), libellés et tooltips i18n mis à jour, compteurs singulier/pluriel pour Indicateurs de performance et Observables, mise en page (toggles regroupés, alignement des titres). Le compteur "Indicateurs de performance" est basé sur les QOI (`qoiOrder`) pour afficher "(N)" correctement.

## Exemple de critères d’acceptation (extrait ticket PM)

- [ ] Titre de la carte en 14 px avec FlagFill darkNitrogen600.
- [ ] Tri : options "Décroissant" et "A-Z" affichées en icônes, accessibilité conservée.
- [ ] Libellés "Afficher désactivées" et "Sélection synchronisée" (FR/EN) à jour.
- [ ] Indicateurs de performance : singulier si 1, "Indicateurs de performance (N)" si N ≥ 2.

## Exemple de section validation dev

**Résumé technique** : Refactor des options de la carte Diagnostic (Symptoms) : déplacement des toggles et du sélecteur de tri dans un `observablesHeader`, calcul du titre QOI à partir de `performanceIndicatorQuantities` (qoiOrder) au lieu de `processIndicators`.

**Fichiers impactés** : `front/src/components/Project/Diagnosis/Symptoms/index.tsx`, `Events/.../DiagnosisTab/Symptoms/index.tsx`, `AnalysisDateTitle.tsx`, `i18n/fr.tsx`, `i18n/en.tsx`, `IconV2/react/`.

**À vérifier** : Page Diagnostic + onglet Diagnostic d’un événement avec 0, 1 et 2+ indicateurs de performance ; compteur observables cohérent avec les filtres (événement).
