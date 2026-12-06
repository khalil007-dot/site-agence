// Contenu des pages détaillées de chaque service (/services/<id>).
// Prix, inclus et délais restent dans services.json : ici, ce que le service change pour un commerce.
// Règle : aucun chiffre inventé. Les exemples sont de vrais projets, ou présentés comme des exemples.
import type { ImageMetadata } from 'astro';
import barber from '../assets/projets/barber-club-ahmed.jpg';
import beauty from '../assets/projets/beauty-has-no-age.jpg';
import flash from '../assets/projets/flash-pneus.jpg';
import plombier from '../assets/projets/plombier-urgent-bruxelles.jpg';
import streetsapp from '../assets/projets/streetsapp.jpg';
import obrunchLogo from '../assets/projets/obrunch-house-logo.jpg';
import obrunchFlyer from '../assets/projets/obrunch-house-flyer.jpg';
import omi from '../assets/projets/omi-menu.jpg';

export type Preuve = { img: ImageMetadata; client: string; quoi: string; lien?: string };
export type PageService = {
  seo: string;                       // titre de l'onglet et de Google (sans la marque)
  titre: [string, string, string?];  // H1 : début, mots surlignés, fin
  lead: string;
  mock?: string;                     // maquette CSS quand il n'y a pas de vraie image
  outils: string[];                  // bande qui défile sous le haut de page
  besoin: [string, string][];        // « Vous en avez besoin si… »
  gains: [string, string][];         // avant → après, pour le commerce
  livrables: [string, string][];     // « Ce que vous recevez »
  etapes: [string, string, string][];// [étape, détail, quand]
  erreurs: [string, string][];       // conseils : les erreurs qu'on voit souvent
  faq: [string, string][];
  suite: string[];                   // services à voir ensuite
  preuves: Preuve[];
};

const P = {
  barber: { img: barber, client: 'Barber Club by Ahmed', quoi: 'Site avec réservation en ligne, Schaerbeek', lien: 'https://barberclubbyahmed.com/' },
  beauty: { img: beauty, client: 'Beauty Has No Age', quoi: 'Site d’un institut de beauté', lien: 'https://bhna.be/' },
  flash: { img: flash, client: 'Flash Pneus', quoi: 'Dépannage pneus, appel en un clic', lien: 'https://flashpneus.be/' },
  plombier: { img: plombier, client: 'Plombier Urgent', quoi: 'Une page par commune de Bruxelles', lien: 'https://plombier-urgent-bruxelles.be/' },
  streetsapp: { img: streetsapp, client: 'Street Sapp', quoi: 'Boutique de sportswear et sneakers', lien: 'https://streetsapp.be/' },
  obrunchLogo: { img: obrunchLogo, client: "O'Brunch House", quoi: 'Logo d’un restaurant de brunch' },
  obrunchFlyer: { img: obrunchFlyer, client: "O'Brunch House", quoi: 'Flyer assorti au logo' },
  omi: { img: omi, client: 'OMI Restaurant', quoi: 'Carte du restaurant' },
} satisfies Record<string, Preuve>;

export const PAGES: Record<string, PageService> = {
  'site-vitrine': {
    seo: 'Création de site vitrine à Bruxelles, dès 990 €',
    titre: ['Un site qui fait ', 'appeler vos clients', ', en ligne en 5 jours.'],
    lead: 'Vos clients vous cherchent sur leur téléphone avant de vous appeler. On construit le site qui leur donne envie de le faire : vos services, vos prix, vos photos, et un bouton pour appeler toujours à portée de pouce.',
    outils: ['Pensé pour le téléphone', 'Bouton Appeler', 'WhatsApp', 'Fiche Google', 'Avis clients', 'Carte et horaires', 'Formulaire', 'Chargement rapide'],
    besoin: [
      ['Vous n’avez pas de site', 'Vos clients vous trouvent par le bouche-à-oreille, et ceux qui cherchent sur Google tombent sur un concurrent.'],
      ['Votre site date', 'Il s’affiche mal sur téléphone ou il est lent. Le visiteur repart avant d’avoir lu votre numéro.'],
      ['Vous recevez peu de demandes', 'Le site existe, mais personne n’appelle. Souvent, l’offre n’est pas claire ou le bouton est mal placé.'],
      ['Vous dépendez d’une plateforme', 'Facebook ou un annuaire vous rend visible, mais vos clients ne vous appartiennent pas.'],
    ],
    gains: [
      ['On vous trouve par hasard, quand on vous connaît déjà', 'On vous trouve sur Google en cherchant votre métier dans votre commune'],
      ['Le client hésite et compare trois concurrents', 'Il voit vos prix, vos photos et vos avis, et il appelle'],
      ['Vous répétez au téléphone vos horaires et vos tarifs', 'Les réponses sont sur le site : les appels que vous recevez sont des demandes'],
    ],
    livrables: [
      ['Maquette sur mesure', 'Vous voyez votre page d’accueil avant qu’on construise. Si elle ne vous plaît pas, on la refait sans frais.'],
      ['Textes écrits avec vous', 'On les écrit avec les mots de vos clients, pour qu’ils comprennent en dix secondes ce que vous faites.'],
      ['Pensé d’abord pour le téléphone', 'Boutons Appeler et WhatsApp toujours visibles, pages qui s’ouvrent vite même en 4G.'],
      ['Carte, horaires et avis', 'Les infos que vos clients cherchent avant de se déplacer, au même endroit.'],
      ['Fiche Google remise en ordre', 'Créée ou corrigée, reliée au site, pour apparaître sur la carte quand on vous cherche.'],
      ['Formation d’une heure', 'Vous savez changer un texte, une photo ou un prix vous-même, sans nous appeler.'],
    ],
    etapes: [
      ['Appel de 30 minutes', 'Vous nous parlez de votre activité, de vos clients et de ce qui vous ferait gagner du temps.', 'Jour 0'],
      ['Maquette et textes', 'On vous montre la page d’accueil sur un lien privé. Vous validez, ou on ajuste.', 'Sous 72 h'],
      ['Mise en ligne', 'Le site est construit, testé sur téléphone, relié à Google, puis on vous forme.', '5 jours ouvrables'],
    ],
    erreurs: [
      ['Le numéro caché en bas de page', 'Sur téléphone, le visiteur ne descend pas jusqu’au pied de page. Le bouton Appeler doit rester visible en permanence.'],
      ['« Bienvenue sur notre site » en titre', 'Le titre doit dire ce que vous faites et où : « Plombier à Ixelles, intervention en 1 h ». C’est ce qui retient le visiteur.'],
      ['Pas de prix, même indicatif', 'Sans repère, beaucoup de clients préfèrent appeler un concurrent qui en affiche. Un « à partir de » suffit.'],
    ],
    faq: [
      ['Combien de temps pour avoir mon site ?', 'Cinq jours ouvrables en moyenne après la validation de la maquette. Vous voyez la page d’accueil sous 72 h ouvrées.'],
      ['Que dois-je préparer ?', 'Vos services, vos prix si vous les affichez, et quelques photos. Si vous n’avez pas de textes, on les écrit avec vous pendant l’appel.'],
      ['Pourrai-je modifier le site moi-même ?', 'Oui. Une heure de formation est incluse. Si vous préférez nous envoyer un message, la maintenance s’en occupe.'],
      ['Le site m’appartient-il ?', 'Oui : le nom de domaine, les textes et les photos sont à votre nom. Si vous partez, vous gardez tout.'],
    ],
    suite: ['seo', 'google-ads'],
    preuves: [P.barber, P.flash, P.beauty],
  },

  'e-commerce': {
    seo: 'Création de boutique en ligne en Belgique, dès 1 490 €',
    titre: ['Une boutique qui ', 'vend aussi la nuit', '.'],
    lead: 'Vos clients achètent sur leur téléphone, souvent le soir. On construit une boutique qui leur inspire confiance et se paie en deux clics par Bancontact ou Apple Pay. Vous gérez vos produits, vos stocks et vos commandes au même endroit.',
    mock: 'shop',
    outils: ['Shopify', 'WooCommerce', 'Bancontact', 'Apple Pay', 'Carte bancaire', 'PayPal', 'Livraison', 'Retours', 'Stocks'],
    besoin: [
      ['Vous vendez seulement en magasin', 'Vos ventes s’arrêtent à la fermeture, et vos clients d’ailleurs ne peuvent pas acheter.'],
      ['Vous vendez par messages', 'Instagram et WhatsApp marchent, mais chaque commande vous prend vingt minutes de discussion.'],
      ['Votre boutique actuelle convertit mal', 'Des visites, peu d’achats. Souvent, le paiement est trop long sur téléphone.'],
      ['Vous lancez une marque', 'Vous avez les produits, il vous faut un endroit sérieux où les vendre.'],
    ],
    gains: [
      ['Vous vendez pendant les heures d’ouverture', 'Vous vendez aussi le soir et le dimanche, quand vos clients ont le temps'],
      ['Chaque commande passe par une conversation', 'Le client choisit, paie et reçoit sa confirmation seul'],
      ['Vos clients se limitent à votre quartier', 'Vous livrez dans toute la Belgique'],
    ],
    livrables: [
      ['Boutique sur mesure', 'Shopify ou WooCommerce selon votre budget, avec un design à votre image.'],
      ['Paiements belges', 'Bancontact, carte, Apple Pay et PayPal. L’argent arrive sur votre compte.'],
      ['Achat en deux clics sur téléphone', 'Fiches produit, panier et commande pensés pour un pouce, pas pour une souris.'],
      ['Livraison et retours configurés', 'Tarifs de livraison, retours, CGV et mentions légales en règle.'],
      ['Vos 50 premiers produits importés', 'Vous démarrez avec une boutique remplie, pas une coquille vide.'],
      ['Formation à la gestion', 'Ajouter un produit, suivre une commande, faire une promotion : vous savez tout faire.'],
    ],
    etapes: [
      ['Appel et choix de la plateforme', 'Nombre de produits, budget, façon de livrer : on choisit l’outil qui vous convient.', 'Semaine 0'],
      ['Design et import', 'Maquette validée, puis construction de la boutique et import de vos produits.', 'Semaines 1 et 2'],
      ['Tests et lancement', 'Commandes test, paiements vérifiés, mise en ligne et formation.', 'Semaine 3'],
    ],
    erreurs: [
      ['Obliger à créer un compte', 'Beaucoup d’acheteurs abandonnent quand on leur demande un mot de passe. La commande sans compte doit être possible.'],
      ['Des frais de livraison découverts au dernier moment', 'Affichez-les dès la fiche produit. La surprise au paiement fait fuir.'],
      ['Des photos prises à la volée', 'En ligne, la photo remplace le toucher. Fond net, plusieurs angles, le produit porté ou utilisé.'],
    ],
    faq: [
      ['Shopify ou WooCommerce ?', 'Shopify est plus simple à gérer, avec un abonnement mensuel. WooCommerce coûte moins cher à l’usage mais demande plus d’entretien. On vous conseille selon votre cas.'],
      ['Combien de produits puis-je vendre ?', 'Autant que vous voulez. On importe les 50 premiers, vous ajoutez les suivants en quelques minutes.'],
      ['Quels frais en plus du prix de la boutique ?', 'L’abonnement de la plateforme si vous choisissez Shopify, et les frais de paiement prélevés sur chaque vente. On vous les détaille dans le devis.'],
      ['Puis-je relier mon stock en magasin ?', 'Oui, avec la caisse de Shopify ou une synchronisation. On en parle pendant l’appel.'],
    ],
    suite: ['seo', 'reseaux-sociaux'],
    preuves: [P.streetsapp],
  },

  seo: {
    seo: 'Référencement naturel (SEO) local à Bruxelles',
    titre: ['En haut de Google, ', 'dans votre quartier', '.'],
    lead: 'Quand quelqu’un tape « coiffeur Ixelles » ou « plombier Schaerbeek », il appelle presque toujours un des premiers résultats. On travaille votre site, votre fiche Google et vos avis pour que ce soit vous, commune par commune.',
    mock: 'serp',
    outils: ['Fiche Google Business', 'Mots-clés locaux', 'Pages par commune', 'Avis clients', 'Vitesse du site', 'Articles de blog', 'ChatGPT', 'Perplexity', 'Rapport mensuel'],
    besoin: [
      ['On ne vous trouve pas sur Google', 'Vous apparaissez en page 2 ou pas du tout quand on cherche votre métier.'],
      ['Vos concurrents passent devant', 'Ils ne sont pas meilleurs que vous, mais Google les connaît mieux.'],
      ['Vous payez des annonces chaque mois', 'Dès que vous coupez la publicité, les demandes s’arrêtent.'],
      ['Votre fiche Google est vide', 'Peu de photos, peu d’avis, des horaires faux : elle vous fait perdre des clients.'],
    ],
    gains: [
      ['Les clients qui vous cherchent tombent sur un concurrent', 'Ils vous trouvent, vous, en cherchant votre métier près de chez eux'],
      ['Chaque nouveau client coûte une publicité', 'Les visites arrivent sans payer chaque clic, mois après mois'],
      ['Les IA ne vous citent pas', 'ChatGPT et Google vous proposent quand on leur demande un bon professionnel près de chez soi'],
    ],
    livrables: [
      ['Audit de départ', 'Où vous apparaissez aujourd’hui, ce qui vous freine, et ce que font vos concurrents.'],
      ['Les mots de vos clients', 'La liste des recherches qui amènent des clients, commune par commune.'],
      ['Pages et fiche Google optimisées', 'Titres, textes, photos, catégories, horaires et réponses aux avis.'],
      ['Visibilité dans les IA', 'Votre site structuré pour être cité par ChatGPT, Perplexity et les réponses de Google.'],
      ['Deux articles par mois', 'Écrits sur les questions que vos clients se posent, pour attirer de nouvelles recherches.'],
      ['Rapport mensuel clair', 'Vos positions, vos visites et vos appels, avec ce qu’on fait le mois suivant.'],
    ],
    etapes: [
      ['Audit et mots-clés', 'On mesure votre point de départ et on choisit les recherches à viser.', 'Mois 1'],
      ['Optimisation', 'Site, fiche Google, pages par commune et premiers articles.', 'Mois 1 à 3'],
      ['Montée en puissance', 'Articles, avis, liens locaux, et ajustements chaque mois selon les résultats.', 'Dès le mois 3'],
    ],
    erreurs: [
      ['Une seule page pour toute la ville', 'Google classe par quartier. Une page par commune que vous servez vous rend visible là où vos clients cherchent.'],
      ['Ne jamais demander d’avis', 'Le nombre et la fraîcheur des avis comptent pour apparaître sur la carte. Un lien envoyé après chaque prestation suffit.'],
      ['Des horaires et un numéro différents partout', 'Si votre fiche, votre site et vos annuaires ne disent pas la même chose, Google vous fait moins confiance.'],
    ],
    faq: [
      ['Combien de temps avant de voir des résultats ?', 'Les premiers effets arrivent en 2 à 4 mois. Le référencement est lent à démarrer, mais il continue d’amener des clients sans payer chaque visite.'],
      ['Pourquoi 3 mois d’engagement ?', 'C’est le temps qu’il faut à Google pour prendre en compte le travail. Ensuite, vous arrêtez avec un mois de préavis.'],
      ['Pouvez-vous garantir la première place ?', 'Non, personne ne le peut honnêtement. On s’engage sur le travail fait chaque mois et on vous montre l’évolution de vos positions.'],
      ['Faut-il un nouveau site ?', 'Pas toujours. On commence par un audit : si votre site actuel tient la route, on travaille dessus.'],
    ],
    suite: ['google-ads', 'site-vitrine'],
    preuves: [P.plombier],
  },

  'google-ads': {
    seo: 'Publicité Google Ads à Bruxelles : des appels dès la première semaine',
    titre: ['Des appels ', 'dès la première semaine', '.'],
    lead: 'Le référencement prend des mois. Google Ads vous place en haut des résultats dès que la campagne démarre, sur votre métier et votre zone seulement. Vous ne payez que les clics, et on compte chaque appel pour savoir ce que vous coûte un client.',
    mock: 'serp',
    outils: ['Réseau de recherche', 'Mots-clés locaux', 'Suivi des appels', 'Suivi des formulaires', 'Exclusions', 'Pages d’arrivée', 'Rapport mensuel'],
    besoin: [
      ['Il vous faut des clients maintenant', 'Une ouverture, une saison chargée, un creux à remplir : vous ne pouvez pas attendre six mois.'],
      ['Vous lancez un nouveau service', 'Vous voulez savoir vite s’il y a de la demande dans votre zone.'],
      ['Vous avez déjà essayé seul', 'Vous avez dépensé sans savoir ce que ça rapportait, ou payé des clics inutiles.'],
      ['Votre métier est très concurrentiel', 'Les premières places naturelles sont prises : la publicité vous fait passer devant.'],
    ],
    gains: [
      ['Vous attendez que le téléphone sonne', 'Vous apparaissez en haut de Google dès cette semaine'],
      ['Vous ne savez pas ce que vous rapporte la publicité', 'Vous savez combien coûte une demande, chaque mois'],
      ['Vos annonces s’affichent pour n’importe quelle recherche', 'Elles ne s’affichent que pour votre métier, dans vos communes'],
    ],
    livrables: [
      ['Campagne construite pour votre zone', 'Mots-clés de votre métier, communes visées, horaires de diffusion.'],
      ['Annonces rédigées', 'Plusieurs versions testées pour garder celles qui font appeler.'],
      ['Suivi des appels et des formulaires', 'Chaque demande est comptée : vous savez ce qui marche.'],
      ['Exclusions chaque semaine', 'On retire les recherches qui coûtent sans rapporter (« gratuit », « formation », « emploi »…).'],
      ['Page d’arrivée vérifiée', 'Le visiteur arrive sur une page qui donne envie d’appeler, pas sur un menu.'],
      ['Rapport mensuel', 'Dépense, nombre de demandes, coût par demande et nos conseils.'],
    ],
    etapes: [
      ['Appel et budget', 'Votre zone, vos services rentables et le budget que vous fixez.', 'Jour 0'],
      ['Création et suivi', 'Campagne, annonces, suivi des appels, vérification de la page.', 'Semaine 1'],
      ['Optimisation', 'Ajustements chaque semaine, rapport chaque mois.', 'Chaque semaine'],
    ],
    erreurs: [
      ['Envoyer les visiteurs sur la page d’accueil', 'Le visiteur cherchait un service précis. Il doit arriver sur une page qui en parle, avec un bouton pour appeler.'],
      ['Ne pas compter les appels', 'Sans suivi, Google ne sait pas quelles annonces font appeler, et vous non plus. On le règle avant de dépenser un euro.'],
      ['Cibler toute la Belgique', 'Un artisan qui intervient à Bruxelles paie des clics venus de Liège. On cible vos communes et un rayon autour.'],
    ],
    faq: [
      ['Le budget publicitaire est-il compris ?', 'Non. Le prix couvre la création et le suivi. Le budget versé à Google est payé directement par vous, et vous fixez son plafond.'],
      ['Quel budget prévoir ?', 'Ça dépend de votre métier et de votre zone. Pendant l’appel, on regarde le prix des clics dans votre secteur et on vous propose un budget de départ raisonnable.'],
      ['Combien de temps avant les premiers appels ?', 'Dès que la campagne est validée par Google, en général la première semaine.'],
      ['Puis-je arrêter quand je veux ?', 'Oui. Vous gardez le compte Google Ads, il est à votre nom.'],
    ],
    suite: ['seo', 'site-vitrine'],
    preuves: [P.plombier],
  },

  'reseaux-sociaux': {
    seo: 'Gestion des réseaux sociaux pour commerces à Bruxelles',
    titre: ['Présent chaque semaine, ', 'sans y passer vos soirées', '.'],
    lead: 'Avant de venir chez vous, beaucoup de clients regardent votre Instagram. Un compte vide ou abandonné les fait hésiter. On publie pour vous chaque semaine, à vos couleurs, et on répond aux commentaires.',
    outils: ['Instagram', 'Facebook', 'TikTok', 'Reels', 'Carrousels', 'Stories', 'Calendrier mensuel', 'Statistiques'],
    besoin: [
      ['Votre dernier post date de plusieurs mois', 'Le client qui tombe dessus se demande si vous êtes encore ouvert.'],
      ['Vous publiez quand vous avez le temps', 'Donc rarement, et sans savoir ce qui marche.'],
      ['Vos concurrents ont un compte soigné', 'À service égal, le client choisit celui qui a l’air le plus pro.'],
      ['Vous ne savez pas quoi poster', 'Vous avez de belles choses à montrer, mais pas d’idées ni de méthode.'],
    ],
    gains: [
      ['Un compte qui fait douter', 'Un compte vivant qui rassure avant la première visite'],
      ['Vos soirées passées sur Canva', 'Vous validez le calendrier une fois par mois, c’est tout'],
      ['Des publications au hasard', 'Des sujets choisis selon ce qui fait réagir vos clients'],
    ],
    livrables: [
      ['Calendrier mensuel', 'Douze publications prévues, que vous validez avant le début du mois.'],
      ['Visuels et textes à vos couleurs', 'Reels, carrousels et posts cohérents avec votre image.'],
      ['Publication sur deux réseaux', 'Instagram, Facebook ou TikTok, selon où se trouvent vos clients.'],
      ['Réponses aux commentaires', 'Personne ne reste sans réponse, même le week-end.'],
      ['Statistiques mensuelles', 'Ce qui a marché, ce qu’on change le mois suivant.'],
      ['Conseils pour vos stories', 'Ce que vous pouvez filmer vous-même en trente secondes au quotidien.'],
    ],
    etapes: [
      ['Audit et ligne éditoriale', 'Votre compte, vos concurrents, le ton et les sujets qui vous ressemblent.', 'Semaine 1'],
      ['Premier calendrier', 'On prépare le mois, vous validez, on publie.', 'Semaine 2'],
      ['Chaque mois', 'Nouveau calendrier, statistiques et ajustements.', 'Mois 2 et +'],
    ],
    erreurs: [
      ['Ne poster que des promotions', 'Un compte qui ne fait que vendre lasse. Montrez les coulisses, l’équipe, les avant/après : c’est ce qui crée l’envie.'],
      ['Être partout à la fois', 'Mieux vaut deux réseaux bien tenus que quatre abandonnés. On choisit ceux où sont vos clients.'],
      ['Oublier l’adresse et le lien de réservation', 'La bio doit dire où vous êtes et comment réserver. C’est souvent la première chose qu’on regarde.'],
    ],
    faq: [
      ['Dois-je fournir les photos ?', 'Quelques photos ou vidéos de votre quotidien aident beaucoup. Pour des contenus plus travaillés, ajoutez le service Photo et vidéo.'],
      ['Combien de publications par mois ?', 'Douze, sur deux réseaux au choix. On peut en faire plus sur devis.'],
      ['Puis-je valider avant publication ?', 'Oui, chaque calendrier est validé par vous avant le début du mois.'],
      ['Gérez-vous la publicité Instagram ?', 'Oui, sur devis : vous fixez le budget versé à Meta, on crée et on suit les campagnes.'],
    ],
    suite: ['contenu', 'logo'],
    preuves: [P.obrunchFlyer],
  },

  contenu: {
    seo: 'Création de contenu photo et vidéo pour commerces à Bruxelles',
    titre: ['Des images qui donnent ', 'envie de venir', '.'],
    lead: 'Vos clients choisissent avec les yeux : la photo d’un plat, d’une coupe, d’un chantier fini. On vient dans votre commerce, on filme et on photographie, et vous repartez avec des contenus prêts pour votre site, votre fiche Google et vos réseaux.',
    outils: ['Reels', 'TikTok', 'Photos produits', 'Portraits d’équipe', 'Avant / après', 'Sous-titres', 'Format vertical', 'Fiche Google'],
    besoin: [
      ['Vos photos sont prises au téléphone, à la va-vite', 'Elles ne rendent pas justice à votre travail.'],
      ['Vos Reels ne décollent pas', 'Vous filmez, mais le montage et le rythme ne retiennent pas l’attention.'],
      ['Votre site et votre fiche Google manquent d’images', 'Le client ne voit pas l’intérieur, l’équipe ou le résultat.'],
      ['Vous ouvrez ou vous rénovez', 'C’est le moment de montrer le nouveau lieu.'],
    ],
    gains: [
      ['Des photos qui ne montrent pas votre vrai niveau', 'Des images à la hauteur de ce que vous faites'],
      ['Un contenu par mois, quand vous y pensez', 'Une réserve de contenus pour plusieurs semaines'],
      ['Le client imagine mal le lieu', 'Il le voit, et il sait à quoi s’attendre en venant'],
    ],
    livrables: [
      ['Liste de plans préparée avec vous', 'On sait ce qu’on vient chercher : produits, gestes, équipe, ambiance.'],
      ['Tournage dans votre commerce', 'Photo et vidéo, à l’heure qui vous dérange le moins.'],
      ['Reels et TikTok montés', 'Format vertical, rythme court, sous-titres pour ceux qui regardent sans le son.'],
      ['Photos retouchées', 'Lumière et couleurs corrigées, aux bons formats pour le site, Google et les réseaux.'],
      ['Légendes prêtes à publier', 'Un texte pour chaque contenu, avec l’appel à l’action qui va avec.'],
      ['Fichiers à vous', 'Vous gardez tout et vous l’utilisez où vous voulez.'],
    ],
    etapes: [
      ['Brief', 'Ce que vous voulez montrer, à qui, et pour quels réseaux.', 'Avant le tournage'],
      ['Tournage', 'Dans votre commerce, sans arrêter votre activité.', 'Jour J'],
      ['Livraison', 'Photos retouchées et vidéos montées, prêtes à publier.', 'Après le montage'],
    ],
    erreurs: [
      ['Filmer à l’horizontale', 'Instagram, TikTok et les stories se regardent à la verticale. Une vidéo horizontale y paraît minuscule.'],
      ['Commencer lentement', 'Les premières secondes décident si on regarde la suite. On ouvre sur le geste ou le résultat, pas sur un logo.'],
      ['Oublier la fiche Google', 'Les photos récentes de votre fiche jouent sur la décision de venir. Chaque tournage doit l’alimenter.'],
    ],
    faq: [
      ['Combien coûte un tournage ?', 'Ça dépend du nombre de contenus et du temps sur place. Dites-nous ce qu’il vous faut, on vous envoie un devis ferme.'],
      ['Faut-il fermer le commerce ?', 'Non. On s’organise pour tourner aux heures calmes, ou avec vos clients d’accord.'],
      ['Et si je veux publier moi-même ?', 'Vous recevez tous les fichiers et les légendes. Vous pouvez aussi confier la publication au service Réseaux sociaux.'],
      ['Faites-vous des tournages réguliers ?', 'Oui, chaque mois si vous voulez une réserve de contenus constante. On en parle pendant l’appel.'],
    ],
    suite: ['reseaux-sociaux', 'site-vitrine'],
    preuves: [P.omi, P.obrunchFlyer],
  },

  'strategie-marque': {
    seo: 'Stratégie de marque et positionnement pour commerces et indépendants',
    titre: ['Qu’on vous choisisse, ', 'vous, et pas un autre', '.'],
    lead: 'Si vous dites la même chose que vos concurrents, le client compare les prix. On vous aide à trouver ce qui vous rend différent, à qui vous parler, et comment le dire, pour que votre site, votre logo et vos réseaux racontent tous la même histoire.',
    outils: ['Positionnement', 'Clients idéaux', 'Analyse des concurrents', 'Promesse', 'Ton de voix', 'Messages clés', 'Phrase d’accroche'],
    besoin: [
      ['Vous vous lancez', 'Vous voulez démarrer avec une base claire plutôt que de tout refaire dans un an.'],
      ['On vous compare uniquement sur le prix', 'Vos clients ne voient pas ce que vous faites de mieux.'],
      ['Votre activité a changé', 'Vos services ont évolué, votre image raconte encore l’ancienne version.'],
      ['Vous peinez à vous présenter', 'Vous n’arrivez pas à dire en une phrase pourquoi on devrait vous appeler.'],
    ],
    gains: [
      ['Vous ressemblez à vos concurrents', 'Le client comprend en une phrase pourquoi vous'],
      ['Chaque support dit autre chose', 'Site, logo, réseaux et cartes de visite racontent la même histoire'],
      ['Vous attirez des clients qui négocient tout', 'Vous attirez ceux qui cherchent ce que vous faites de mieux'],
    ],
    livrables: [
      ['Atelier de découverte', 'Votre histoire, vos clients, ce qu’ils vous disent quand ils sont contents.'],
      ['Analyse de trois concurrents', 'Ce qu’ils promettent, leurs prix, et la place qu’ils laissent libre.'],
      ['Positionnement en une phrase', 'Ce qui vous rend différent, dit simplement.'],
      ['Portrait de vos clients idéaux', 'Qui ils sont, ce qu’ils cherchent, ce qui les fait hésiter.'],
      ['Ton et messages clés', 'Comment vous parlez, et les trois idées à répéter partout.'],
      ['Guide de marque', 'Un document court, utilisable par vous, votre équipe et vos prestataires.'],
    ],
    etapes: [
      ['Atelier', 'On vous écoute, vous et parfois vos clients.', 'Semaine 1'],
      ['Analyse et propositions', 'Concurrents, positionnement, messages.', 'Semaine 2'],
      ['Restitution', 'On vous présente le guide et on l’ajuste avec vous.', 'Semaine 3'],
    ],
    erreurs: [
      ['Vouloir parler à tout le monde', 'Un message pour tous ne touche personne. Viser un client précis vous en amène plus, pas moins.'],
      ['Commencer par le logo', 'Le logo traduit une idée. Sans savoir ce que vous voulez dire, on choisit des couleurs au hasard.'],
      ['« Qualité, sérieux, passion »', 'Tout le monde le dit. Une preuve concrète (délai, garantie, spécialité) marque bien plus.'],
    ],
    faq: [
      ['Est-ce utile pour un petit commerce ?', 'Oui, et c’est souvent là que ça change le plus : quelques phrases claires suffisent à vous démarquer dans votre quartier.'],
      ['Combien ça coûte ?', 'Le prix dépend de l’ampleur de l’atelier et du guide. On vous envoie un devis ferme après un premier appel.'],
      ['Faut-il le faire avant le site ?', 'C’est l’idéal. Le site, le logo et les réseaux se construisent ensuite plus vite, sur une base solide.'],
      ['Et après ?', 'On peut enchaîner avec le logo et le site, ou vous laisser le guide pour vos prestataires.'],
    ],
    suite: ['logo', 'site-vitrine'],
    preuves: [],
  },

  logo: {
    seo: 'Création de logo et identité visuelle à Bruxelles, dès 290 €',
    titre: ['Une image qu’on ', 'reconnaît', ' et qui inspire confiance.'],
    lead: 'Votre logo est sur votre devanture, vos cartes, votre site et votre camionnette. S’il fait amateur, le client imagine que votre travail l’est aussi. On crée une image simple, reconnaissable, qui fonctionne partout.',
    mock: 'logos',
    outils: ['3 pistes', 'Couleur et noir et blanc', 'Version horizontale', 'Icône', 'SVG', 'PDF', 'PNG', 'Mini charte', 'Cartes de visite'],
    besoin: [
      ['Vous vous lancez', 'Il vous faut une image pro dès le premier jour, avant le site et les cartes.'],
      ['Votre logo a été fait à la va-vite', 'Il est illisible en petit, ou il ne ressemble plus à ce que vous êtes devenu.'],
      ['Vous n’avez que des fichiers flous', 'Impossible d’imprimer une enseigne ou un flocage correct.'],
      ['Vos supports ne se ressemblent pas', 'Chaque flyer a ses couleurs, et personne ne vous reconnaît.'],
    ],
    gains: [
      ['On vous prend pour un amateur', 'Vous inspirez confiance au premier regard'],
      ['Un logo illisible sur un téléphone', 'Un logo net partout, de l’icône Instagram à l’enseigne'],
      ['Chaque support à ses couleurs', 'Une image cohérente qu’on reconnaît'],
    ],
    livrables: [
      ['Trois pistes créatives', 'Trois directions différentes, puis deux allers-retours sur celle choisie.'],
      ['Toutes les versions', 'Couleur, noir et blanc, horizontale et icône pour les réseaux.'],
      ['Fichiers pour l’impression et le web', 'SVG, PDF et PNG : votre imprimeur a tout ce qu’il faut.'],
      ['Mini charte', 'Couleurs, typographies et règles d’usage, sur une page.'],
      ['Cartes de visite', 'Prêtes à imprimer, assorties au logo.'],
      ['Fichiers à vous', 'Vous en êtes propriétaire, sans limite d’usage.'],
    ],
    etapes: [
      ['Brief', 'Votre métier, vos clients, ce que vous aimez et ce que vous ne voulez pas.', 'Jour 0'],
      ['Trois pistes', 'On vous présente trois directions, vous en choisissez une.', 'Quelques jours'],
      ['Finalisation', 'Deux allers-retours, puis tous les fichiers et la charte.', '1 semaine'],
    ],
    erreurs: [
      ['Trop de détails', 'Un logo doit rester lisible en tout petit, sur un téléphone ou un stylo. Les détails fins disparaissent.'],
      ['Choisir une police à la mode', 'Elle date vite. Une typographie sobre vieillit mieux et se lit partout.'],
      ['Ne garder qu’un fichier JPG', 'Il devient flou à l’impression. Exigez toujours un fichier vectoriel (SVG ou PDF).'],
    ],
    faq: [
      ['Et si aucune piste ne me plaît ?', 'On en parle et on repart avec ce que vous avez aimé dans chacune. Le but est que vous soyez fier de votre logo.'],
      ['Puis-je déposer mon logo ?', 'Oui, vous en êtes propriétaire. On vous explique comment le protéger si vous le souhaitez.'],
      ['Faites-vous aussi les flyers et menus ?', 'Oui, sur devis : flyers, menus, enseignes, flocage. Voyez nos réalisations pour O’Brunch House et OMI Restaurant.'],
      ['Combien de temps ?', 'Une semaine en moyenne, selon la rapidité de vos retours.'],
    ],
    suite: ['strategie-marque', 'site-vitrine'],
    preuves: [P.obrunchLogo, P.omi, P.obrunchFlyer],
  },

  maintenance: {
    seo: 'Maintenance et hébergement de site internet, sans engagement',
    titre: ['Un message, ', 'et c’est modifié', '.'],
    lead: 'Un prix à changer, une photo à ajouter, un horaire de vacances : vous nous écrivez, on s’en occupe. Pendant ce temps, on garde votre site rapide, sauvegardé et à jour, et on est prévenus avant vous s’il tombe.',
    mock: 'uptime',
    outils: ['Hébergement rapide', 'Nom de domaine', 'Certificat de sécurité', 'E-mail pro', 'Sauvegarde quotidienne', 'Mises à jour', 'Surveillance', '1 h de modifications'],
    besoin: [
      ['Vous n’avez pas le temps', 'Modifier votre site vous-même passe toujours après le reste.'],
      ['Votre site affiche de vieilles infos', 'Anciens prix, horaires faux : le client se déplace pour rien et vous en veut.'],
      ['Vous craignez la panne', 'Un site en panne ou piraté, ce sont des clients perdus sans que vous le sachiez.'],
      ['Vous voulez une adresse e-mail pro', 'contact@votrecommerce.be inspire plus confiance qu’une adresse Gmail.'],
    ],
    gains: [
      ['Des infos périmées sur votre site', 'Un site toujours juste, modifié sur simple message'],
      ['Une panne découverte par un client', 'Une panne repérée et réglée par nous'],
      ['Des factures d’hébergement, de domaine et d’e-mail', 'Un seul prix par mois, tout compris'],
    ],
    livrables: [
      ['Hébergement rapide', 'Votre site s’ouvre vite, même sur un téléphone en 4G.'],
      ['Domaine et sécurité', 'Nom de domaine et certificat de sécurité renouvelés sans que vous y pensiez.'],
      ['Adresse e-mail pro', 'Une adresse à votre nom, qui fonctionne sur votre téléphone.'],
      ['Sauvegarde chaque jour', 'Si quelque chose casse, on revient à la veille.'],
      ['1 h de modifications par mois', 'Traitées sous 2 jours ouvrables, sur simple message.'],
      ['Surveillance', 'On est prévenus si le site tombe, et on intervient.'],
    ],
    etapes: [
      ['Mise en place', 'On reprend l’hébergement, le domaine et l’e-mail.', 'Semaine 1'],
      ['Chaque jour', 'Sauvegarde, surveillance et mises à jour de sécurité.', 'En continu'],
      ['Quand vous écrivez', 'Votre demande est traitée sous 2 jours ouvrables.', 'Réponse sous 24 h'],
    ],
    erreurs: [
      ['Laisser le domaine au nom d’un ancien prestataire', 'S’il disparaît, votre site et vos e-mails aussi. Le domaine doit être à votre nom.'],
      ['Ne jamais faire de sauvegarde', 'Une erreur de manipulation ou un piratage peut tout effacer. Une sauvegarde quotidienne coûte moins qu’une semaine sans site.'],
      ['Oublier les horaires de congés', 'Un client qui trouve porte close malgré le site laisse souvent un mauvais avis.'],
    ],
    faq: [
      ['Y a-t-il un engagement ?', 'Non. Vous arrêtez quand vous voulez, et on vous transmet tout.'],
      ['Et si j’ai besoin de plus d’une heure ?', 'On vous prévient avant et on vous envoie un prix. Rien n’est facturé sans votre accord.'],
      ['Mon site n’a pas été fait par vous. Est-ce possible ?', 'Souvent, oui. On regarde d’abord comment il est construit, puis on vous dit si on peut le reprendre.'],
      ['Comment demander une modification ?', 'Par WhatsApp, e-mail ou téléphone. Vous parlez à ceux qui ont construit le site.'],
    ],
    suite: ['seo', 'coaching'],
    preuves: [P.flash],
  },

  coaching: {
    seo: 'Coaching digital : apprendre à gérer ses réseaux et sa fiche Google',
    titre: ['Gérez vos réseaux vous-même, ', 'avec une méthode', '.'],
    lead: 'Vous préférez garder la main, et c’est souvent une bonne idée : personne ne parle de votre commerce mieux que vous. On vous apprend quoi publier, quand, et comment, avec un plan sur 90 jours adapté au temps que vous avez vraiment.',
    outils: ['Instagram', 'TikTok', 'Fiche Google', 'Canva', 'Planification', 'Idées de contenus', 'Plan 90 jours', 'Statistiques'],
    besoin: [
      ['Vous publiez sans savoir ce qui marche', 'Des posts au feeling, sans résultat visible.'],
      ['Vous manquez d’idées', 'Vous ouvrez Instagram et vous ne savez pas quoi montrer.'],
      ['Vous n’avez pas le budget pour déléguer', 'Mais vous pouvez donner une heure par semaine.'],
      ['Votre fiche Google est à l’abandon', 'Vous ne savez pas comment l’alimenter ni demander des avis.'],
    ],
    gains: [
      ['Vous publiez au hasard', 'Vous suivez un plan clair, semaine par semaine'],
      ['Une heure perdue à chercher quoi poster', 'Une banque d’idées et des modèles prêts'],
      ['Vous dépendez d’un prestataire', 'Vous savez faire, et vous gardez la main'],
    ],
    livrables: [
      ['Audit de vos comptes', 'Réseaux et fiche Google : ce qui marche, ce qui freine.'],
      ['Plan d’action sur 90 jours', 'Quoi faire chaque semaine, selon votre temps disponible.'],
      ['Calendrier et idées', 'Des sujets adaptés à votre métier pour les semaines à venir.'],
      ['Prise en main des outils', 'Canva, un outil de planification et les statistiques.'],
      ['Méthode pour les avis Google', 'Comment les demander et y répondre.'],
      ['Suivi par WhatsApp', 'Vos questions après la séance, pour ne pas rester bloqué.'],
    ],
    etapes: [
      ['Audit', 'On regarde vos comptes avant la séance.', 'Avant'],
      ['Séance', 'En visio ou chez vous : stratégie, outils, plan.', 'Jour J'],
      ['Suivi', 'Vos questions par WhatsApp pendant que vous appliquez.', 'Après la séance'],
    ],
    erreurs: [
      ['Copier les grands comptes', 'Ce qui marche pour une marque nationale ne marche pas forcément pour un commerce de quartier. Parlez à vos clients, pas à tout le monde.'],
      ['Regarder les abonnés plutôt que les messages', 'Un compte de 500 abonnés qui reçoit des demandes vaut mieux qu’un compte de 5 000 qui n’en reçoit pas.'],
      ['Arrêter après trois semaines', 'Les résultats viennent de la régularité. Un rythme tenable, même modeste, bat un sprint suivi d’un silence.'],
    ],
    faq: [
      ['Faut-il être à l’aise avec le digital ?', 'Non. On part de votre niveau, et on vous montre seulement les outils utiles.'],
      ['Combien de temps par semaine devrai-je y passer ?', 'Le plan est construit selon votre temps réel. Une heure par semaine suffit pour commencer.'],
      ['Combien ça coûte ?', 'Ça dépend du format (une séance ou un accompagnement sur plusieurs semaines). On vous envoie un devis après un premier échange.'],
      ['Et si je veux déléguer ensuite ?', 'Vous pourrez passer au service Réseaux sociaux à tout moment, avec une base déjà en place.'],
    ],
    suite: ['reseaux-sociaux', 'contenu'],
    preuves: [],
  },
};
