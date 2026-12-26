import { processSteps, services } from "./content";

const offerings = {
  design: {
    title: "Design web",
    description: "Nous traduisons votre identité en choix de typographie, de composition et de mouvement. Vous testez une maquette interactive avant le développement.",
  },
  development: {
    title: "Développement web",
    description: "Nous développons des sites vitrines, des outils de réservation et des tableaux de bord avec Next.js. Nous pouvons intégrer un éditeur pour que vous puissiez modifier vos pages.",
  },
  mobile: {
    title: "Design responsive",
    description: "Nous ajustons le cadrage des images, le rythme du texte et le fonctionnement des menus et formulaires à chaque écran.",
  },
  launch: {
    title: "SEO et mise en ligne",
    description: "Nous configurons l’hébergement et la mesure d’audience. Pour le référencement naturel, nous rédigeons les titres et les descriptions et nous vérifions que Google peut accéder aux pages.",
  },
};

export const frenchServices = services.map(service => ({
  ...service, ...offerings[service.id as keyof typeof offerings],
}));

export const frenchSteps: typeof processSteps = [
  {
    title: "Découverte",
    statement: "Tout projet commence par une conversation.",
    description: "Nous prenons le temps de comprendre votre marque, votre public et vos ambitions. Ensemble, nous définissons les objectifs du site et ce qui fait la singularité de votre marque.",
    label: "Recherche / Stratégie / Positionnement",
  },
  {
    title: "Direction",
    statement: "Une vision prend forme.",
    description: "Typographie, photographie, composition et mouvement dessinent le langage visuel de votre site. Vous découvrez la direction artistique avant le début du développement.",
    label: "Direction artistique / Langage visuel / Prototypage",
  },
  {
    title: "Création",
    statement: "Chaque détail a sa raison d’être.",
    description: "Nous concevons et développons votre site en affinant chaque interaction, chaque mise en page et chaque transition. Des présentations régulières vous permettent de suivre le travail et de nous faire part de vos impressions.",
    label: "Design / Développement / Interaction",
  },
  {
    title: "Lancement",
    statement: "Votre site s’ouvre au monde.",
    description: "Avant la mise en ligne, nous testons les performances, l’accessibilité et l’affichage sur différents appareils. Une fois le site en ligne, nous vous accompagnons pour que vous puissiez le gérer en toute confiance.",
    label: "Tests / Mise en ligne / Accompagnement",
  },
];
