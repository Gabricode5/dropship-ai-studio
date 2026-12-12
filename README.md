# Dropship AI Studio

Plateforme modulaire de pilotage d'une activité e-commerce assistée par IA.

## Stack
- Next.js App Router + TypeScript
- CSS natif pour garder le starter léger
- Supabase (à connecter ensuite)
- OpenAI API (à connecter côté serveur ensuite)
- Shopify Admin API (à connecter ensuite)

## Démarrage
Prérequis : Node.js 20.9+ et npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Ouvrir http://localhost:3000.

## Modules prévus
- Dashboard : vue d'ensemble et indicateurs.
- Product Research : catalogue de produits et scoring configurable.
- AI Content : descriptions, angles marketing et scripts vidéo.
- Video Factory : briefs et prompts vidéo.
- Store Manager : préparation des fiches et synchronisation Shopify future.
- Orders : suivi des commandes (connexion fournisseur future).
- Analytics : marge et performances.

## Sécurité
- Ne jamais committer `.env.local`, tokens Shopify ou clés API.
- Les appels OpenAI et Shopify doivent rester côté serveur.
- Les actions de commande, paiement, remboursement et publication devront demander une confirmation explicite.
- Les indicateurs de démonstration sont fictifs et clairement étiquetés.

## Roadmap
1. Dashboard et navigation (starter inclus).
2. Authentification et base Supabase.
3. Recherche produit et scoring.
4. Génération de contenu via API.
5. Intégration Shopify en lecture seule, puis actions contrôlées.
6. Automatisations et analytics réels.
