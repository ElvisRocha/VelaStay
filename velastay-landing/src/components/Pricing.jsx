import { useInView } from '../hooks/useInView'

const plans = [
  {
    name: 'Starter',
    price: '$297',
    setup: '$800',
    desc: 'Ideal para empezar con 1 propiedad',
    features: [
      '1 propiedad',
      'Agente Cori en WhatsApp',
      'Web profesional con reservas online',
      'Sincronización iCal (Airbnb / Booking)',
      'Soporte por email',
    ],
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$497',
    setup: '$1,500',
    desc: 'Para hosts que quieren crecer',
    features: [
      'Hasta 3 propiedades',
      'Cori en WhatsApp + Facebook/Instagram DMs',
      'Integración con PMS (Hostaway, Smoobu)',
      'Verificación de pagos (SINPE Móvil)',
      'Dashboard de reservas',
      'Soporte prioritario por WhatsApp',
    ],
    highlighted: true,
  },
  {
    name: 'Business',
    price: '$897',
    setup: '$2,500',
    desc: 'Para operaciones con múltiples propiedades',
    features: [
      'Hasta 10 propiedades',
      'Todo lo del Plan Pro',
      'Múltiples números de WhatsApp',
      'Integraciones a medida',
      'Onboarding presencial',
      'Reunión mensual de estrategia + SLA 24h',
    ],
    highlighted: false,
  },
]

export default function Pricing() {
  const [ref, isVisible] = useInView()

  return (
    <section id="precios" className="py-20 lg:py-28 bg-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`fade-up ${isVisible ? 'visible' : ''}`}>
          <h2 className="font-serif text-3xl sm:text-4xl text-navy text-center">
            Planes simples, resultados reales
          </h2>
          <p className="mt-4 text-center text-navy/60">
            Precios en USD. Setup único cubre configuración completa, web y capacitación. Sin contratos de largo plazo.
          </p>

          <div className="mt-14 grid md:grid-cols-3 gap-6 lg:gap-8 items-start">
            {plans.map((plan, i) => (
              <div
                key={i}
                className={`rounded-2xl p-8 relative ${
                  plan.highlighted
                    ? 'bg-white ring-2 ring-teal shadow-xl md:scale-105 z-10'
                    : 'bg-white shadow-sm'
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-teal text-white text-xs font-semibold px-4 py-1.5 rounded-full">
                    Más popular
                  </div>
                )}

                <h3 className="text-xl font-semibold text-navy">{plan.name}</h3>
                <p className="mt-1 text-sm text-navy/50">{plan.desc}</p>

                <div className="mt-6">
                  <span className="text-4xl font-bold text-navy">{plan.price}</span>
                  <span className="text-navy/50">/mes</span>
                </div>
                <p className="mt-1 text-sm text-navy/40">+ {plan.setup} setup único</p>

                <ul className="mt-8 space-y-3">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-navy/70">
                      <svg className="w-5 h-5 text-teal flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contacto"
                  className={`mt-8 block w-full text-center py-3 rounded-lg font-semibold transition-colors ${
                    plan.highlighted
                      ? 'bg-coral hover:bg-coral-dark text-white'
                      : 'border-2 border-teal text-teal hover:bg-teal hover:text-white'
                  }`}
                >
                  Empezar con {plan.name}
                </a>
              </div>
            ))}
          </div>

          {/* ROI box */}
          <div className="mt-14 bg-coral/10 border border-coral/20 rounded-2xl p-8 text-center max-w-2xl mx-auto">
            <p className="text-lg font-semibold text-navy">
              Si Cori te genera solo 2 reservas extra al mes que antes perdías, el plan se paga solo.
            </p>
            <p className="mt-2 text-coral font-bold text-xl">
              Todo lo demás es ganancia pura.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
