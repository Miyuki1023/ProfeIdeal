import Image from "next/image";

export default function UserMenu() {
  return (
    <div className="flex items-center gap-4">
      {/* Search */}
      <div className="hidden lg:flex items-center gap-2 bg-gray-100 border border-transparent focus-within:bg-white focus-within:border-blue-200 focus-within:ring-2 focus-within:ring-blue-50 rounded-full px-4 py-2 text-sm text-gray-500 transition-all w-64">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-gray-400">
          <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd" />
        </svg>
        <input
          type="text"
          placeholder="Buscar docente..."
          className="bg-transparent outline-none w-full text-gray-700 placeholder-gray-400"
        />
      </div>

      {/* Avatar */}
      <Image
        src="https://i.pravatar.cc/40"
        alt="User avatar"
        width={40}
        height={40}
        unoptimized
        className="rounded-full border-2 border-white shadow-sm cursor-pointer hover:ring-2 hover:ring-blue-100 transition-all"
      />
    </div>
  );
}
