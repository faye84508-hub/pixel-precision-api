// Toutes les données modifiables du site RZ Business.
import p30Blanc from "@/assets/p-30-blanc.jpg";
import p30 from "@/assets/p-30.jpg";
import p60 from "@/assets/p-60.jpg";
import p300 from "@/assets/p-300.jpg";
import p360 from "@/assets/p-360.jpg";

export const SITE = {
  name: "RZ Business",
  slogan: "Le choix des connaisseurs.",
  tagline: "Vente en gros & au détail • Commande rapide • Livraison partout au Sénégal et en Afrique",
  phoneDisplay: "+221 77 010 52 04",
  phoneTech: "221770105204",
  defaultWhatsappMessage: "Bonjour RZ Business 👋, je souhaite passer une commande.",
};

export type Product = {
  id: string;
  name: string;
  description: string;
  quantity: string;
  price: number;
  image: string;
  colors?: string[];
  badge?: string;
};

export const PRODUCTS: Product[] = [
  { id: "tablette-30-blancs", name: "Tablette de 30 œufs blancs", description: "La tablette de 30 œufs blancs, fraîche et soigneusement sélectionnée.", quantity: "30 œufs blancs", price: 2500, image: p30Blanc, colors: ["Blancs"], badge: "Nouveau" },
  { id: "plateau-30", name: "Plateau de 30 œufs", description: "Le format idéal pour la famille, frais et soigneusement sélectionnés.", quantity: "30 œufs", price: 3000, image: p30, colors: ["Rouges", "Blancs"] },
  { id: "plateaux-60", name: "2 plateaux — 60 œufs", description: "Deux plateaux pour faire le plein, à prix avantageux.", quantity: "60 œufs", price: 5800, image: p60, colors: ["Rouges", "Blancs"], badge: "Populaire" },
  { id: "carton-300", name: "Carton de 10 plateaux — 300 œufs", description: "Pour les revendeurs, boutiques et grandes familles.", quantity: "300 œufs", price: 28000, image: p300, colors: ["Rouges", "Blancs"], badge: "Gros" },
  { id: "carton-360", name: "Carton professionnel — 360 œufs", description: "Le format pro pour restaurants, hôtels et pâtisseries.", quantity: "360 œufs", price: 33000, image: p360, colors: ["Rouges", "Blancs"], badge: "Pro" },
];

export const EGG_COLORS = ["Rouges", "Blancs"];

// Zones et tarifs de livraison (à ajuster). price = null => tarif communiqué sur WhatsApp.
export type Zone = { id: string; label: string; price: number | null; note: string };
export const ZONES: Zone[] = [
  { id: "dakar", label: "Dakar", price: 1000, note: "Livraison rapide" },
  { id: "banlieue", label: "Banlieue de Dakar (Pikine, Guédiawaye, Rufisque…)", price: 1500, note: "Livraison rapide" },
  { id: "regions", label: "Autres régions du Sénégal", price: 3000, note: "Selon la destination" },
  { id: "afrique", label: "Afrique (hors Sénégal)", price: null, note: "Tarif sur devis via WhatsApp" },
];

export const PAYMENTS = [
  { id: "wave", label: "Wave" },
  { id: "orange-money", label: "Orange Money" },
] as const;

export const formatFCFA = (n: number) => `${n.toLocaleString("fr-FR").replace(/\u202f|\u00a0/g, " ")} FCFA`;

export const waLink = (message: string = SITE.defaultWhatsappMessage) =>
  `https://wa.me/${SITE.phoneTech}?text=${encodeURIComponent(message)}`;
