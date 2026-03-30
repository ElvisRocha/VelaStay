export default function WhatsAppMockup({ messages = [], className = '' }) {
  return (
    <div className={`w-full max-w-sm mx-auto rounded-2xl shadow-2xl overflow-hidden border border-gray-200 ${className}`}>
      {/* Header */}
      <div className="bg-teal-dark px-4 py-3 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
          </svg>
        </div>
        <div>
          <p className="text-white font-semibold text-sm">Cori — Asistente VelaStay</p>
          <p className="text-white/70 text-xs">en línea</p>
        </div>
      </div>

      {/* Chat area */}
      <div className="bg-[#ECE5DD] px-3 py-4 space-y-2 min-h-[280px]">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.from === 'guest' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-lg px-3 py-2 text-sm shadow-sm ${
                msg.from === 'guest'
                  ? 'bg-[#DCF8C6] text-gray-800'
                  : 'bg-white text-gray-800'
              }`}
            >
              <p>{msg.text}</p>
              <p className={`text-[10px] mt-1 text-right ${
                msg.from === 'guest' ? 'text-gray-500' : 'text-gray-400'
              }`}>
                {msg.time || ''}
                {msg.from === 'cori' && (
                  <span className="ml-1 text-teal font-medium">✓✓</span>
                )}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Input bar */}
      <div className="bg-[#F0F0F0] px-3 py-2 flex items-center gap-2">
        <div className="flex-1 bg-white rounded-full px-4 py-2 text-xs text-gray-400">
          Escribí un mensaje...
        </div>
        <div className="w-8 h-8 bg-teal rounded-full flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
          </svg>
        </div>
      </div>
    </div>
  )
}
