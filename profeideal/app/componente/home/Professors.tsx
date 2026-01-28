import Image from "next/image";

const professors = [
  {
    name: "Dr. Ricardo García",
    role: "Ingeniero Eléctrico",
    img: "/prof1.png",
  },
  {
    name: "Dra. Sofía Martínez",
    role: "Estadística",
    img: "/prof2.png",
  },
  {
    name: "Prof. Javier López",
    role: "Historia",
    img: "/prof3.png",
  },
  {
    name: "Prof. Ana Rodríguez",
    role: "Biología",
    img: "/prof4.png",
  },
];

export default function Professors() {
  return (
    <section className="py-24 bg-slate-50 text-center">
      <div className="max-w-[1440px] mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
          Profesores destacados
        </h2>

        <p className="text-gray-600 mb-12 text-lg max-w-2xl mx-auto">
          Conoce a algunos de los docentes mejor calificados
          en nuestra plataforma por la comunidad estudiantil.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {professors.map((prof) => (
            <div
              key={prof.name}
              className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group cursor-pointer"
            >
              <div className="relative mx-auto mb-4 w-[100px] h-[100px] overflow-hidden rounded-full ring-4 ring-blue-50 group-hover:ring-blue-100 transition-all">
                <Image
                  src={prof.img}
                  alt={prof.name}
                  width={100}
                  height={100}
                  className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-1">{prof.name}</h3>
              <p className="text-sm text-blue-600 font-medium mb-3">
                {prof.role}
              </p>
              <div className="flex justify-center gap-1 text-yellow-400 text-sm">
                {"★".repeat(5)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
