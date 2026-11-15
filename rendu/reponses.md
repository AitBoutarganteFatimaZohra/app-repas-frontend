# TP3 Gitea : réponses

Nom : AIT BOUTARGANTE Fatima Zohra (monôme, rôles Dév A et Dév B)

## Question 1
L'équipe Owners est l'équipe des propriétaires de l'organisation : ses membres ont un accès complet à tous les dépôts et un accès administrateur de l'organisation (équipes, membres, paramètres, suppression). L'équipe developers, créée avec la permission "Accès général", n'a que les droits cochés : écriture sur le code, les tickets, les pull requests, les publications et les projets, lecture sur le reste. Ses membres peuvent développer (créer des branches, pousser, ouvrir des pull requests) mais ne peuvent pas administrer l'organisation ni modifier les paramètres des dépôts. C'est le principe du moindre privilège.

## Question 2
Gitea refuse le push avec le message : "remote: error: Not allowed to push to protected branch main", suivi de "! [remote rejected] main -> main (pre-receive hook declined)". Le hook pre-receive du serveur rejette le push car la branche main est protégée : le push direct est désactivé et seule une pull request approuvée peut modifier main.
On rejette les approbations obsolètes pour que l'approbation porte sur le code réellement fusionné. Sans cette option, un développeur pourrait pousser un nouveau commit après l'approbation, et ce code non relu serait fusionné quand même.

## Question 3
git fetch --prune met à jour les références distantes et supprime en local les références de suivi (origin/...) des branches qui n'existent plus sur le serveur, ici origin/feature/5-inscription-client supprimée à la fusion. Il ne supprime pas la branche locale, d'où le git branch -d.
Si Dév B avait approuvé avant la correction de Dév A, le nouveau commit aurait révoqué automatiquement cette approbation (règle de révocation des approbations périmées) : la PR serait repassée à 0 approbation sur 1 et une nouvelle relecture aurait été nécessaire. Sans cette règle, du code non relu aurait pu être fusionné sous couvert d'une ancienne approbation.

## Question 4
Le merge de l'étape 8 (PR #7) a créé un commit de fusion (8ad9e40) : le graphe montre la bifurcation et conserve les deux commits de la branche (e9e4a96 "Ajoute la page d'inscription" et cbbaad3 "Impose 8 caractères minimum"). Le squash de l'étape 9 (PR #8) a regroupé tous les commits de la branche, y compris la résolution de conflit, en un seul commit (0bc5fa4) : main reste linéaire, sans bifurcation ni commit de fusion, mais le détail des commits intermédiaires est perdu et Git ne voit pas la branche comme fusionnée (d'où git branch -D).
On préfère le merge classique pour conserver l'historique détaillé et la traçabilité d'un travail important ou partagé. On préfère le squash pour une petite fonctionnalité ou une branche avec beaucoup de commits de correction, afin d'obtenir un main propre avec un commit par fonctionnalité.

## Question 5
Depuis la user story #3 "Inscription des clients non enregistrés", on retrouve la task #5 "Création de la page d'inscription" grâce à la task list et à la dépendance. La task est fermée automatiquement par la pull request #7, dont la description contient "Closes #5" : la PR liée apparaît dans la chronologie du ticket. Dans la PR #7, on voit la review de Dév B (demande de modifications sur le critère des 8 caractères, puis approbation après la correction) et ses deux commits, e9e4a96 (page d'inscription) et cbbaad3 (8 caractères minimum), puis le commit de fusion 8ad9e40 sur main.
Chemin : user story #3 -> task #5 -> pull request #7 (Closes #5) -> review de devb -> commits e9e4a96 et cbbaad3 -> merge 8ad9e40.