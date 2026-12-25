// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import { registerTranslations } from '@shopverse/sdk-frontend';
import type { Dictionary } from '@shopverse/sdk-frontend';

/**
 * French (fr) strings for CartSidebar.
 *
 * Host registration example:
 *   import { setLocale } from '@shopverse/sdk-frontend';
 *   import { registerCartFr } from './locales/fr';
 *
 *   registerCartFr();
 *   setLocale('fr');
 *
 * CartSidebar registers on module load. Locale selection stays with
 * the host (store config / request negotiation).
 */
export const cartFr: Dictionary = {
  'plugin.cart.title': 'Mon panier',
  'plugin.cart.loginView': 'Connectez-vous pour voir votre panier',
  'plugin.cart.login': 'Se connecter',
  'plugin.cart.emptyTitle': 'Votre panier est vide',
  'plugin.cart.emptyHint': 'Ajoutez des articles pour commencer',
  'plugin.cart.shopNow': 'Acheter maintenant',
  'plugin.cart.saveForLaterTitle': 'Acheter plus tard',
  'plugin.cart.savedForLaterHeading': 'Enregistré pour plus tard',
  'plugin.cart.moveToBag': 'Mettre dans le panier',
  'plugin.cart.remove': 'Supprimer',
  'plugin.cart.subtotal': 'Sous-total ({count} articles)',
  'plugin.cart.shippingNote': 'Frais de livraison et taxes calculés au paiement',
  'plugin.cart.checkout': 'Passer au paiement',
  'plugin.cart.continueShopping': 'Continuer mes achats',
  'plugin.cart.removedFromBag': 'Retiré du panier',
  'plugin.cart.itemRemoved': 'Article retiré',
  'plugin.cart.savedForLater': 'Enregistré pour plus tard',
  'plugin.cart.saveForLaterFailed': 'Échec de l’enregistrement pour plus tard',
  'plugin.cart.movedToBag': 'Ajouté au panier',
  'plugin.cart.moveToBagFailed': 'Échec de l’ajout au panier',
};

/** Register the fr cart strings with the frontend i18n runtime. */
export function registerCartFr(): void {
  registerTranslations('fr', cartFr);
}
