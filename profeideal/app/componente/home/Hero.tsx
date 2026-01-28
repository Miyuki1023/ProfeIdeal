import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-blue-50/60 to-white pt-12 pb-20 lg:pt-24 lg:pb-32 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/50 text-blue-700 text-sm font-medium border border-blue-200">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Nueva plataforma 2026
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-gray-900 tracking-tight">
            Evalúa a tus <span className="text-blue-600">profesores</span> y
            guía a otros estudiantes
          </h1>

          <p className="text-lg text-gray-600 max-w-xl leading-relaxed">
            Comparte tu experiencia académica y accede a opiniones reales
            sobre docentes y cursos. Descubre las mejores opciones y toma
            decisiones informadas para tu formación.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 transition-all hover:shadow-lg hover:shadow-blue-600/20 text-white px-8 py-3.5 rounded-full font-medium text-lg">
              Explorar profesores
            </button>
            <button className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 px-8 py-3.5 rounded-full font-medium text-lg transition-colors">
              Cómo funciona
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full blur-3xl opacity-40"></div>
          <Image
            src="/home/hero.png"
            alt="Ilustración estudiantes"
            width={580}
            height={480}
            priority
            className="relative w-full h-auto drop-shadow-xl transform hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>
    </section>
  );
}
