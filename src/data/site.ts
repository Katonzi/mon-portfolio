// Réglages généraux du site.
export const site = {
  // Soit une adresse directe : "https://images.unsplash.com/photo-...?auto=format&fit=crop&w=1600&q=60"
  // Tant que c'est null, un quadrillage bleu s'affiche à la place.
  heroImage:
    "https://images.unsplash.com/photo-1509966756634-9c23dd6e6815?auto=format&fit=crop&w=1600&q=60" as | string | null,
  heroFallbackImage: "/images/background.jpg" as string | null,

portrait: "/images/portrait.jpg" as string | null,
};