import { Heart, Star, BookOpen, Users } from 'lucide-react';

interface Props {
  docente: {
    nombre: string;
    curso: string;
    rating: number;
    reseñas: number;
  };
}

export default function DocenteCard({ docente }: Props) {
  return (
    <div className="group relative bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="absolute top-4 right-4 z-10">
        <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors">
          <Heart size={18} />
        </button>
      </div>

      <div className="flex flex-col items-center mb-4">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center text-3xl mb-3 ring-4 ring-white shadow-sm group-hover:scale-105 transition-transform">
          👩‍🏫
        </div>
        <h3 className="font-bold text-gray-900 text-lg text-center leading-tight">{docente.nombre}</h3>
        <div className="flex items-center gap-1.5 mt-2 text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full text-xs font-medium">
          <BookOpen size={12} />
          {docente.curso}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="flex flex-col items-center justify-center p-2 bg-gray-50 rounded-xl">
          <div className="flex items-center gap-1 font-bold text-gray-900">
            <Star size={14} className="text-yellow-400 fill-yellow-400" />
            {docente.rating}
          </div>
          <span className="text-[10px] text-gray-500 uppercase tracking-wide font-medium">Rating</span>
        </div>
        <div className="flex flex-col items-center justify-center p-2 bg-gray-50 rounded-xl">
          <div className="flex items-center gap-1 font-bold text-gray-900">
            <Users size={14} className="text-blue-500" />
            {docente.reseñas}
          </div>
          <span className="text-[10px] text-gray-500 uppercase tracking-wide font-medium">Reseñas</span>
        </div>
      </div>

      <button className="w-full bg-white border border-gray-200 text-gray-700 font-medium py-2.5 rounded-xl text-sm hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all active:scale-95">
        Ver perfil completo
      </button>
    </div>
  );
}