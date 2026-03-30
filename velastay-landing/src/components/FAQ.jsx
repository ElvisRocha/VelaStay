import { useState } from 'react'
import { useInView } from '../hooks/useInView'

const faqs = [
  {
    q: '¿Necesito saber de tecnología para usar VelaStay?',
    a: 'Para nada. Nosotros nos encargamos de todo el setup técnico: la web, el agente Cori, las integraciones. Vos solo necesitás un celular con WhatsApp para ver las reservas y responder si querés.',
  },
  {
    q: '¿Cuánto tiempo tarda el setup?',
    a: 'El setup completo toma entre 3 y 5 días hábiles. Incluye la configuración de Cori, tu web de reservas, conexión de canales y una capacitación personalizada para que sepas usar todo.',
  },
  {
    q: '¿Cori puede responder en inglés?',
    a: 'Sí. Cori detecta automáticamente el idioma del huésped y responde en español o inglés. Es ideal para hospedajes que reciben turistas internacionales.',
  },
  {
    q: '¿Funciona con Airbnb y Booking.com?',
    a: 'Sí. VelaStay se sincroniza con Airbnb y Booking.com mediante iCal para evitar dobles reservas. En el Plan Pro también nos integramos con PMS como Hostaway y Smoobu.',
  },
  {
    q: '¿Qué pasa si quiero cancelar?',
    a: 'No hay contratos de largo plazo. Podés cancelar cuando quieras sin penalidad. Solo te pedimos un aviso con 15 días de anticipación.',
  },
  {
    q: '¿El precio incluye la web de mi propiedad?',
    a: 'Sí. Todos los planes incluyen una web profesional con sistema de reservas online. El costo del setup único cubre el diseño, configuración y publicación de tu sitio.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  const [ref, isVisible] = useInView()

  return (
    <section id="faq" className="py-20 lg:py-28 bg-cream">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`fade-up ${isVisible ? 'visible' : ''}`}>
          <h2 className="font-serif text-3xl sm:text-4xl text-navy text-center">
            Preguntas frecuentes
          </h2>

          <div className="mt-12 space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl shadow-sm overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                  aria-expanded={openIndex === i}
                >
                  <span className="font-medium text-navy pr-4">{faq.q}</span>
                  <svg
                    className={`w-5 h-5 text-teal flex-shrink-0 transition-transform duration-200 ${
                      openIndex === i ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === i ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <p className="px-6 pb-5 text-navy/60 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
