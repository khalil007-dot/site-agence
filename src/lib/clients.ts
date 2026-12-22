// Clients : nom, logo (blanc sur fond transparent), projet réalisé et adresse du site, dans l'ordre d'affichage
import logoFlash from '../assets/clients/flash-pneus.png';
import logoStreetSapp from '../assets/clients/street-sapp.png';
import logoOmi from '../assets/clients/omi.png';
import logoObrunch from '../assets/clients/obrunch-house.png';
import logoPlombier from '../assets/clients/plombier-urgent.png';
import logoBarber from '../assets/clients/barber-club-ahmed.png';
import logoBhna from '../assets/clients/beauty-has-no-age.png';
import logoLiege from '../assets/clients/liege-plomberie.png';
import logoCit from '../assets/clients/cit-compta.png';
import logoLife from '../assets/clients/life-studio.png';
import logoGlam from '../assets/clients/glam-by-sanjida.png';
import logoLeonidas from '../assets/clients/leonidas-meiser.png';
import logoMarbrerie from '../assets/clients/marbrerie-bruxelles.png';

export const LOGOS = [
  ['C.I.T. Compta', logoCit, 'Site vitrine', 'https://cit-compta.be/'],
  ['Life Studio', logoLife, 'Logo et site avec réservation', 'https://lifestudio.be/'],
  ['Leonidas Meiser', logoLeonidas, 'Campagne Google Ads', ''],
  ['Glam by Sanjida', logoGlam, 'Site et Google Ads', 'https://www.glambysanjida.com/'],
  ['Marbrerie Bruxelles', logoMarbrerie, 'Logo et site vitrine', 'https://marbreriebruxelles.com/'],
  ['Flash Pneus', logoFlash, 'Site et Google Ads', 'https://flashpneus.be/'],
  ['Plombier Urgent', logoPlombier, 'Site et Google Ads', 'https://plombier-urgent-bruxelles.be/'],
  ['Barber Club by Ahmed', logoBarber, 'Site avec réservation', 'https://barberclubbyahmed.com/'],
  ['Beauty Has No Age', logoBhna, 'Site vitrine', 'https://bhna.be/'],
  ['Street Sapp', logoStreetSapp, 'Boutique en ligne', 'https://streetsapp.be/'],
  ['OMI Restaurant', logoOmi, 'Logo et menu', ''],
  ["O'Brunch House", logoObrunch, 'Logo et flyer', ''],
  ['Liège Plomberie', logoLiege, 'Site vitrine', 'https://plombier-urgent-liege.be/'],
] as const;
