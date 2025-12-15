function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 lg:px-10 py-3">
      <div className="flex items-center justify-between whitespace-nowrap max-w-[1440px] mx-auto w-full">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-4 text-white">
            <h2 className="text-gray-500 text-lg font-bold leading-tight tracking-[-0.015em]">
              Biblioteca
            </h2>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-9">
          <a
            className="text-black text-sm font-bold leading-normal border-b-2 border-primary pb-0.5"
            href="autores"
          >
            Autores
          </a>
          <a
            className="text-black hover:text-primary transition-colors text-sm font-medium leading-normal"
            href="livros"
          >
            Livros
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
