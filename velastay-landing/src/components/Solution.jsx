import { useInView } from '../hooks/useInView'
import WhatsAppMockup from './WhatsAppMockup'

const coriMessages = [
  { from: 'guest', text: 'Hi! Do you have availability for 2 guests this weekend?', time: '11:47 PM' },
  { from: 'cori', text: 'Hello! 😊 Yes, we have availability from Friday to Sunday. The rate is $95/night for 2 guests. Would you like to book?', time: '11:47 PM' },
  { from: 'guest', text: "Yes please! What's included?", time: '11:48 PM' },
  { from: 'cori', text: 'Great! The cabin includes: WiFi, hot water, fully equipped kitchen, parking, and breakfast. Check-in is at 3 PM. I\'ll send you the payment link now! 🌿', time: '11:48 PM' },
]

const stats = [
  { value: '< 3 seg', label: 'Tiempo de respuesta' },
  { value: '24/7', label: 'Los 365 días del año' },
  { value: 'ES / EN', label: 'Habla español e inglés' },
]

export default function Solution() {
  const [ref, isVisible] = useInView()

  return (
    <section id="solucion" className="py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`fade-up ${isVisible ? 'visible' : ''}`}>
          <div className="text-center mb-14">
            <h2 className="font-serif text-3xl sm:text-4xl text-navy">
              Conocé a Cori, tu recepcionista de IA
            </h2>
            <p className="mt-4 text-lg text-navy/60 max-w-2xl mx-auto">
              Cori es el agente inteligente de VelaStay. Responde preguntas, confirma disponibilidad, gestiona reservas y cobra pagos — por WhatsApp, Facebook e Instagram. Sin pausas, sin errores, sin días libres.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Mockup */}
            <div className="flex justify-center lg:justify-start order-2 lg:order-1">
              <WhatsAppMockup messages={coriMessages} />
            </div>

            {/* Stats + description */}
            <div className="order-1 lg:order-2">
              <p className="text-navy/70 leading-relaxed text-lg">
                Mientras vos dormís, Cori responde consultas a las 11pm, confirma reservas a las 6am y cobra pagos un domingo.
                Un recepcionista humano cuesta $600–$900/mes y no trabaja 24/7.{' '}
                <span className="font-semibold text-teal">VelaStay lo reemplaza desde $297.</span>
              </p>

              <div className="mt-10 grid grid-cols-3 gap-4">
                {stats.map((s, i) => (
                  <div key={i} className="text-center">
                    <p className="text-2xl sm:text-3xl font-bold text-teal">{s.value}</p>
                    <p className="mt-1 text-sm text-navy/60">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
