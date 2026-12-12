# Architecture

## Principe
Monolithe modulaire Next.js : une seule application à déployer, avec des domaines métier séparés.

## Domaines
- products : sourcing, catalogue, scoring, fournisseurs.
- content : descriptions, angles, scripts et prompts.
- store : catalogue publié et intégration Shopify.
- orders : synchronisation et suivi des commandes.
- marketing : calendrier éditorial et campagnes.
- analytics : ventes, coûts, marge contributive.

## Flux IA
Interface -> route API Next.js -> validation serveur -> fournisseur IA -> stockage des résultats.
Les clés ne sont jamais exposées au navigateur.

## Intégrations progressives
1. Supabase Auth + Postgres.
2. OpenAI Responses API via route serveur.
3. Shopify Admin API avec permissions minimales.
4. Fournisseur et suivi logistique.
5. Automatisations planifiées.

## Garde-fous
- Données de démonstration explicitement identifiées.
- Validation humaine avant publication, commande, remboursement ou dépense.
- Journalisation des actions importantes.
- Aucun secret dans le dépôt Git.
