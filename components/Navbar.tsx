"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-background-light/95 backdrop-blur-md px-4 lg:px-10 py-3">
      <div className="flex items-center justify-between max-w-[1440px] mx-auto w-full">
        <h2 className="text-gray-500 text-lg font-bold">Biblioteca</h2>

        <nav className="flex items-center gap-9">
          <Link
            href="/authors"
            className={`text-sm font-bold leading-normal pb-0.5 ${
              pathname.startsWith("/authors")
                ? "text-black border-b-2 border-primary"
                : "text-black hover:text-primary"
            }`}
          >
            Autores
          </Link>

          <Link
            href="/books"
            className={`text-sm font-bold leading-normal pb-0.5 ${
              pathname.startsWith("/books")
                ? "text-black border-b-2 border-primary"
                : "text-black hover:text-primary"
            }`}
          >
            Livros
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
