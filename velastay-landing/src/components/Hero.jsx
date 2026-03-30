import { useInView } from '../hooks/useInView'
import WhatsAppMockup from './WhatsAppMockup'

const heroMessages = [
  { from: 'guest', text: 'Hola! Vi su cabaña en Airbnb. ¿Tiene disponibilidad del 15 al 18 de marzo?', time: '9:32 PM' },
  { from: 'cori', text: '¡Hola! 😊 Sí, la cabaña está disponible esas fechas. Son 3 noches a $85/noche ($255 total). ¿Querés que te reserve?', time: '9:32 PM' },
  { from: 'guest', text: '¡Sí! ¿Cómo pago?', time: '9:33 PM' },
  { from: 'cori', text: 'Perfecto! Te envío el link de pago por SINPE Móvil o tarjeta. El check-in es a las 3pm. ¿Te envío las indicaciones para llegar? 🏡', time: '9:33 PM' },
]

export default function Hero() {
  const [ref, isVisible] = useInView()

  return (
    <section className="min-h-screen flex items-center pt-16 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div
          ref={ref}
          className={`fade-up ${isVisible ? 'visible' : ''} grid lg:grid-cols-2 gap-12 lg:gap-16 items-center`}
        >
          {/* Text */}
          <div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-navy leading-tight">
              Tu recepcionista de IA trabaja mientras vos dormís.
            </h1>
            <p className="mt-6 text-lg text-navy/60 max-w-xl leading-relaxed">
              VelaStay automatiza las reservas, la atención al cliente y la web de tu hospedaje — en un solo lugar.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center bg-coral hover:bg-coral-dark text-white font-semibold px-7 py-3.5 rounded-lg transition-colors text-base"
              >
                Agenda tu demo gratis
              </a>
              <a
                href="#como-funciona"
                className="inline-flex items-center justify-center border-2 border-teal text-teal hover:bg-teal hover:text-white font-semibold px-7 py-3.5 rounded-lg transition-colors text-base"
              >
                Ver cómo funciona
              </a>
            </div>
            <p className="mt-6 text-sm text-navy/40">
              Sin contratos de largo plazo · Setup en 5 días
            </p>
          </div>

          {/* WhatsApp mockup */}
          <div className="flex justify-center lg:justify-end">
            <WhatsAppMockup messages={heroMessages} />
          </div>
        </div>
      </div>
    </section>
  )
}
