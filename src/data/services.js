import coloracionImg from '../assets/coloracion.webp'
import cortesImg from '../assets/cortes.webp'
import peinadosImg from '../assets/peinados.webp'
import tratamientoImg from '../assets/tratamiento.webp'

export const services = [
  {
    id: 'cortes',
    title: 'Cortes',
    description:
      'Diseños personalizados según tu rostro para lograr movimiento, frescura y un acabado natural.',
    image: cortesImg,
    alt: 'Servicio de corte de cabello en Victoria',
  },
  {
    id: 'coloracion',
    title: 'Coloración',
    description:
      'Balayage, babylights y tonos naturales pensados para iluminar tu cabello cuidando su brillo y salud.',
    image: coloracionImg,
    alt: 'Servicio de coloración capilar en Victoria',
  },
  {
    id: 'tratamientos',
    title: 'Tratamientos',
    description:
      'Hidratación profunda, nutrición y reparación intensiva para devolverle suavidad y fuerza a tu fibra capilar.',
    image: tratamientoImg,
    alt: 'Tratamiento capilar nutritivo en Victoria',
  },
  {
    id: 'peinados',
    title: 'Peinados',
    description:
      'Ondas suaves, recogidos y styling duradero para eventos especiales o para lucir única.',
    image: peinadosImg,
    alt: 'Servicio de peinado y styling en Victoria',
  },
]
