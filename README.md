# RZ Business — site e-commerce

Site web de présentation et de vente de produits RZ Business. Le projet propose un catalogue de produits, des tarifs, des informations de livraison et un parcours de prise de commande via WhatsApp.

## Fonctionnalités présentes dans le code

- Présentation de la boutique et de son identité visuelle.
- Catalogue de produits avec images, descriptions, formats et prix.
- Affichage des zones et tarifs de livraison configurés.
- Liens de prise de contact et de commande via WhatsApp.
- Présentation des moyens de paiement mentionnés dans l'interface (Wave et Orange Money).

## Technologies

- React
- TypeScript
- Vite
- Tailwind CSS
- Composants d'interface Radix UI
- Lucide React

## Installation locale

Prérequis : Node.js et npm.

```bash
git clone https://github.com/faye84508-hub/pixel-precision-api.git
cd pixel-precision-api
npm install
npm run dev
```

Pour générer le build de production :

```bash
npm run build
```

## Configuration et limites

- Les informations commerciales (produits, prix, livraison et coordonnées WhatsApp) sont configurées dans le code, notamment dans `src/config/site.ts`.
- Le dépôt contient une interface e-commerce frontend. Le README et le code consulté ne permettent pas de confirmer l'existence d'un backend de commande ou d'un paiement en ligne opérationnel.
- Vérifier les coordonnées commerciales, les tarifs et les informations affichées avant une mise en production.

## Auteur

Thérèse Dibor Faye
