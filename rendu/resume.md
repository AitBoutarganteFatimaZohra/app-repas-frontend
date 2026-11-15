# Rendu : aitboutargante/app-repas-frontend

Exporté de Gitea le 2026-11-15T22:52:11+00:00.

## Teams

- **Owners** (owner) : deva
- **developers** (code: write, issues: write, pulls: write) : deva, devb

## Branch protection

- **main** : enable_push False, required_approvals 1, block_on_rejected_reviews True, dismiss_stale_approvals True, enable_status_check False 

## Milestones

- **Sprint 1** (open) : 7 fermées, 0 ouvertes

## Issues

| # | Title | Labels | Milestone | Assignees | State | Task list |
|---|---|---|---|---|---|---|
| 2 | Client | epic | Sprint 1 |  | closed | - |
| 3 | US : Inscription des clients non enregistrés | user-story | Sprint 1 |  | closed | 4/4 |
| 4 | US : Connexion des clients inscrits | user-story | Sprint 1 |  | closed | 2/2 |
| 5 | Création de la page d'inscription | task | Sprint 1 | deva | closed | - |
| 6 | Création de la page de connexion | task | Sprint 1 | devb | closed | - |

## Pull requests

### #1 Ajoute le template d'issue User story

- deva : `chore/issue-template` → `main`, merged par devb ; reviewers demandés : devb
- Description : 
- Commit `45db0e0` AitBoutarganteFatimaZohra : Ajoute le template d'issue User story
- Review devb : **APPROVED** 

### #7 Ajoute la page d'inscription (#5)

- deva : `feature/5-inscription-client` → `main`, merged par deva ; reviewers demandés : devb
- Description : Closes #5
- Commit `cbbaad3` AitBoutarganteFatimaZohra : Impose 8 caractères minimum pour le mot de passe (#5)
- Commit `e9e4a96` AitBoutarganteFatimaZohra : Ajoute la page d'inscription (#5)
- Review deva : **PENDING** (stale) 
- Review devb : **REQUEST_CHANGES** (stale) 
  - `src/components/SignUpForm.jsx` : Le critère "le mot de passe a au moins 8 caractères" n'est pas respecté : ajouter minLength={8}.
- Review devb : **APPROVED** 

### #8 Ajoute la page de connexion (#6)

- devb : `feature/6-connexion-client` → `main`, merged par deva ; reviewers demandés : deva
- Description : Closes #6
- Commit `466c419` Fatima Zohra Ait Boutargante (Dév B) : Résout le conflit avec main dans App.jsx
- Commit `76c7dff` Fatima Zohra Ait Boutargante (Dév B) : Ajoute la page de connexion (#6)
- Review deva : **APPROVED** 
