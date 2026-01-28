import { Search, Filter, X } from 'lucide-react';

export default function DocenteFilters() {
  return (
    <section className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-8">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Buscar por nombre o curso..."
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </div>

        <div className="flex flex-wrap gap-3 w-full md:w-auto items-center">
          <div className="hidden md:flex items-center gap-2 text-sm text-gray-500 mr-2">
            <Filter className="w-4 h-4" />
            <span>Filtros:</span>
          </div>

          <select className="px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer hover:bg-gray-50 transition-colors">
            <option>Categoría</option>
            <option>Ingeniería</option>
            <option>Ciencias</option>
          </select>

          <select className="px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer hover:bg-gray-50 transition-colors">
            <option>Puntuación</option>
            <option>4.0+</option>
            <option>3.0+</option>
          </select>

          <button className="flex items-center gap-2 px-4 py-2.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-xl text-sm font-medium transition-colors ml-auto md:ml-0">
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">Limpiar</span>
          </button>
        </div>
      </div>
    </section>
  );
}