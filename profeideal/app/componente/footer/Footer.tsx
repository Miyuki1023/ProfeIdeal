export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white py-14">
      <div className="max-w-[1440px] mx-auto px-6 grid md:grid-cols-3 gap-10 text-sm">
        <div>
          <h4 className="font-semibold mb-2">Sobre Nosotros</h4>
          <p className="text-blue-200">
            Plataforma dedicada a mejorar la educación mediante
            la transparencia docente.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-2">Legal</h4>
          <ul className="space-y-1 text-blue-200">
            <li>Política de Privacidad</li>
            <li>Términos y Condiciones</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-2">Explorar</h4>
          <ul className="space-y-1 text-blue-200">
            <li>Home</li>
            <li>Docente</li>
            <li>Comparador</li>
            <li>Ranking</li>
          </ul>
        </div>
      </div>

      <p className="text-center text-blue-300 text-xs mt-10">
        © 2026 Profedeal. Todos los derechos reservados.
      </p>
    </footer>
  );
}
