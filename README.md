# sn_php_keyce_2026

Application de gestion des ressources humaines avec impression des bulletins de paie.
Support de l'épreuve de Développement PHP (B2, Session Normale 2026-2027), Keyce Informatique.

L'interface et la base de données sont fournies. **Les étudiants développent le backend PHP.**

**[Lire l'énoncé](ENONCE.md)**

## Démarrage

1. Placer le dossier dans `htdocs` (XAMPP) ou `www` (WAMP). PHP 7.4 ou plus récent.
2. Importer `database/gestion_rh.sql` dans phpMyAdmin.
3. Ouvrir `http://localhost/sn_php_keyce_2026/`.
4. Pour utiliser le backend, mettre `MODE_DEMO` à `false` dans `assets/js/config.js`.

Compte de test : `admin@gestion-rh.test` / `Keyce@2026`

## Organisation

```
sn_php_keyce_2026/
├── index.html                 Connexion
├── tableau-de-bord.html       Indicateurs
├── employes.html              Gestion des employés
├── bulletins.html             Génération et liste des bulletins
├── bulletin.html              Bulletin imprimable (A4)
├── assets/                    CSS et JavaScript
├── database/
│   └── gestion_rh.sql         Structure et données de test
├── config/
│   └── db.php                 À compléter : connexion PDO
├── includes/
│   ├── fonctions.php          Fourni : réponses JSON
│   ├── auth.php               À compléter : protection des accès
│   └── paie.php               À compléter : calcul de la paie
└── api/
    ├── connexion.php          À compléter
    ├── session.php            À compléter
    ├── deconnexion.php        À compléter
    ├── employes.php           À compléter
    ├── bulletins.php          À compléter
    ├── departements.php       À compléter
    └── statistiques.php       À compléter
```

Les personnes et l'entreprise sont fictives. Les règles de paie suivent la Convention collective nationale
du commerce et le Code général des impôts du Cameroun ; elles sont détaillées dans l'énoncé.
Les bulletins produits n'ont pas de valeur légale.
