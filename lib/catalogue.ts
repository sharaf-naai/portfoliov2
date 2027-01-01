import { existsSync } from "node:fs";
import { projects } from "./content";
import { exhibits, type Photo, type Project } from "./exhibits";

export function catalogue(fr: boolean): Project[] {
  const design = fr ? "Design web / Développement" : "Web Design / Development";
  const app = fr ? "Conception UX / Développement d’application" : "UX Design / Application Development";

  function demo(order: number, slug: keyof typeof projects, industry: string, description: string,
    disciplines: string, fallback: Photo, captions: [string, string, string], screens: Photo[] = []): Project {
    const { title, image, href } = projects[slug];
    // Resolve each campaign photograph independently at build time.
    const [cover, ...details] = ["cover", "detail-01", "detail-02"].map((name, i): Photo | null => {
      const src = `/images/works/${slug}/${name}.webp`;
      return existsSync("public" + src) ? [src, captions[i]] : null;
    });
    const [src, alt, focalPoint] = cover ?? fallback;
    return {
      slug, title, order, industry, description, disciplines, website: href,
      status: "concept", featured: false, cover: src, alt, focalPoint,
      studies: details.filter(photo => photo !== null),
      screens: [[image, fr ? "Page d’accueil de " + title : title + " website overview"], ...screens],
    };
  }

  return [
    ...exhibits(fr).map(item => ({
      ...item,
      industry: ({
        aurelle: fr ? "Parfumerie de luxe" : "Luxury fragrance",
        varenne: fr ? "Architecture et immobilier" : "Architecture and property",
        orves: fr ? "Haute horlogerie" : "Luxury watchmaking",
      })[item.slug] ?? item.industry,
    })),
    demo(4, "studio-vale", fr ? "Photographie de mode" : "Fashion photography",
      fr ? "Les portraits alternent avec les séries de mode pour guider les modèles dans le choix d’une séance."
        : "Close portraits alternate with fashion stories, helping models choose a session for their portfolio.", design,
      ["/editorial/beauty.webp", fr ? "Portrait en noir et blanc, visage tourné vers la lumière" : "Monochrome portrait with the face turned towards the light", "50% 40%"],
      fr ? ["Silhouette noire sur fond ivoire", "Portrait serré en noir et blanc", "Plateau photo éclairé par le soleil"]
        : ["Black tailoring against an ivory backdrop", "Close portrait in black and white", "Sunlit photography studio"]),
    demo(5, "thornfield-woods", fr ? "Immobilier résidentiel en forêt" : "Woodland homes",
      fr ? "Un plan interactif situe chaque maison parmi les pins. Les acheteurs peuvent comparer les parcelles avant de réserver une visite."
        : "An interactive plan places each home among the pines so buyers can compare plots before booking a visit.", design,
      ["/editorial/woods.webp", fr ? "Maison en bois au milieu des pins" : "Timber house among pine trees"],
      fr ? ["Vue aérienne d’une maison dans la pinède", "Sentier entre les pins", "Salon en bois ouvert sur la forêt"]
        : ["Timber home seen from above the pines", "Path through the pines", "Timber living room overlooking the forest"]),
    demo(6, "clientos", fr ? "CRM et gestion d’agence" : "Agency management & CRM",
      fr ? "Dans cet espace de démonstration, l’équipe suit un prospect jusqu’à la création de sa fiche client, sans ressaisir ses coordonnées."
        : "A demo workspace lets an agency turn a lead into a client record without entering the same details twice.", app,
      ["/approach/creation.webp", fr ? "Mains sur un clavier dans la pénombre" : "Hands at a keyboard in low light"],
      fr ? ["Modules en verre et aluminium reliés entre eux", "Vue éclatée des modules", "Verre vert et métal brossé"]
        : ["Interlocking glass and aluminium modules", "Exploded view of modular components", "Green glass against brushed metal"],
      [["/editorial/tasks.webp", fr ? "Liste des tâches dans ClientOS" : "ClientOS task list"]]),
    demo(7, "vesper", fr ? "Mobilier et décoration" : "Furniture & interiors",
      fr ? "La visite commence par une pièce de la maison et se poursuit jusqu’au détail du bois. Chaque fiche se partage sur WhatsApp."
        : "Shoppers move from a furnished room to the grain of a single piece, then share its product page on WhatsApp.", design,
      ["/editorial/vesper.webp", fr ? "Canapé incurvé sous la lumière d’une applique" : "Curved sofa in warm lamplight", "50% 78%"],
      fr ? ["Canapé ivoire devant des boiseries sombres", "Détail du tissu et du bois", "Lampadaire dans un salon au crépuscule"]
        : ["Ivory sofa against dark panelling", "Upholstery and timber detail", "Floor lamp in a living room at dusk"],
      [["/work/vesper-product.webp", fr ? "Fiche produit Vesper" : "Vesper product page"]]),
    demo(8, "jouci", fr ? "Jus pressés à froid" : "Cold-pressed juice",
      fr ? "La bouteille reste au centre de la composition. La couleur change au passage d’une saveur à l’autre, de l’orange au raisin."
        : "The bottle anchors the page as the palette shifts from one flavour to the next, from orange to grape.", design,
      ["/editorial/orange.webp", fr ? "Bouteille de jus d’orange Jouci" : "Jouci orange juice bottle"],
      fr ? ["Bouteille de jus entourée de tranches d’orange", "Pulpe d’orange à contre-jour", "Trois jus, mojito, orange et raisin"]
        : ["Juice bottle surrounded by orange slices", "Backlit citrus pulp", "Mojito, orange and grape juices"],
      [["/work/jouci-flavours.webp", fr ? "Sélection des saveurs Jouci" : "Jouci flavour selection"]]),
    demo(9, "mindcare", fr ? "Santé mentale et prise de rendez-vous" : "Mental health & appointment booking",
      fr ? "Le parcours de réservation réunit le profil du spécialiste et ses disponibilités pour faciliter le choix d’un créneau."
        : "The booking flow brings specialist profiles and available times together so patients can choose a suitable appointment.", app,
      ["/editorial/care.webp", fr ? "Médecin en blouse blanche" : "Doctor wearing a white coat", "50% 20%"],
      fr ? ["Portrait dans une pièce bleu pâle", "Formes en verre bleu translucide", "Cabinet de consultation baigné de lumière"]
        : ["Portrait in a pale blue room", "Translucent blue glass forms", "Daylit consultation room"]),
  ].sort((a, b) => a.order - b.order);
}
