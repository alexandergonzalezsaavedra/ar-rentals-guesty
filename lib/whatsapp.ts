// AR Rentals' contact line (same number shown in the footer).
const WHATSAPP_NUMBER = '573115066327';

/** Opens a WhatsApp chat with the team, with a general greeting. */
export const generalWhatsappHref = () =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hola, quiero más información sobre los alojamientos de Vaivén')}`;

/** Opens a WhatsApp chat with the team, asking about a property. */
export const propertyWhatsappHref = (title: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hola, quiero más información sobre ${title}`)}`;
