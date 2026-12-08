// Tutti i testi e i prodotti sono segnaposto per lo studio di layout.
// Sostituire qui brand, copy e prezzi; le immagini reali vanno in public/sites/nocte/.

export const brand = {
  name: "NOCTE",
  tagline: "Maison de Parfum",
  city: "Milano",
} as const;

export type BottleShape = "square" | "round" | "smoked";

export type Product = {
  id: string;
  name: string;
  script: string;
  notes: string;
  price: number;
  shape: BottleShape;
  scene: "amber" | "dune" | "night" | "stone";
  badge?: string;
  /** Articoli che non compaiono nella griglia del negozio. */
  hidden?: boolean;
};

export const products: Product[] = [
  { id: "ambra-lenta", name: "Ambra Lenta", script: "ambra", notes: "Ambra · Vaniglia · Legno di cedro", price: 165, shape: "square", scene: "amber", badge: "Nuovo" },
  { id: "noir-velours", name: "Noir Velours", script: "noir", notes: "Oud · Cuoio · Pepe nero", price: 185, shape: "smoked", scene: "night" },
  { id: "rosa-di-sale", name: "Rosa di Sale", script: "rosa", notes: "Rosa damascena · Sale marino · Iris", price: 150, shape: "round", scene: "stone" },
  { id: "fico-d-ottobre", name: "Fico d'Ottobre", script: "fico", notes: "Foglia di fico · Latte · Muschio", price: 145, shape: "square", scene: "dune" },
  { id: "tabacco-bianco", name: "Tabacco Bianco", script: "tabacco", notes: "Tabacco · Miele · Fava tonka", price: 175, shape: "round", scene: "amber" },
  { id: "pioggia-sul-tiglio", name: "Pioggia sul Tiglio", script: "tiglio", notes: "Tiglio · Bergamotto · Vetiver", price: 140, shape: "square", scene: "stone" },
  { id: "trittico", name: "Trittico di scoperta", script: "trittico", notes: "3 × 2 ml", price: 24, shape: "round", scene: "stone", hidden: true },
  { id: "notte-di-incenso", name: "Notte d'Incenso", script: "incenso", notes: "Incenso · Labdano · Mirra", price: 190, shape: "smoked", scene: "night" },
];

export const heroSlides = [
  { id: "s1", eyebrow: "Collezione d'autunno", title: "La sera, in un gesto", productId: "ambra-lenta" },
  { id: "s2", eyebrow: "Edizione notturna", title: "Ciò che resta sulla pelle", productId: "noir-velours" },
  { id: "s3", eyebrow: "Atelier", title: "Piccoli lotti, materie rare", productId: "rosa-di-sale" },
] as const;

export const notes = [
  { name: "Bergamotto di Calabria", family: "nota di testa", icon: "drop" },
  { name: "Gelsomino sambac", family: "nota di cuore", icon: "flower" },
  { name: "Oud del Laos", family: "nota di fondo", icon: "wood" },
  { name: "Ambra baltica", family: "nota di fondo", icon: "gem" },
  { name: "Vaniglia del Madagascar", family: "nota di fondo", icon: "pod" },
  { name: "Iris pallida", family: "nota di cuore", icon: "flower" },
] as const;

export const anatomy = [
  { label: "Tappo in ottone pieno", side: "left" },
  { label: "Atomizzatore a nebbia fine", side: "right" },
  { label: "Collare lucidato a mano", side: "left" },
  { label: "Concentrazione al 18%", side: "right" },
  { label: "Vetro fumé zavorrato", side: "left" },
] as const;

export const navLinks = [
  { label: "Tutte le fragranze", href: "#negozio" },
  { label: "Edizione notturna", href: "#edizione" },
  { label: "L'atelier", href: "#atelier" },
  { label: "Campioni", href: "#firma" },
  { label: "Regali", href: "#negozio" },
] as const;

export const footerLinks = {
  Maison: ["La nostra storia", "Consulenza privata", "Boutique", "Contatti"],
  Assistenza: ["Spedizioni", "Resi", "Domande frequenti", "Privacy"],
} as const;
