export default function AuthButtons() {
  return (
    <div className="flex items-center gap-3">
      <button className="px-5 py-2.5 rounded-full text-gray-600 text-sm font-medium hover:bg-gray-50 hover:text-blue-600 transition-colors border border-gray-200 shadow-sm active:scale-95">
        Iniciar sesión
      </button>
      <button className="px-5 py-2.5 rounded-full bg-blue-600 text-white text-sm font-medium shadow-md hover:bg-blue-700 hover:shadow-lg transition-all active:scale-95">
        Registrarse
      </button>
    </div>
  );
}
