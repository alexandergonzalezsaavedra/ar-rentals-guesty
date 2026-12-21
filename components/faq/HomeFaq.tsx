import { IconChevronDown, IconHelpCircle } from '@tabler/icons-react';
import { spaceGrotesk } from '@/lib/fonts';
import { CONTACT } from '@/lib/structuredData';

/**
 * The questions guests ask before booking, answered with facts the site
 * already states (Nosotros, Términos y condiciones). The page turns the same
 * list into an FAQPage block, so what search engines read matches what
 * visitors see.
 */
export const HOME_FAQ: { question: string; answer: string }[] = [
  {
    question: '¿Qué es Vaivén?',
    answer:
      'Vaivén es la marca de cortas estadías de AR Soluciones Inmobiliarias S.A.S.: arrienda por noches apartamentos y lofts amoblados en Santa Marta, Colombia, con reserva directa en línea y atención personalizada antes, durante y después de la estadía. Tiene más de 12 años de experiencia en administración de inmuebles y estatus de Súper Anfitrión.',
  },
  {
    question: '¿Dónde están los alojamientos de Vaivén?',
    answer:
      'En Santa Marta, Colombia, en los sectores de Bello Horizonte, El Rodadero, Gaira, Playa Salguero y Pozos Colorados. Varios están en edificios con piscina y vista al mar.',
  },
  {
    question: '¿Cuántas personas pueden hospedarse?',
    answer:
      'Los lofts y estudios de 1 habitación reciben hasta 4 huéspedes, y los apartamentos de 2 y 3 habitaciones, hasta 6 o 7. Cada alojamiento indica su capacidad máxima, que no puede superarse.',
  },
  {
    question: '¿Cómo reservo un alojamiento?',
    answer:
      'Entra a Alojamiento, elige destino, fechas y número de huéspedes, y verás el precio y la disponibilidad en tiempo real. Pagas en línea con Wompi (tarjetas, PSE, Nequi y otros medios) y la reserva queda confirmada cuando el pago es aprobado.',
  },
  {
    question: '¿Qué incluye la estadía?',
    answer:
      'Cada reserva incluye limpieza profesional del alojamiento, ropa de cama y toallas, amenities, seguro de asistencia para huéspedes y facturación electrónica. Los servicios opcionales, como limpiezas adicionales o traslados, se cobran aparte.',
  },
  {
    question: '¿A qué hora es el check-in y el check-out?',
    answer:
      'Los horarios de ingreso y salida de cada alojamiento aparecen en su ficha y en la confirmación de la reserva. El ingreso anticipado o la salida tardía dependen de la disponibilidad y pueden tener un costo adicional.',
  },
  {
    question: '¿Cómo me comunico con Vaivén?',
    answer: `Por WhatsApp o teléfono al ${CONTACT.phone}, o por correo a ${CONTACT.email}. Nuestra oficina está en la ${CONTACT.street}, Santa Marta.`,
  },
];

const HomeFaq = () => (
  <section
    id='preguntas-frecuentes'
    className='container mx-auto max-w-3xl scroll-mt-28 px-4 py-16 sm:py-24'
  >
    <div className='text-center'>
      <span className='inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary'>
        <IconHelpCircle size={14} />
        Preguntas frecuentes
      </span>
      <h2 className={`${spaceGrotesk.className} mt-5 text-3xl font-bold text-balance text-foreground sm:text-5xl`}>
        ¿Qué debes saber antes de reservar?
      </h2>
    </div>

    {/* Native <details>: the answers are in the HTML (so crawlers read them) and open without JavaScript. */}
    <div className='mt-10 flex flex-col gap-3'>
      {HOME_FAQ.map(({ question, answer }, index) => (
        <details
          key={question}
          open={index === 0}
          className='group rounded-2xl border border-default-200 bg-content1 px-5 shadow-sm dark:border-default-100/20'
        >
          <summary className='flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden'>
            <h3 className='text-base font-semibold text-foreground sm:text-lg'>{question}</h3>
            <IconChevronDown
              size={20}
              className='shrink-0 text-default-400 transition-transform duration-300 group-open:rotate-180'
            />
          </summary>
          <p className='pb-5 text-default-600 leading-relaxed'>{answer}</p>
        </details>
      ))}
    </div>
  </section>
);

export default HomeFaq;
