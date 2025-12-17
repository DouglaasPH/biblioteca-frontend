"use client";
// React
import { useEffect, useState } from "react";

// Nextjs
import { useRouter } from "next/navigation";

// components
import Navbar from "@/components/Navbar";
import NoFound from "@/components/NoFound";
import Book from "@/components/Book";
import Loading from "@/components/Loading";

// Requests
import { deleteBook, getBooks } from "@/lib/books_api";

// Error http
import { handleError } from "@/utils/utils";

interface Book {
  book_id: number;
  title: string;
  author_id: string;
  author_name: string;
  year: string;
  category: string;
  created_at: string;
  updated_at: string;
}

function Authors() {
  const router = useRouter();

  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleDeleteBook = async (book_id: number) => {
    setIsLoading(true);
    try {
      await deleteBook(book_id);

      setBooks((prev) => prev.filter((book) => book.book_id !== book_id));
    } catch (error: any) {
      const path = handleError(error);
      router.push(path);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const loadBooks = async () => {
      setIsLoading(true);
      try {
        const data = await getBooks();
        setBooks(data);
      } catch (error: any) {
        const path = handleError(error);
        router.push(path);
      } finally {
        setIsLoading(false);
      }
    };
    loadBooks();
  }, []);

  return (
    <>
      {isLoading ? <Loading /> : null}
      <Navbar />
      <main className="layout-container flex h-full grow flex-col py-8 px-4 md:px-10 lg:px-40">
        <div className="flex flex-1 justify-center">
          <div className="layout-content-container flex flex-col max-w-[1200px] flex-1 w-full gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
              <div className="flex flex-col gap-2">
                <h1 className="text-gray-800 text-4xl font-black leading-tight tracking-[-0.033em]">
                  Livros
                </h1>
                <p className="text-gray-500 text-base font-normal leading-normal max-w-xl">
                  Gerencie a lista de livros cadastrados, adicione novos livros
                  e mantenha o acervo organizado.
                </p>
              </div>
              <button
                className="flex items-center justify-center gap-2 rounded-full h-12 px-6 bg-primary hover:bg-primary/90 transition-colors text-white text-sm font-bold leading-normal tracking-[0.015em] bg-gray-600 transform hover:-translate-y-0.5 active:translate-y-0 duration-200 cursor-pointer"
                onClick={(e) => {
                  e.preventDefault();
                  router.push("/books/new");
                }}
              >
                <span className="truncate">Novo Livro</span>
              </button>
            </div>

            <div className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50 shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-200 border-b border-gray-200">
                      <th className="px-6 py-4 text-gray-400 text-xs uppercase font-bold tracking-wider">
                        Título
                      </th>
                      <th className="px-6 py-4 text-gray-400 text-xs uppercase font-bold tracking-wider w-[250px]">
                        Autor
                      </th>
                      <th className="px-6 py-4 text-gray-400 text-xs uppercase font-bold tracking-wider w-[250px]">
                        Ano
                      </th>
                      <th className="px-6 py-4 text-gray-400 text-xs uppercase font-bold tracking-wider w-[250px]">
                        Categoria
                      </th>
                      <th className="px-6 py-4 text-gray-400 text-xs uppercase font-bold tracking-wider w-[180px] text-right">
                        Ações
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {books.length > 0 ? (
                      books.map((book) => (
                        <Book
                          key={book.book_id}
                          id={book.book_id}
                          title={book.title}
                          author_id={book.author_id}
                          author_name={book.author_name}
                          year={book.year}
                          category={book.category}
                          onDelete={handleDeleteBook}
                        />
                      ))
                    ) : (
                      <NoFound type="Livro" />
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default Authors;
