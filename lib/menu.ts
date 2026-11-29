// Sample menu: dishes and prices are placeholders until the café's real menu is added.
// Each item: [name, description, price in DH, optional tag]
export type Item = [name: string, description: string, price: number, tag?: string];
export type Group = { title: string; items: Item[] };
export type Category = {
  id: string;
  title: string;
  sub: string;
  icon: IconName;
  description: string;
  groups: Group[];
};
export type IconName =
  | "cup" | "croissant" | "leaf" | "pasta" | "pizza" | "burger" | "cloche" | "crepe" | "gelato" | "note" | "moon" | "bean";

export const MENU: Category[] = [
  {
    id: "boissons", title: "Boissons", sub: "Fresh", icon: "cup",
    description: "Boissons chaudes, jus frais, mocktails et mojitos.",
    groups: [
      { title: "Cafés", items: [
        ["Espresso", "Arabica torréfié, crema dense", 15],
        ["Café crème", "Espresso allongé, lait velouté", 18],
        ["Cappuccino", "Mousse de lait onctueuse, cacao", 22],
        ["Latte Piano", "Latte vanille bourbon, caramel au beurre salé", 30, "Signature"],
        ["Thé à la menthe", "Menthe fraîche, servi à la marocaine", 15],
      ]},
      { title: "Jus & smoothies", items: [
        ["Jus d'orange pressé", "Oranges du jour", 20],
        ["Avocat amandes", "Avocat, lait, amandes, miel", 32],
        ["Smoothie fruits rouges", "Fraise, framboise, banane, yaourt", 30],
      ]},
      { title: "Mojitos & mocktails", items: [
        ["Mojito classique", "Menthe, citron vert, sucre de canne, sans alcool", 35],
        ["Mojito fruits de la passion", "Passion, menthe, citron vert", 38],
        ["Nocturne", "Myrtille, citron, tonic, romarin", 40, "Signature"],
      ]},
    ],
  },
  {
    id: "petit-dejeuner", title: "Petit-déjeuner", sub: "Morning", icon: "croissant",
    description: "Formules du matin ou à la carte.",
    groups: [
      { title: "Formules", items: [
        ["Le Marocain", "Msemen, harcha, beurre, miel, amlou, olives, thé ou café, jus", 55],
        ["Le Continental", "Viennoiserie, pain, beurre, confiture, boisson chaude, jus", 50],
        ["Le Piano", "Œufs brouillés, avocat toast, saumon fumé, fromage, boisson chaude, jus", 85, "Signature"],
      ]},
      { title: "À la carte", items: [
        ["Omelette aux herbes", "Trois œufs, fines herbes, pain grillé", 35],
        ["Avocado toast", "Pain au levain, avocat, œuf poché", 45],
        ["Pancakes", "Sirop d'érable, fruits frais", 38],
      ]},
    ],
  },
  {
    id: "salades", title: "Salades", sub: "Fresh", icon: "leaf",
    description: "Salades fraîches et gourmandes.",
    groups: [{ title: "Salades", items: [
      ["César", "Poulet grillé, parmesan, croûtons, sauce César", 60],
      ["Niçoise", "Thon, œuf, olives, haricots verts, pommes de terre", 58],
      ["Burrata", "Burrata, tomates anciennes, pesto, roquette", 75, "Signature"],
      ["Saumon avocat", "Saumon fumé, avocat, agrumes, quinoa", 78],
    ]}],
  },
  {
    id: "pates", title: "Pâtes", sub: "Crémeux", icon: "pasta",
    description: "Pâtes aux sauces maison.",
    groups: [{ title: "Pâtes", items: [
      ["Penne arrabbiata", "Sauce tomate épicée, basilic", 55],
      ["Tagliatelles carbonara", "Crème, champignons, dinde fumée, parmesan", 65],
      ["Linguine fruits de mer", "Crevettes, calamars, ail, persil", 85],
      ["Gnocchi truffe", "Crème de truffe, parmesan affiné", 90, "Signature"],
    ]}],
  },
  {
    id: "pizzas", title: "Pizzas", sub: "Four chaud", icon: "pizza",
    description: "Pizzas gourmet, pâte maison.",
    groups: [{ title: "Pizzas", items: [
      ["Margherita", "Tomate, mozzarella, basilic", 50],
      ["Quatre fromages", "Mozzarella, gorgonzola, chèvre, parmesan", 70],
      ["Végétarienne", "Légumes grillés, olives, mozzarella", 60],
      ["Pizza Piano", "Crème de truffe, champignons, roquette, parmesan", 85, "Signature"],
    ]}],
  },
  {
    id: "burgers", title: "Sandwichs & Burgers", sub: "Gourmand", icon: "burger",
    description: "Burgers et en-cas légers.",
    groups: [
      { title: "Burgers", items: [
        ["Classic burger", "Bœuf haché, cheddar, oignons, sauce maison, frites", 65],
        ["Chicken burger", "Poulet croustillant, coleslaw, frites", 60],
        ["Le Grand Piano", "Double bœuf, cheddar affiné, oignons confits, frites", 90, "Signature"],
      ]},
      { title: "Sandwichs", items: [
        ["Club sandwich", "Poulet, œuf, dinde fumée, tomate, frites", 55],
        ["Panini", "Mozzarella, tomate, pesto", 40],
      ]},
    ],
  },
  {
    id: "chef", title: "À la carte", sub: "Chef", icon: "cloche",
    description: "Les plats de la maison.",
    groups: [{ title: "Plats", items: [
      ["Émincé de poulet à la crème", "Champignons, riz ou frites", 85],
      ["Filet de saumon", "Beurre citronné, légumes de saison", 130],
      ["Entrecôte grillée", "Sauce poivre, frites maison", 150, "Signature"],
      ["Tajine du jour", "Selon le marché", 90],
    ]}],
  },
  {
    id: "gourmand", title: "Pause gourmande", sub: "Douceurs", icon: "crepe",
    description: "Crêpes, gaufres et pancakes, de 15h à 22h.",
    groups: [
      { title: "Crêpes & gaufres", items: [
        ["Crêpe Nutella", "Pâte à tartiner, noisettes", 35],
        ["Crêpe banane chocolat", "Banane, chocolat noir, chantilly", 40],
        ["Gaufre Piano", "Chocolat, caramel, gelato vanille", 48, "Signature"],
        ["Pancakes fruits rouges", "Coulis, chantilly", 42],
      ]},
      { title: "Pâtisseries", items: [
        ["Fondant au chocolat", "Cœur coulant, glace vanille", 45],
        ["Cheesecake", "Coulis fruits rouges", 42],
        ["Tiramisu", "Mascarpone, café, cacao", 40],
      ]},
    ],
  },
  {
    id: "glaces", title: "Glaces", sub: "Gelato", icon: "gelato",
    description: "Gelato italien, sorbets et coupes glacées.",
    groups: [
      { title: "Gelato", items: [
        ["Deux boules", "Vanille, chocolat, pistache, fraise, citron", 28],
        ["Trois boules", "Au choix", 38],
      ]},
      { title: "Coupes", items: [
        ["Dame blanche", "Vanille, chocolat chaud, chantilly", 45],
        ["Banana split", "Trois boules, banane, chocolat", 50],
        ["Coupe Piano", "Pistache, caramel, amandes, chantilly", 55, "Signature"],
      ]},
    ],
  },
];

export const itemCount = (c: Category) => c.groups.reduce((n, g) => n + g.items.length, 0);
export const getCategory = (id: string) => MENU.find((c) => c.id === id);
