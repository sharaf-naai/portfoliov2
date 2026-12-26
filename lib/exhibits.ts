export function exhibits(fr: boolean) {
  return [
    {
      title: "Aurelle", numeral: "I", theme: fr ? "Identité" : "Identity",
      industry: "Maison de Parfum",
      description: fr
        ? "Une maison de parfum indépendante explore la façon dont un sillage réveille un souvenir et révèle une part de nous."
        : "An independent fragrance house explores how a scent can bring back a memory and reveal something of who we are.",
      disciplines: fr ? "Direction artistique / E-commerce / Développement créatif" : "Art Direction / E-commerce / Creative Development",
      palette: ["#21090E", "#650D19", "#B99B72", "#E9DCC9"],
      href: "#aurelle", video: "",
      cover: "/gallery/aurelle/cover.webp",
      studies: [
        ["/gallery/aurelle/silk.webp", fr ? "Plis de satin bordeaux" : "Folds of burgundy satin"],
        ["/gallery/aurelle/rose.webp", fr ? "Pétales de rose dans la pénombre" : "Rose petals in low light"],
      ],
    },
    {
      title: "Varenne", numeral: "II", theme: fr ? "Espace" : "Space",
      industry: fr ? "Architecture & Intérieurs" : "Architecture & Interiors",
      description: fr
        ? "Un cabinet d’architecture dessine des résidences à partir des lignes du paysage. Chaque ouverture cadre une vue sur la forêt."
        : "An architectural practice takes its lines from the landscape. Each opening in these homes frames a view into the forest.",
      disciplines: fr ? "Design numérique / Développement créatif / Interaction spatiale" : "Digital Design / Creative Development / Spatial Interaction",
      palette: ["#101813", "#303D32", "#817D69", "#E2DFD2"],
      href: "#varenne", video: "",
      cover: "/gallery/varenne/cover.webp",
      studies: [
        ["/gallery/varenne/forest.webp", fr ? "Brume entre les sapins" : "Mist between evergreens"],
        ["/gallery/varenne/stone.webp", fr ? "Jeu d’ombre sur le béton" : "Shadows across concrete"],
      ],
    },
    {
      title: "Orvès", numeral: "III", theme: fr ? "Temps" : "Time",
      industry: "Haute Horlogerie",
      description: fr
        ? "Une maison horlogère indépendante rend visible le geste de l’artisan, du polissage d’un rouage au réglage précis d’un mouvement conçu pour durer."
        : "An independent watchmaker reveals the hand of the craftsperson, from the polish on a single gear to the precise adjustment of a movement built to last.",
      disciplines: fr ? "Direction artistique / Interaction 3D / E-commerce" : "Art Direction / 3D Interaction / E-commerce",
      palette: ["#100E0B", "#392A20", "#997345", "#DDD0B8"],
      href: "#orves", video: "",
      cover: "/gallery/orves/cover.webp",
      studies: [
        ["/gallery/orves/movement.webp", fr ? "Détail du mouvement mécanique" : "Mechanical movement in detail"],
        ["/gallery/orves/brass.webp", fr ? "Rouages en gros plan" : "Close view of the gear train"],
      ],
    },
  ];
}
