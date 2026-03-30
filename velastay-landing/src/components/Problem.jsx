import { useInView } from '../hooks/useInView'

const painPoints = [
  {
    stat: '60%',
    text: 'de las reservas se pierden si no respondés en menos de 1 hora',
    icon: (
      <svg className="w-8 h-8 text-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    stat: '+$500/mes',
    text: 'cuesta un recepcionista part-time — y no trabaja 24/7',
    icon: (
      <svg className="w-8 h-8 text-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    stat: '20%',
    text: 'se lleva Airbnb o Booking de cada reserva que hacés',
    icon: (
      <svg className="w-8 h-8 text-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
      </svg>
    ),
  },
]

export default function Problem() {
  const [ref, isVisible] = useInView()

  return (
    <section id="problema" className="py-20 lg:py-28 bg-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`fade-up ${isVisible ? 'visible' : ''}`}>
          <h2 className="font-serif text-3xl sm:text-4xl text-navy text-center">
            ¿Cuánto te cuesta no contestar a tiempo?
          </h2>
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {painPoints.map((p, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-8 text-center shadow-sm"
              >
                <div className="flex justify-center mb-4">{p.icon}</div>
                <p className="text-4xl font-bold text-coral">{p.stat}</p>
                <p className="mt-3 text-navy/70 leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
