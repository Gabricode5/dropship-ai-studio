# Dropship AI Studio V3

Interface modulaire de pilotage e-commerce avec orchestration centrale ChatGPT et fournisseurs IA spécialisés.

## Démarrage
Prérequis : Node.js 20.9+.

```bash
npm install
cp .env.example .env.local
npm run dev
```
Puis ouvrir http://localhost:3000.

## Modules
Dashboard, recherche produits, générateur de contenu, Video Factory, boutique, commandes, marketing, analytics et connexions IA.

## Architecture multi-IA
- **ChatGPT (GPT) est le chef d’orchestre** : il doit recevoir les demandes, coordonner les étapes et décider quelle IA spécialisée appeler. Son rôle central est fixe.
- **Perplexity sert uniquement à la recherche web en direct** et renvoie ses résultats/sources à ChatGPT. Il ne dirige jamais les autres IA.
- Claude, Gemini, Mistral, Kling et Runway sont des spécialistes sélectionnables selon les tâches.

La V3 est encore une interface de démonstration : aucun appel API externe n'est effectué et les connexions ne sont pas encore actives. La prochaine étape technique est de construire le backend sécurisé d’orchestration et les connecteurs API réels.

Ne jamais exposer une clé API dans le navigateur ou la committer dans GitHub.
