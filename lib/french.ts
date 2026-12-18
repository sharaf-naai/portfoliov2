import { processSteps, services, work } from "./content";

const projects = {
  "Studio Vale": ["Portfolio photo avec lien de réservation", "Portrait en couverture du site de Studio Vale avec un lien pour réserver une séance"],
  "Thornfield Woods": ["Site immobilier pour la vente de maisons en forêt", "Présentation des maisons à vendre dans la pinède de Thornfield Woods"],
  ClientOS: ["CRM pour le suivi des prospects, des clients et des rendez-vous", "Tableau de bord ClientOS avec prospects, clients et prochains rendez-vous"],
  Vesper: ["Site vitrine de mobilier", "Canapé crème dans un salon au crépuscule sur la page d’accueil de Vesper"],
  Jouci: ["Page de présentation de jus pressés à froid", "Page de présentation des jus pressés à froid de Jouci"],
  MindCare: ["Réservation et gestion de consultations de santé mentale", "Interface de réservation et de gestion des consultations de santé mentale"],
} satisfies Record<string, [string, string]>;

export const frenchProjects = work.projects.map(project => {
  const [category, purpose] = projects[project.title as keyof typeof projects];
  return { ...project, category, purpose };
});

const offerings = {
  design: {
    title: "Design web",
    description: "Je conçois la mise en page, la typographie et les animations en fonction de votre identité visuelle. Vous testez une maquette interactive avant le développement.",
  },
  development: {
    title: "Développement web",
    description: "Je développe des sites vitrines, des outils de réservation et des tableaux de bord avec Next.js. Je peux intégrer un éditeur pour que vous puissiez modifier vos pages.",
  },
  mobile: {
    title: "Design responsive",
    description: "J’adapte les menus, les images et les formulaires à chaque écran. Sur mobile, je teste des actions concrètes comme la prise de rendez-vous.",
  },
  launch: {
    title: "SEO et mise en ligne",
    description: "Je configure l’hébergement et la mesure d’audience. Pour le référencement naturel, je rédige les titres et les descriptions et je vérifie que Google peut accéder aux pages.",
  },
};

export const frenchServices = services.map(service => ({
  ...service, ...offerings[service.id as keyof typeof offerings],
}));

export const frenchSteps: typeof processSteps.steps = [
  { title: "Cadrage", duration: "Semaine 1", description: "Nous définissons les besoins de vos clients, les pages à créer, les fonctionnalités et la date de lancement." },
  { title: "Maquettes", duration: "Semaines 1 à 3", description: "Vous validez la mise en page et testez le parcours de vos clients, de la page d’accueil à la prise de contact." },
  { title: "Code", duration: "Semaines 3 à 6", description: "Je vous envoie un lien pour tester le site sur téléphone et ordinateur à mesure que je le développe." },
  { title: "Lancement", duration: "Dès la semaine 6", description: "Je vérifie les liens et les formulaires, publie le site et vous montre comment modifier le contenu. Je reste disponible après le lancement." },
];
