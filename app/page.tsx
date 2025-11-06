"use client"

import { useState } from "react"
import { ArrowRight, Send, Volume2, Zap, Github, Mail, MessageCircle } from "lucide-react"
import Link from "next/link"

export default function Home() {
  const [chatMessages, setChatMessages] = useState<Array<{ role: "user" | "ai"; text: string }>>([])
  const [chatInput, setChatInput] = useState("")

  const handleSendMessage = () => {
    if (!chatInput.trim()) return
    setChatMessages([...chatMessages, { role: "user", text: chatInput }])
    setChatInput("")
    setTimeout(() => {
      setChatMessages((prev) => [...prev, { role: "ai", text: "Tu negocio se está escuchando a sí mismo." }])
    }, 500)
  }

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tight">SmarterOS</div>
          <nav className="hidden md:flex gap-12 text-sm">
            <Link href="#" className="hover:text-gray-600 transition">
              Perfum
            </Link>
            <Link href="#" className="hover:text-gray-600 transition">
              Documentación
            </Link>
            <Link href="#" className="hover:text-gray-600 transition">
              Comunidad
            </Link>
            <Link href="#" className="hover:text-gray-600 transition">
              Contacto
            </Link>
          </nav>
          <button className="px-6 py-2.5 bg-black text-white text-sm font-medium rounded-full hover:bg-gray-900 transition">
            Comenzar
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6 relative overflow-hidden">
        {/* Background neural pattern */}
        <div className="absolute inset-0 opacity-3">
          <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-gray-300 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-20 w-96 h-96 bg-gradient-to-tl from-gray-200 to-transparent rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-7xl md:text-8xl font-bold tracking-tight mb-8 leading-tight text-balance">
            Tu negocio tiene un perfume. Te lo mostramos.
          </h1>

          <p className="text-xl md:text-2xl text-gray-700 mb-12 leading-relaxed text-balance max-w-3xl mx-auto">
            Antes se hacía ETL. Ahora se hace Identidad. Supabase + Metabase + IA para que tu negocio se conozca y se
            oriente solo.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <button className="px-8 py-4 bg-black text-white text-lg font-semibold rounded-full hover:bg-gray-900 transition flex items-center justify-center gap-2 group">
              Generar mi Perfume
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </button>
            <button className="px-8 py-4 bg-white border-2 border-black text-black text-lg font-semibold rounded-full hover:bg-black hover:text-white transition">
              Ver Demo
            </button>
          </div>

          {/* Subtle Neural Animation */}
          <div className="relative h-80 mt-20">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-64 bg-gradient-to-br from-gray-100 to-gray-50 rounded-full blur-2xl opacity-60 animate-pulse" />
            </div>
          </div>
        </div>
      </section>

      {/* Lo Antiguo vs Lo Moderno Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-20 text-balance">Lo viejo vs lo moderno</h2>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Lo Antiguo */}
            <div className="p-12 bg-white rounded-3xl border-2 border-black/10 hover:shadow-lg transition-shadow">
              <div className="mb-8">
                <div className="inline-block px-4 py-2 bg-gray-100 rounded-full text-sm font-semibold text-gray-700 mb-4">
                  Legacy Stack
                </div>
                <h3 className="text-3xl font-bold">Lo Antiguo</h3>
              </div>
              <ul className="space-y-6">
                {["Hadoop", "Spark", "ETL eterno", "Pipelines rotos", "Meses de implementación"].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-gray-600 text-sm font-bold">×</span>
                    </div>
                    <span className="text-lg text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Lo Moderno */}
            <div className="p-12 bg-black text-white rounded-3xl hover:shadow-2xl transition-shadow">
              <div className="mb-8">
                <div className="inline-block px-4 py-2 bg-white/20 rounded-full text-sm font-semibold text-white mb-4">
                  Modern Stack
                </div>
                <h3 className="text-3xl font-bold">Lo Moderno</h3>
              </div>
              <ul className="space-y-6">
                {[
                  "Supabase (datos vivos)",
                  "Metabase (claridad inmediata)",
                  "N8N (automatización sin fricción)",
                  "Botpress + Chatwoot (interacción humana)",
                  "SmarterPerfum (identidad aplicada)",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-white/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <ArrowRight className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SmarterPerfum Explanation */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-10 text-balance">Qué es SmarterPerfum</h2>
            <p className="text-2xl text-gray-700 leading-relaxed text-balance">
              SmarterPerfum es tu identidad operativa. Analizamos tu negocio desde sus datos reales y devolvemos tono,
              lenguaje, estilo, prioridad comercial y acciones concretas para crecer. No adivinamos. Leemos lo que ya
              eres.
            </p>
          </div>

          {/* Tone Scale Visualization */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-12 border-2 border-black/5">
            <div className="mb-14">
              <h3 className="text-3xl font-bold mb-2">Tu Perfil de Personalidad</h3>
              <p className="text-gray-600">Visualiza cómo se percibe tu negocio en el mercado</p>
            </div>

            <div className="space-y-12">
              {[
                { label: "Calma", min: "Caótico", max: "Zen", icon: "🧘" },
                { label: "Urbano", min: "Rural", max: "Sofisticado", icon: "🏙️" },
                { label: "Directo", min: "Diplomático", max: "Asertivo", icon: "🎯" },
                { label: "Elegancia", min: "Casual", max: "Refinado", icon: "✨" },
              ].map((scale, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{scale.icon}</span>
                      <span className="font-bold text-lg">{scale.label}</span>
                    </div>
                    <div className="flex gap-2 text-sm text-gray-600">
                      <span className="font-medium">{scale.min}</span>
                      <span className="text-gray-400">→</span>
                      <span className="font-medium">{scale.max}</span>
                    </div>
                  </div>
                  <div className="w-full h-3 bg-gray-300 rounded-full overflow-hidden shadow-inner">
                    <div
                      className="h-full bg-gradient-to-r from-black to-gray-700 rounded-full transition-all duration-500 hover:from-gray-900 hover:to-black"
                      style={{ width: `${(i + 1) * 25}%` }}
                    />
                  </div>
                  <div className="mt-2 text-xs text-gray-500">
                    Score: <span className="font-semibold text-black">{((i + 1) * 0.25).toFixed(2)}</span> / 1.0
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-16 w-full py-4 bg-black text-white font-bold rounded-full hover:bg-gray-900 transition text-lg shadow-lg hover:shadow-xl">
              Aplicar Perfume a Mi Negocio
            </button>
          </div>
        </div>
      </section>

      {/* 3-Step Onboarding */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold mb-20 text-center text-balance">Tres pasos. Un perfume.</h2>

          <div className="relative mb-16">
            {/* Vertical timeline connector */}
            <div className="hidden md:block absolute left-16 top-0 bottom-0 w-1 bg-gradient-to-b from-black via-black to-gray-300" />

            <div className="space-y-12">
              {[
                {
                  step: "01",
                  title: "Conecta",
                  description: "Shopify / Instagram / WhatsApp / SII / MercadoLibre",
                  details: ["Autenticación segura", "Sync de datos en tiempo real"],
                },
                {
                  step: "02",
                  title: "Genera tu Perfume",
                  description: "Vista de personalidad operativa + tono",
                  details: ["Análisis IA avanzado", "Resultados instantáneos"],
                },
                {
                  step: "03",
                  title: "Aplicar Perfume",
                  description: "Sincroniza Botpress, N8N, Chatwoot, Odoo y catálogo",
                  details: ["Automatización completa", "Integración sin fricción"],
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-8 items-start relative">
                  {/* Step circle */}
                  <div className="relative flex-shrink-0">
                    <div className="w-32 h-32 rounded-full bg-black text-white flex items-center justify-center text-6xl font-bold shadow-lg">
                      {item.step}
                    </div>
                    {i < 2 && (
                      <div className="hidden md:block absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-black rounded-full" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-grow pt-6 md:pt-0">
                    <h3 className="text-3xl font-bold mb-3">{item.title}</h3>
                    <p className="text-lg text-gray-700 mb-6">{item.description}</p>
                    <div className="flex gap-6">
                      {item.details.map((detail, j) => (
                        <div key={j} className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-black" />
                          <span className="text-sm font-medium text-gray-600">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center">
            <button className="px-8 py-4 bg-black text-white text-lg font-semibold rounded-full hover:bg-gray-900 transition flex items-center gap-2 group shadow-lg hover:shadow-xl">
              Comenzar ahora
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </button>
          </div>
        </div>
      </section>

      {/* UI Demo Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold mb-20 text-center text-balance">SmarterPerfum en acción</h2>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Profile Card */}
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 border-2 border-black/10 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-black to-gray-800 rounded-full mb-4 shadow-lg" />
                <h3 className="text-2xl font-bold mb-1">Mi Negocio</h3>
                <p className="text-sm font-medium text-gray-600">Perfil Operativo</p>
              </div>
              <div className="space-y-4">
                {[
                  { label: "Tono", value: "Directo" },
                  { label: "Estilo", value: "Elegante" },
                  { label: "Prioridad", value: "Crecimiento" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center p-3 bg-white rounded-lg border border-black/5"
                  >
                    <span className="text-sm font-medium text-gray-600">{item.label}</span>
                    <span className="font-bold text-black">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tone Sliders Card */}
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 border-2 border-black/10 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <h3 className="text-2xl font-bold mb-8">Control de Personalidad</h3>
              <div className="space-y-7">
                {[
                  { tone: "Calma", value: 65 },
                  { tone: "Urbano", value: 75 },
                  { tone: "Directo", value: 85 },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-center mb-3">
                      <label className="font-semibold text-gray-900">{item.tone}</label>
                      <span className="text-sm font-bold bg-black text-white px-3 py-1 rounded-full">
                        {item.value}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      defaultValue={item.value}
                      className="w-full h-2 bg-gray-300 rounded-full appearance-none cursor-pointer accent-black hover:accent-gray-800"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Data Visualization Card */}
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 border-2 border-black/10 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <h3 className="text-2xl font-bold mb-8">Métricas en Vivo</h3>
              <div className="space-y-6">
                {[
                  { label: "Conversiones", value: 78, color: "bg-black" },
                  { label: "Engagement", value: 65, color: "bg-gray-700" },
                  { label: "Crecimiento", value: 82, color: "bg-gray-600" },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-semibold text-gray-900">{item.label}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-black">{item.value}</span>
                        <span className="text-xs text-gray-600">%</span>
                      </div>
                    </div>
                    <div className="w-full h-3 bg-gray-300 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${item.color} rounded-full transition-all duration-700`}
                        style={{ width: `${item.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <button className="w-full py-4 bg-black text-white font-bold rounded-full hover:bg-gray-900 transition text-lg shadow-lg hover:shadow-xl">
            Aplicar Perfume a Tu Negocio
          </button>
        </div>
      </section>

      {/* Live AI Chat Section */}
      <section className="py-24 px-6 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-balance">Habla con tu negocio</h2>
            <p className="text-xl text-gray-600">Literalmente.</p>
          </div>

          <div className="bg-white rounded-3xl border-2 border-black/10 overflow-hidden shadow-2xl">
            {/* Chat Header */}
            <div className="border-b-2 border-black/10 p-6 bg-gradient-to-r from-black to-gray-800">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                    <h3 className="text-lg font-bold text-white">SmarterBot IA</h3>
                  </div>
                  <p className="text-sm text-gray-300">Conectado • Listo para hablar</p>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-300" />
                  <Volume2 className="w-5 h-5 text-gray-300" />
                </div>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="h-96 overflow-y-auto p-6 space-y-4 bg-white">
              {chatMessages.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4">
                  <p className="text-gray-400 text-center">Comienza a hablar con tu negocio...</p>
                  <div className="text-4xl opacity-20">💬</div>
                </div>
              ) : (
                chatMessages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-xs px-4 py-3 rounded-2xl ${
                        msg.role === "user"
                          ? "bg-black text-white shadow-md"
                          : "bg-gray-100 text-black border border-gray-200"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Chat Input */}
            <div className="border-t-2 border-black/10 p-6 bg-gradient-to-r from-gray-50 to-gray-50">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="¿Qué quieres saber de tu negocio?"
                  className="flex-grow px-4 py-3 bg-white border-2 border-black/10 rounded-full focus:outline-none focus:border-black transition text-gray-900 placeholder-gray-500"
                />
                <button
                  onClick={handleSendMessage}
                  className="w-12 h-12 bg-black text-white rounded-full hover:bg-gray-900 transition flex items-center justify-center flex-shrink-0 shadow-lg hover:shadow-xl"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-black text-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div>
              <h3 className="text-2xl font-bold mb-4">SmarterOS</h3>
              <p className="text-gray-400 leading-relaxed">Identidad operativa para tu negocio.</p>
              <div className="flex gap-4 mt-6">
                <Link
                  href="#"
                  className="w-10 h-10 rounded-full bg-gray-800 hover:bg-white hover:text-black transition flex items-center justify-center"
                >
                  <Github className="w-5 h-5" />
                </Link>
                <Link
                  href="mailto:contact@smarterbot.cl"
                  className="w-10 h-10 rounded-full bg-gray-800 hover:bg-white hover:text-black transition flex items-center justify-center"
                >
                  <Mail className="w-5 h-5" />
                </Link>
                <Link
                  href="#"
                  className="w-10 h-10 rounded-full bg-gray-800 hover:bg-white hover:text-black transition flex items-center justify-center"
                >
                  <MessageCircle className="w-5 h-5" />
                </Link>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-lg">Producto</h4>
              <ul className="space-y-3 text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white transition font-medium">
                    SmarterPerfum
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition font-medium">
                    Documentación
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition font-medium">
                    Integraciones
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition font-medium">
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-lg">Comunidad</h4>
              <ul className="space-y-3 text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white transition font-medium">
                    Telegram
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition font-medium">
                    GitHub
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition font-medium">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition font-medium">
                    Status
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-lg">Legal</h4>
              <ul className="space-y-3 text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white transition font-medium">
                    Política de Privacidad
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition font-medium">
                    Términos de Servicio
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition font-medium">
                    Cookies
                  </Link>
                </li>
                <li>
                  <Link href="mailto:contact@smarterbot.cl" className="hover:text-white transition font-medium">
                    Contacto
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-12">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <p className="text-gray-400 text-center md:text-left">SmarterOS © 2025 • Hecho en Chile para LATAM</p>
              <div className="flex gap-6 text-gray-400 text-sm">
                <Link href="#" className="hover:text-white transition">
                  Status
                </Link>
                <Link href="#" className="hover:text-white transition">
                  Soporte
                </Link>
                <Link href="#" className="hover:text-white transition">
                  Reportar Bug
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
