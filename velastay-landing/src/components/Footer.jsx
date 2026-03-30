import logo from '../assets/logo.svg'

export default function Footer() {
  return (
    <footer className="bg-navy py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-3">
            <img src={logo} alt="VelaStay" className="h-7 brightness-0 invert" />
            <p className="text-white/40 text-sm">Tu hospedaje, siempre encendido.</p>
          </div>

          <nav className="flex flex-wrap justify-center gap-6">
            <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">Inicio</a>
            <a href="#precios" className="text-sm text-white/50 hover:text-white transition-colors">Precios</a>
            <a href="#casos-de-uso" className="text-sm text-white/50 hover:text-white transition-colors">Casos de uso</a>
            <a href="#contacto" className="text-sm text-white/50 hover:text-white transition-colors">Contacto</a>
          </nav>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center">
          <p className="text-sm text-white/30">
            © 2025 VelaStay · velastay.app · Hecho con IA en Costa Rica 🇨🇷
          </p>
        </div>
      </div>
    </footer>
  )
}
