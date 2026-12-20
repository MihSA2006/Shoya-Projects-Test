# Description des modules

Ce document décrit les modules que `generate-endpoints.js` peut générer. Chaque titre et chaque description est présenté dans son propre bloc de code pour pouvoir copier le champ voulu en un clic dans les lecteurs Markdown qui proposent un bouton de copie.

Les modules générés exposent une API CRUD NestJS. Le service utilise actuellement des données en mémoire : elles ne sont pas conservées après le redémarrage de l’application.

## Orders — Commandes

### Tâche

**Titre**

```text
Gérer les commandes
```

**Description**

```text
Créer et administrer les commandes, avec leur nom, leur description, leur montant et leur statut.
```

### Sous-tâches

**Titre**

```text
Définir les données de commande
```

**Description**

```text
Décrire les champs de création, de mise à jour et de réponse d’une commande.
```

**Titre**

```text
Consulter et créer des commandes
```

**Description**

```text
Lister les commandes avec un filtre de statut et récupérer une commande par son identifiant ou en créer une nouvelle.
```

**Titre**

```text
Modifier et supprimer des commandes
```

**Description**

```text
Remplacer ou mettre à jour partiellement une commande, puis permettre sa suppression.
```

**Titre**

```text
Documenter l’API des commandes
```

**Description**

```text
Décrire les routes, les paramètres, les réponses et les erreurs HTTP dans Swagger.
```

## Invoices — Factures

### Tâche

**Titre**

```text
Gérer les factures
```

**Description**

```text
Créer et administrer les factures avec leur nom, leur description, leur montant et leur statut.
```

### Sous-tâches

**Titre**

```text
Définir les données de facture
```

**Description**

```text
Décrire les champs de création, de mise à jour et de réponse d’une facture.
```

**Titre**

```text
Consulter et créer des factures
```

**Description**

```text
Lister les factures avec un filtre de statut et récupérer une facture par son identifiant ou en créer une nouvelle.
```

**Titre**

```text
Modifier et supprimer des factures
```

**Description**

```text
Remplacer ou mettre à jour partiellement une facture, puis permettre sa suppression.
```

**Titre**

```text
Documenter l’API des factures
```

**Description**

```text
Décrire les routes, les paramètres, les réponses et les erreurs HTTP dans Swagger.
```

## Customers — Clients

### Tâche

**Titre**

```text
Gérer les clients
```

**Description**

```text
Créer et administrer les clients à l’aide des champs génériques du module : nom, description, montant et statut.
```

### Sous-tâches

**Titre**

```text
Définir les données client
```

**Description**

```text
Décrire les champs de création, de mise à jour et de réponse d’un client.
```

**Titre**

```text
Consulter et créer des clients
```

**Description**

```text
Lister les clients avec un filtre de statut et récupérer un client par son identifiant ou en créer un nouveau.
```

**Titre**

```text
Modifier et supprimer des clients
```

**Description**

```text
Remplacer ou mettre à jour partiellement un client, puis permettre sa suppression.
```

**Titre**

```text
Documenter l’API des clients
```

**Description**

```text
Décrire les routes, les paramètres, les réponses et les erreurs HTTP dans Swagger.
```

## Products — Produits

### Tâche

**Titre**

```text
Gérer les produits
```

**Description**

```text
Créer et administrer les produits à l’aide des champs génériques du module : nom, description, montant et statut.
```

### Sous-tâches

**Titre**

```text
Définir les données produit
```

**Description**

```text
Décrire les champs de création, de mise à jour et de réponse d’un produit.
```

**Titre**

```text
Consulter et créer des produits
```

**Description**

```text
Lister les produits avec un filtre de statut et récupérer un produit par son identifiant ou en créer un nouveau.
```

**Titre**

```text
Modifier et supprimer des produits
```

**Description**

```text
Remplacer ou mettre à jour partiellement un produit, puis permettre sa suppression.
```

**Titre**

```text
Documenter l’API des produits
```

**Description**

```text
Décrire les routes, les paramètres, les réponses et les erreurs HTTP dans Swagger.
```

## Wallets — Portefeuilles

### Tâche

**Titre**

```text
Gérer les portefeuilles
```

**Description**

```text
Créer et administrer les portefeuilles avec un montant associé et un statut.
```

### Sous-tâches

**Titre**

```text
Définir les données de portefeuille
```

**Description**

```text
Décrire les champs de création, de mise à jour et de réponse d’un portefeuille.
```

**Titre**

```text
Consulter et créer des portefeuilles
```

**Description**

```text
Lister les portefeuilles avec un filtre de statut et récupérer un portefeuille par son identifiant ou en créer un nouveau.
```

**Titre**

```text
Modifier et supprimer des portefeuilles
```

**Description**

```text
Remplacer ou mettre à jour partiellement un portefeuille, puis permettre sa suppression.
```

**Titre**

```text
Documenter l’API des portefeuilles
```

**Description**

```text
Décrire les routes, les paramètres, les réponses et les erreurs HTTP dans Swagger.
```

## Notifications

### Tâche

**Titre**

```text
Gérer les notifications
```

**Description**

```text
Créer et administrer les notifications à l’aide des champs génériques du module et de leur statut.
```

### Sous-tâches

**Titre**

```text
Définir les données de notification
```

**Description**

```text
Décrire les champs de création, de mise à jour et de réponse d’une notification.
```

**Titre**

```text
Consulter et créer des notifications
```

**Description**

```text
Lister les notifications avec un filtre de statut et récupérer une notification par son identifiant ou en créer une nouvelle.
```

**Titre**

```text
Modifier et supprimer des notifications
```

**Description**

```text
Remplacer ou mettre à jour partiellement une notification, puis permettre sa suppression.
```

**Titre**

```text
Documenter l’API des notifications
```

**Description**

```text
Décrire les routes, les paramètres, les réponses et les erreurs HTTP dans Swagger.
```

## Subscriptions — Abonnements

### Tâche

**Titre**

```text
Gérer les abonnements
```

**Description**

```text
Créer et administrer les abonnements, notamment leur montant et leur statut.
```

### Sous-tâches

**Titre**

```text
Définir les données d’abonnement
```

**Description**

```text
Décrire les champs de création, de mise à jour et de réponse d’un abonnement.
```

**Titre**

```text
Consulter et créer des abonnements
```

**Description**

```text
Lister les abonnements avec un filtre de statut et récupérer un abonnement par son identifiant ou en créer un nouveau.
```

**Titre**

```text
Modifier et supprimer des abonnements
```

**Description**

```text
Remplacer ou mettre à jour partiellement un abonnement, puis permettre sa suppression.
```

**Titre**

```text
Documenter l’API des abonnements
```

**Description**

```text
Décrire les routes, les paramètres, les réponses et les erreurs HTTP dans Swagger.
```

## Tickets

### Tâche

**Titre**

```text
Gérer les tickets
```

**Description**

```text
Créer et administrer les tickets avec un nom, une description et un statut.
```

### Sous-tâches

**Titre**

```text
Définir les données de ticket
```

**Description**

```text
Décrire les champs de création, de mise à jour et de réponse d’un ticket.
```

**Titre**

```text
Consulter et créer des tickets
```

**Description**

```text
Lister les tickets avec un filtre de statut et récupérer un ticket par son identifiant ou en créer un nouveau.
```

**Titre**

```text
Modifier et supprimer des tickets
```

**Description**

```text
Remplacer ou mettre à jour partiellement un ticket, puis permettre sa suppression.
```

**Titre**

```text
Documenter l’API des tickets
```

**Description**

```text
Décrire les routes, les paramètres, les réponses et les erreurs HTTP dans Swagger.
```

## Shipments — Expéditions

### Tâche

**Titre**

```text
Gérer les expéditions
```

**Description**

```text
Créer et administrer les expéditions avec leur description, leur montant et leur statut.
```

### Sous-tâches

**Titre**

```text
Définir les données d’expédition
```

**Description**

```text
Décrire les champs de création, de mise à jour et de réponse d’une expédition.
```

**Titre**

```text
Consulter et créer des expéditions
```

**Description**

```text
Lister les expéditions avec un filtre de statut et récupérer une expédition par son identifiant ou en créer une nouvelle.
```

**Titre**

```text
Modifier et supprimer des expéditions
```

**Description**

```text
Remplacer ou mettre à jour partiellement une expédition, puis permettre sa suppression.
```

**Titre**

```text
Documenter l’API des expéditions
```

**Description**

```text
Décrire les routes, les paramètres, les réponses et les erreurs HTTP dans Swagger.
```

## Campaigns — Campagnes

### Tâche

**Titre**

```text
Gérer les campagnes
```

**Description**

```text
Créer et administrer les campagnes à l’aide des champs génériques du module et de leur statut.
```

### Sous-tâches

**Titre**

```text
Définir les données de campagne
```

**Description**

```text
Décrire les champs de création, de mise à jour et de réponse d’une campagne.
```

**Titre**

```text
Consulter et créer des campagnes
```

**Description**

```text
Lister les campagnes avec un filtre de statut et récupérer une campagne par son identifiant ou en créer une nouvelle.
```

**Titre**

```text
Modifier et supprimer des campagnes
```

**Description**

```text
Remplacer ou mettre à jour partiellement une campagne, puis permettre sa suppression.
```

**Titre**

```text
Documenter l’API des campagnes
```

**Description**

```text
Décrire les routes, les paramètres, les réponses et les erreurs HTTP dans Swagger.
```

## Analytics — Analyses

### Tâche

**Titre**

```text
Gérer les analyses
```

**Description**

```text
Créer et administrer des ressources d’analyse à l’aide des champs génériques du module.
```

### Sous-tâches

**Titre**

```text
Définir les données d’analyse
```

**Description**

```text
Décrire les champs de création, de mise à jour et de réponse d’une ressource d’analyse.
```

**Titre**

```text
Consulter et créer des analyses
```

**Description**

```text
Lister les ressources avec un filtre de statut et récupérer une ressource par son identifiant ou en créer une nouvelle.
```

**Titre**

```text
Modifier et supprimer des analyses
```

**Description**

```text
Remplacer ou mettre à jour partiellement une ressource d’analyse, puis permettre sa suppression.
```

**Titre**

```text
Documenter l’API des analyses
```

**Description**

```text
Décrire les routes, les paramètres, les réponses et les erreurs HTTP dans Swagger.
```

## Coupons

### Tâche

**Titre**

```text
Gérer les coupons
```

**Description**

```text
Créer et administrer les coupons avec un montant ou une valeur associée et un statut.
```

### Sous-tâches

**Titre**

```text
Définir les données de coupon
```

**Description**

```text
Décrire les champs de création, de mise à jour et de réponse d’un coupon.
```

**Titre**

```text
Consulter et créer des coupons
```

**Description**

```text
Lister les coupons avec un filtre de statut et récupérer un coupon par son identifiant ou en créer un nouveau.
```

**Titre**

```text
Modifier et supprimer des coupons
```

**Description**

```text
Remplacer ou mettre à jour partiellement un coupon, puis permettre sa suppression.
```

**Titre**

```text
Documenter l’API des coupons
```

**Description**

```text
Décrire les routes, les paramètres, les réponses et les erreurs HTTP dans Swagger.
```

## Reviews — Avis

### Tâche

**Titre**

```text
Gérer les avis
```

**Description**

```text
Créer et administrer les avis avec leur nom, leur description et leur statut.
```

### Sous-tâches

**Titre**

```text
Définir les données d’avis
```

**Description**

```text
Décrire les champs de création, de mise à jour et de réponse d’un avis.
```

**Titre**

```text
Consulter et créer des avis
```

**Description**

```text
Lister les avis avec un filtre de statut et récupérer un avis par son identifiant ou en créer un nouveau.
```

**Titre**

```text
Modifier et supprimer des avis
```

**Description**

```text
Remplacer ou mettre à jour partiellement un avis, puis permettre sa suppression.
```

**Titre**

```text
Documenter l’API des avis
```

**Description**

```text
Décrire les routes, les paramètres, les réponses et les erreurs HTTP dans Swagger.
```

## Webhooks

### Tâche

**Titre**

```text
Gérer les webhooks
```

**Description**

```text
Créer et administrer les ressources de webhook avec les champs génériques du module et leur statut.
```

### Sous-tâches

**Titre**

```text
Définir les données de webhook
```

**Description**

```text
Décrire les champs de création, de mise à jour et de réponse d’un webhook.
```

**Titre**

```text
Consulter et créer des webhooks
```

**Description**

```text
Lister les webhooks avec un filtre de statut et récupérer un webhook par son identifiant ou en créer un nouveau.
```

**Titre**

```text
Modifier et supprimer des webhooks
```

**Description**

```text
Remplacer ou mettre à jour partiellement un webhook, puis permettre sa suppression.
```

**Titre**

```text
Documenter l’API des webhooks
```

**Description**

```text
Décrire les routes, les paramètres, les réponses et les erreurs HTTP dans Swagger.
```

## Settlements — Règlements

### Tâche

**Titre**

```text
Gérer les règlements
```

**Description**

```text
Créer et administrer les règlements avec leur montant, leur description et leur statut.
```

### Sous-tâches

**Titre**

```text
Définir les données de règlement
```

**Description**

```text
Décrire les champs de création, de mise à jour et de réponse d’un règlement.
```

**Titre**

```text
Consulter et créer des règlements
```

**Description**

```text
Lister les règlements avec un filtre de statut et récupérer un règlement par son identifiant ou en créer un nouveau.
```

**Titre**

```text
Modifier et supprimer des règlements
```

**Description**

```text
Remplacer ou mettre à jour partiellement un règlement, puis permettre sa suppression.
```

**Titre**

```text
Documenter l’API des règlements
```

**Description**

```text
Décrire les routes, les paramètres, les réponses et les erreurs HTTP dans Swagger.
```
