import DocenteCard from './DocenteCard';


const docentes = Array.from({ length: 9 }).map((_, i) => ({
id: i,
nombre: 'Dra. Sofia Herrera',
curso: 'Cálculo I',
rating: 4.8,
reseñas: 250,
}));


export default function DocenteGrid() {
  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Resultados de búsqueda</h2>
        <span className="text-sm text-gray-500 font-medium">{docentes.length} profesores encontrados</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {docentes.map((docente) => (
          <DocenteCard key={docente.id} docente={docente} />
        ))}
      </div>
    </section>
  );
}