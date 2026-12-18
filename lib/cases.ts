export const cases = {
  "studio-vale": {
    stack: "HTML · CSS Grid · WebP",
    en: {
      title: "Photography portfolio",
      intro: "Studio Vale helps models and art directors choose between agency digitals, portfolio tests and editorial shoots.",
      sections: [
        ["A cover that changes with the screen", "A wide fashion portrait leaves space for the headline on a laptop. On a phone, that same composition would shrink the model. The page switches to a vertical portrait at 767 pixels, keeping the face prominent and the headline readable."],
        ["Eight images, two rhythms", "Pairs of vertical portraits alternate with wide photographs of movement and landscape. The gallery uses responsive WebP images and loads the later photographs as they approach the screen."],
        ["From photograph to brief", "The sessions section explains why someone might need a simple agency portrait or a styled series. The final link opens an email draft with a sample address. This design preview takes no bookings."],
      ],
    },
    fr: {
      title: "Portfolio de photographe",
      intro: "Studio Vale aide les mannequins et les équipes artistiques à choisir entre des polas pour une agence, un test pour un book et une série éditoriale.",
      sections: [
        ["Un cadrage pour chaque écran", "Sur ordinateur, le portrait horizontal laisse de la place au titre. Sur téléphone, ce cadrage rendrait le modèle trop petit. Sur les écrans de moins de 768 pixels de large, une photo verticale prend le relais."],
        ["Le rythme de la galerie", "Deux portraits verticaux, puis une image panoramique. La galerie alterne ainsi huit photos, du gros plan au paysage. Les images WebP s’adaptent à la largeur de l’écran et les suivantes se chargent à l’approche de la zone visible."],
        ["Choisir sa séance", "La présentation des séances explique quand privilégier un portrait naturel pour une agence ou une série stylisée. Le dernier lien ouvre un brouillon de courriel avec une adresse fictive. Cette maquette ne prend aucune réservation."],
      ],
    },
  },
  "thornfield-woods": {
    stack: "Next.js · TypeScript · SVG · GSAP · Lenis",
    en: {
      title: "Real estate website",
      intro: "Thornfield Woods lets buyers compare three home designs, explore rooms and locate individual plots across a 36-home development.",
      sections: [
        ["Comparing homes", "The Hawthorn, Rowan and Alder each have a price, bedroom count and living area. Availability counts come from the same plot records as the map, so a change to a plot also updates the model summary."],
        ["Walking through a floor plan", "Selecting a room pairs its position on the drawing with a photograph of the interior. On a phone, the row of room names slides sideways to keep the current selection visible without moving the entire page."],
        ["Choosing a plot", "Each plot on the illustrated map works with a mouse or keyboard. Its details include the house model, plot size, price and status. Availability is illustrative. The visit form previews a confirmation without sending a request."],
      ],
    },
    fr: {
      title: "Site immobilier interactif",
      intro: "Thornfield Woods permet de comparer trois modèles de maisons, de visiter les pièces et de situer chaque parcelle dans un lotissement de 36 logements.",
      sections: [
        ["Comparer les maisons", "Les fiches Hawthorn, Rowan et Alder indiquent le prix, le nombre de chambres et la surface habitable. Le nombre de maisons disponibles provient des données du plan de masse. Une modification sur une parcelle se répercute donc sur la fiche du modèle."],
        ["Du plan à la photo", "En choisissant une pièce, on voit à la fois sa place sur le plan et une photo de son intérieur. Sur mobile, la liste des pièces défile horizontalement pour garder le nom sélectionné à l’écran sans déplacer la page."],
        ["Choisir son terrain", "Chaque parcelle est accessible à la souris ou au clavier. Sa fiche affiche le modèle, la superficie du terrain, le prix et le statut. Les disponibilités sont fictives et le formulaire simule une confirmation sans envoyer de demande de visite."],
      ],
    },
  },
  clientos: {
    stack: "Next.js · TypeScript · Prisma · PostgreSQL · Better Auth",
    en: {
      title: "Agency CRM",
      intro: "ClientOS connects an agency’s sales pipeline to its client records, meetings and tasks. A proposal can become a client without retyping the details.",
      sections: [
        ["When a proposal wins", "Only a lead at the proposal stage can be converted. In the sample workspace, conversion creates a client, links it to the original lead, marks the deal as won and records the change in the activity history."],
        ["Planning the follow-up", "The dashboard pulls upcoming meetings and tasks into the same view as the pipeline. The calendar gives the team a place to schedule the next conversation and cancel a meeting when plans change."],
        ["Two ways to explore the CRM", "The browser demo uses fictional records and saves changes locally. A separate database mode uses Better Auth and PostgreSQL. Its permission rules distinguish access to an employee’s own records from access to the whole agency’s records."],
      ],
    },
    fr: {
      title: "CRM pour agence",
      intro: "ClientOS centralise les prospects, les clients et les rendez-vous d’une agence. Une proposition acceptée devient une fiche client sans double saisie.",
      sections: [
        ["Du devis au client", "La conversion devient possible à l’étape de la proposition commerciale. Dans la démo, elle crée une fiche client reliée au prospect, marque l’affaire comme gagnée et inscrit l’événement dans l’historique."],
        ["Préparer la relance", "Le tableau de bord regroupe les prochains rendez-vous, les tâches et les opportunités commerciales. Depuis le calendrier, l’équipe peut planifier un échange ou annuler une réunion."],
        ["Deux modes d’utilisation", "La démo utilise des données fictives et conserve les changements dans le navigateur. Un mode distinct associe Better Auth à PostgreSQL. Ses règles permettent de limiter l’accès d’un collaborateur à ses propres dossiers ou de l’étendre à ceux de l’agence."],
      ],
    },
  },
  vesper: {
    stack: "JavaScript · CSS · Vite · Sharp",
    en: {
      title: "Furniture storefront",
      intro: "Vesper presents six pieces of furniture in three rooms. Shoppers can see a piece in context, check its dimensions and share a direct link.",
      sections: [
        ["Start with the room", "A visitor can browse the living room, dining room or bedroom before choosing a piece. The product panel pairs a close view with a room photograph so the material and the scale are visible together."],
        ["Share a specific piece", "A shopper considering the Orme lounge chair can copy its URL. Opening that link brings up the chair’s materials, dimensions and price directly, even when the recipient has never browsed the collection."],
        ["Review the bag", "Changing a quantity updates the subtotal using prices stored in cents. The bag stays in the browser when storage is available and works in memory otherwise. Checkout is a demonstration with no payment or order submission."],
      ],
    },
    fr: {
      title: "Boutique de mobilier",
      intro: "Vesper présente six meubles dans trois pièces. On peut voir chaque modèle en situation, vérifier ses dimensions et partager un lien direct.",
      sections: [
        ["Entrer par la pièce", "Le visiteur commence par le salon, la salle à manger ou la chambre. Chaque fiche rapproche une vue détaillée du meuble et une photo de la pièce pour montrer à la fois la matière et les proportions."],
        ["Partager un meuble précis", "Une personne qui hésite sur le fauteuil Orme peut envoyer son lien. Le destinataire retrouve directement la fiche avec les matériaux, les dimensions et le prix, même lors de sa première visite."],
        ["Vérifier le panier", "Les quantités modifient le sous-total à partir de prix en centimes. Le navigateur conserve le panier si le stockage est disponible. Sinon, il reste en mémoire pendant la visite. La commande est simulée, sans paiement ni transmission de données."],
      ],
    },
  },
  jouci: {
    stack: "TypeScript · Canvas · GSAP ScrollTrigger · Lenis · Vite",
    en: {
      title: "Animated product page",
      intro: "Jouci is a fictional juice brand. Scrolling turns a bottle through 360 degrees before visitors compare orange, mojito and grape flavours.",
      sections: [
        ["A turn built from stills", "The bottle is a sequence of pre-rendered images drawn on a canvas. Loading every eighth frame first gives visitors a rough version of the entire turn. The player then fills the gaps in progressively smaller steps."],
        ["When scrolling outruns loading", "If a frame is missing, the player draws the nearest available angle, including across the start and end of the turn. The bottle stays visible even when the visitor scrolls quickly."],
        ["A quieter mobile experience", "Phones use native scrolling and a swipeable flavour lineup. Visitors who prefer reduced motion get a still bottle. The shop lets them compare sizes and adjust quantities, with a demo message at checkout."],
      ],
    },
    fr: {
      title: "Page produit animée",
      intro: "Jouci est une marque fictive de jus. Au fil du défilement, la bouteille tourne à 360° avant de laisser place aux saveurs orange, mojito et raisin.",
      sections: [
        ["Une rotation image par image", "La bouteille prend vie dans un élément canvas à partir d’images précalculées. Le navigateur charge d’abord une image sur huit pour couvrir le tour complet, puis ajoute progressivement les angles intermédiaires."],
        ["Quand le défilement va plus vite", "Si une image manque, le lecteur affiche l’angle disponible le plus proche. Il tient compte du passage de la fin au début de la rotation. La bouteille reste donc visible même en défilant rapidement."],
        ["Choisir une saveur sur mobile", "Sur téléphone, on fait défiler la page normalement et on balaie les saveurs du doigt. La préférence de réduction des animations remplace la rotation par une image fixe. La boutique permet de comparer les formats et simule la commande."],
      ],
    },
  },
  mindcare: {
    stack: "React · TypeScript · React Router · Vite · Tailwind CSS",
    en: {
      title: "Appointment booking app",
      intro: "MindCare is a mental health booking prototype. Patients can find a specialist, choose an available time and manage appointments in a browser demo.",
      sections: [
        ["Finding a specialist", "A visitor might know what they want to discuss without knowing a practitioner’s title. The directory combines a specialty filter with text search across names, professional interests and biographies."],
        ["Seven days of availability", "The calendar builds slots from each specialist’s working days and hours. It excludes past times and existing appointments for either person. A cancelled visit frees the time again."],
        ["Three views of a visit", "Patients review appointments, specialists set availability and administrators manage profiles. The demo simulates sign-in and checkout in the browser. Use fictional details only. It is unsuitable for real patient data."],
      ],
    },
    fr: {
      title: "Prise de rendez-vous en ligne",
      intro: "MindCare est un prototype de réservation en santé mentale. Les patients peuvent trouver un spécialiste, choisir un créneau et gérer leurs rendez-vous.",
      sections: [
        ["Trouver un spécialiste", "Un visiteur peut savoir de quoi il souhaite parler sans connaître le nom de la spécialité. L’annuaire associe un filtre par spécialité à une recherche dans les noms, les domaines de pratique et les biographies."],
        ["Sept jours de disponibilités", "Le calendrier calcule les créneaux à partir des jours et horaires de travail du spécialiste. Il écarte les heures passées et les rendez-vous déjà pris par l’une ou l’autre personne. Une annulation libère le créneau."],
        ["Trois points de vue", "Le patient consulte ses rendez-vous, le spécialiste définit ses horaires et l’administrateur gère les profils. La connexion et le paiement sont simulés dans le navigateur. Utilisez uniquement des informations fictives dans cette démo."],
      ],
    },
  },
};
