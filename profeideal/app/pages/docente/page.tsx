import DocenteFilters from '../../componente/docente/DocenteFilters';
import DocenteGrid from '../../componente/docente/DocenteGrid';

export default function DocentePage() {
  return (
    <main className="min-h-screen bg-gray-50/50">
      <div className="px-6 py-12 max-w-7xl mx-auto">
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Encuentra a tu Profesor Ideal</h1>
          <p className="text-gray-600 max-w-2xl text-lg">
            Explora reseñas auténticas, compara calificaciones y elige con confianza. Utiliza los filtros para encontrar exactamente lo que buscas.
          </p>
        </div>

        <DocenteFilters />
        <DocenteGrid />
      </div>
    </main>
  );
}