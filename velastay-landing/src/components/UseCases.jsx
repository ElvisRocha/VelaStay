import { useInView } from '../hooks/useInView'

const cases = [
  {
    type: 'Airbnb Host',
    pain: 'Responder mensajes a las 11pm y perder reservas por respuesta lenta.',
    solution: 'Cori responde en segundos, a cualquier hora. Nunca más perdés una reserva por no contestar.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    type: 'Camping o Glamping',
    pain: 'Gestionar disponibilidad manualmente y manejar el calendario a mano.',
    solution: 'Calendario sincronizado automáticamente con todas tus plataformas.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3l7 4 7-4v11l-7 4-7-4V3z" />
      </svg>
    ),
  },
  {
    type: 'B&B o Casa de Huéspedes',
    pain: 'No tener web propia profesional y depender solo de plataformas.',
    solution: 'Web propia con sistema de reservas. Recibí reservas directas sin comisiones.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    type: 'Finca o Ecolodge',
    pain: 'Depender 100% de Airbnb/Booking y pagar comisiones del 15–20%.',
    solution: 'Reservas directas por tu web + WhatsApp. Ahorrás la comisión completa.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
  {
    type: 'Hotel Boutique',
    pain: 'Costo de recepcionista en temporada baja y atención inconsistente.',
    solution: 'Cori cuesta una fracción de un recepcionista y mantiene calidad 24/7.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
      </svg>
    ),
  },
]

export default function UseCases() {
  const [ref, isVisible] = useInView()

  return (
    <section id="casos-de-uso" className="py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`fade-up ${isVisible ? 'visible' : ''}`}>
          <h2 className="font-serif text-3xl sm:text-4xl text-navy text-center">
            VelaStay funciona para todo tipo de hospedaje
          </h2>

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {cases.map((c, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-sand-dark/50"
              >
                <div className="text-teal">{c.icon}</div>
                <h3 className="mt-4 font-semibold text-navy">{c.type}</h3>
                <p className="mt-2 text-sm text-coral/80 font-medium">{c.pain}</p>
                <p className="mt-2 text-sm text-navy/60 leading-relaxed">{c.solution}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
