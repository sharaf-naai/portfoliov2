export function disciplines(fr: boolean) {
  return fr ? [
    {
      title: "Direction artistique",
      description: "Avant de dessiner le site, nous définissons son caractère. Des lettres aux images, chaque choix rend votre marque reconnaissable.",
      work: ["Concept créatif", "Direction visuelle", "Typographie et couleurs", "Direction photographique", "Identité numérique"],
    },
    {
      title: "Design web",
      description: "Nous donnons forme à votre marque à l’écran. La composition guide le regard et rend chaque étape du parcours intuitive.",
      work: ["Conception de sites", "Interfaces et parcours", "Maquettes adaptatives", "Prototypes interactifs", "Systèmes de design"],
    },
    {
      title: "Développement",
      description: "Nous réalisons des sites rapides, adaptés à tous les écrans et conçus pour évoluer avec votre activité.",
      work: ["Développement sur mesure", "Intégration responsive", "Gestion de contenu", "Systèmes de réservation", "Optimisation des performances", "Référencement technique"],
    },
    {
      title: "Animation et interaction",
      description: "Le mouvement donne son rythme au site. Une transition oriente le regard, un geste révèle un détail et invite à explorer.",
      work: ["Interactions sur mesure", "Expériences WebGL", "Objets 3D interactifs", "Animation graphique", "Transitions entre pages", "Récits interactifs"],
    },
  ] : [
    {
      title: "Art Direction",
      description: "Before a website takes shape, we define its character. From typography to photography, each choice makes your brand recognizable.",
      work: ["Creative concepts", "Visual direction", "Typography and color systems", "Photography direction", "Digital brand identity"],
    },
    {
      title: "Web Design",
      description: "We translate your brand into a digital experience. Each layout guides the eye and makes the next step clear.",
      work: ["Website design", "UI and UX design", "Responsive layouts", "Interactive prototypes", "Design systems"],
    },
    {
      title: "Development",
      description: "We turn design into fast, responsive websites with the technical foundations to grow alongside your business.",
      work: ["Custom web development", "Responsive implementation", "CMS integration", "Booking systems", "Performance optimization", "Technical SEO"],
    },
    {
      title: "Motion & Interaction",
      description: "Movement gives a website its rhythm. A transition guides the eye, a gesture reveals a detail and invites visitors to explore.",
      work: ["Custom interactions", "WebGL experiences", "Interactive 3D objects", "Motion design", "Page transitions", "Interactive storytelling"],
    },
  ];
}
