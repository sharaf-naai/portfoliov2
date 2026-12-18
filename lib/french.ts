import { processSteps, services, work } from "./content";

const projects = {
  "Studio Vale": ["Portfolio photo", "Portrait en couverture du site de Studio Vale avec un lien pour réserver une séance"],
  "Thornfield Woods": ["Site immobilier", "Présentation des maisons à vendre dans la pinède de Thornfield Woods"],
  ClientOS: ["CRM pour agence marketing", "Tableau de bord ClientOS avec prospects, clients et prochains rendez-vous"],
  Vesper: ["Site vitrine de mobilier", "Canapé crème dans un salon au crépuscule sur la page d’accueil de Vesper"],
  Jouci: ["Site de marque", "Page de présentation des jus pressés à froid de Jouci"],
  MindCare: ["Prise de rendez-vous en ligne", "Interface de réservation et de gestion des consultations de santé mentale"],
} satisfies Record<string, [string, string]>;

export const frenchProjects = work.projects.map(project => {
  const [category, purpose] = projects[project.title as keyof typeof projects];
  return { ...project, category, purpose };
});

const offerings = {
  design: {
    title: "Design web",
    description: "Je choisis les couleurs, les caractères et les animations qui correspondent à votre marque. Vous testez une maquette interactive avant le développement.",
  },
  development: {
    title: "Développement web",
    description: "Je crée des sites rapides et accessibles avec Next.js. Un éditeur de contenu vous permet de modifier vos pages en toute autonomie.",
  },
  mobile: {
    title: "Expérience mobile",
    description: "J’adapte les menus et les formulaires aux petits écrans, puis je teste la navigation sur des appareils tactiles.",
  },
  launch: {
    title: "Mise en ligne et suivi",
    description: "Je configure l’hébergement, le référencement naturel et les outils de mesure d’audience. Après la mise en ligne, je vous accompagne pour les mises à jour.",
  },
};

export const frenchServices = services.map(service => ({
  ...service, ...offerings[service.id as keyof typeof offerings],
}));

export const frenchSteps: typeof processSteps.steps = [
  { title: "Échange", duration: "Semaine 1", description: "Nous précisons vos objectifs et les besoins de vos clients. Je vous propose un calendrier et une liste de livrables." },
  { title: "Maquettes", duration: "Semaines 1 à 3", description: "Je dessine la structure des pages et propose une direction visuelle. Nous affinons ensemble les maquettes." },
  { title: "Code", duration: "Semaines 3 à 6", description: "Je développe le site pour ordinateur et mobile. Un lien privé vous permet de suivre son évolution." },
  { title: "Lancement", duration: "Dès la semaine 6", description: "Je teste le site, le mets en ligne et vous montre comment modifier le contenu. Je reste disponible après le lancement." },
];
