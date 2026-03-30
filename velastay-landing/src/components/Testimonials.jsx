import { useInView } from '../hooks/useInView'

const testimonials = [
  {
    name: 'María Fernández',
    role: 'Airbnb Superhost · Manuel Antonio',
    quote: 'Desde que activamos Cori, dejé de responder mensajes a medianoche. Las reservas directas aumentaron un 35%.',
    initials: 'MF',
  },
  {
    name: 'Carlos Rojas',
    role: 'Glamping El Bosque · Monteverde',
    quote: 'La web que nos crearon es hermosa y el sistema de reservas funciona perfecto. Ya no dependemos solo de Airbnb.',
    initials: 'CR',
  },
  {
    name: 'Andrea Solano',
    role: 'Hotel Boutique · Tamarindo',
    quote: 'Ahorramos el salario de un recepcionista nocturno. Cori maneja todo en español e inglés sin problema.',
    initials: 'AS',
  },
]

export default function Testimonials() {
  const [ref, isVisible] = useInView()

  return (
    <section className="py-20 lg:py-28 bg-teal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`fade-up ${isVisible ? 'visible' : ''}`}>
          <h2 className="font-serif text-3xl sm:text-4xl text-white text-center">
            Lo que dicen nuestros clientes
          </h2>
          <p className="mt-3 text-center text-white/60 text-sm">
            Próximamente: testimonios reales de nuestros primeros clientes.
          </p>

          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/10">
                <svg className="w-8 h-8 text-white/30 mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
                </svg>
                <p className="text-white/90 leading-relaxed italic">"{t.quote}"</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">{t.name}</p>
                    <p className="text-white/50 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
