export default function NavLinks() {
  const links = ["Home", "Docente", "Comparador", "Ranking"];

  return (
    <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
      {links.map((link) => (
        <li key={link} className="relative group cursor-pointer hover:text-blue-600 transition-colors py-2">
          {link}
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
        </li>
      ))}
    </ul>
  );
}
