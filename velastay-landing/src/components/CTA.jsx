import { useInView } from '../hooks/useInView'

export default function CTA() {
  const [ref, isVisible] = useInView()

  return (
    <section id="contacto" className="py-20 lg:py-28 bg-sand">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`fade-up ${isVisible ? 'visible' : ''}`}>
          <div className="text-center">
            <h2 className="font-serif text-3xl sm:text-4xl text-navy">
              ¿Listo para que Cori trabaje por vos?
            </h2>
            <p className="mt-4 text-lg text-navy/60">
              Agenda una demo de 30 minutos y te mostramos cómo funciona con tu propiedad específica.
            </p>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-10 bg-white rounded-2xl p-8 shadow-sm space-y-5"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-navy mb-1.5">
                Nombre
              </label>
              <input
                type="text"
                id="name"
                placeholder="Tu nombre completo"
                className="w-full border border-sand-dark rounded-lg px-4 py-3 text-navy placeholder:text-navy/30 focus:ring-2 focus:ring-teal/30 focus:border-teal outline-none transition-all"
              />
            </div>
            <div>
              <label htmlFor="type" className="block text-sm font-medium text-navy mb-1.5">
                Tipo de hospedaje
              </label>
              <select
                id="type"
                className="w-full border border-sand-dark rounded-lg px-4 py-3 text-navy focus:ring-2 focus:ring-teal/30 focus:border-teal outline-none transition-all"
              >
                <option value="">Seleccioná una opción</option>
                <option value="airbnb">Airbnb / Alquiler vacacional</option>
                <option value="camping">Camping / Glamping</option>
                <option value="bnb">B&B / Casa de huéspedes</option>
                <option value="finca">Finca / Ecolodge</option>
                <option value="hotel">Hotel boutique</option>
                <option value="otro">Otro</option>
              </select>
            </div>
            <div>
              <label htmlFor="whatsapp" className="block text-sm font-medium text-navy mb-1.5">
                WhatsApp
              </label>
              <input
                type="tel"
                id="whatsapp"
                placeholder="+506 8888-8888"
                className="w-full border border-sand-dark rounded-lg px-4 py-3 text-navy placeholder:text-navy/30 focus:ring-2 focus:ring-teal/30 focus:border-teal outline-none transition-all"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-coral hover:bg-coral-dark text-white font-semibold py-3.5 rounded-lg transition-colors text-base"
            >
              Quiero mi demo gratis
            </button>
          </form>

          <div className="mt-6 text-center">
            <a
              href="https://wa.me/506XXXXXXXX"
              className="inline-flex items-center gap-2 text-teal hover:text-teal-dark font-medium transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              O escribinos directo por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
