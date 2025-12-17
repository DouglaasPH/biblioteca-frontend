"use client";

// React
import { useEffect, useState } from "react";

// Nextjs
import { useRouter } from "next/navigation";

// Components
import Navbar from "@/components/Navbar";
import Loading from "@/components/Loading";

//request
import { createBook } from "@/lib/books_api";
import { getAuthors } from "@/lib/authors_api";

// Error http
import { handleError } from "@/utils/utils";

interface Autor {
  id: number;
  name: string;
  nationality: string;
  created_at: string;
  updated_at: string;
}

function NewBook() {
  const router = useRouter();

  const [authors, setAuthors] = useState<Autor[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const [newBook, setNewBook] = useState({
    title: "",
    author_id: -1,
    year: "",
    category: "",
  });

  const handleCreateBook = async () => {
    setIsLoading(true);
    if (
      newBook.title.length == 0 ||
      newBook.author_id !== -1 ||
      newBook.year.length > 0 ||
      newBook.category.length > 0
    ) {
      setIsLoading(false);
      alert("Favor, preencher todos os campos corretamente.");
      return;
    }

    try {
      await createBook(newBook);
      router.push("/books");
    } catch (error: any) {
      const path = handleError(error);
      router.push(path);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const loadAuthors = async () => {
      setIsLoading(true);

      try {
        const data = await getAuthors();
        setAuthors(data);
      } catch (error: any) {
        const path = handleError(error);
        router.push(path);
      } finally {
        setIsLoading(false);
      }
    };
    loadAuthors();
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
                  Novo Autor
                </h1>
                <p className="text-gray-500 text-base font-normal leading-normal max-w-xl">
                  Preencha os dados abaixo para cadastrar um novo autor no
                  sistema.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50 shadow-xl">
              <div className="overflow-x-auto">
                <div className="bg-white bg-surface-dark rounded-lg p-6 lg:p-10 shadow-sm border border-slate-100 border-border-dark">
                  <form className="flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-slate-900 text-base font-bold leading-normal">
                        Título *
                      </label>
                      <div className="relative group">
                        <input
                          className="form-input flex w-full min-w-0 resize-none overflow-hidden rounded-full text-slate-900 border border-slate-300 border-border-dark bg-slate-50 bg-background-dark h-14 px-6 text-base font-normal leading-normal placeholder:text-slate-400 placeholder:text-text-secondary focus:outline-0 focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
                          placeholder="Título"
                          type="text"
                          value={newBook.title}
                          onChange={(e) =>
                            setNewBook({ ...newBook, title: e.target.value })
                          }
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-slate-900 text-base font-bold leading-normal">
                        Autor *
                      </label>
                      <div className="relative group">
                        <select
                          className="form-input flex w-full min-w-0 resize-none overflow-hidden rounded-full text-slate-900 border border-slate-300 border-border-dark bg-slate-50 bg-background-dark h-14 px-6 text-base font-normal leading-normal placeholder:text-slate-400 placeholder:text-text-secondary focus:outline-0 focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
                          value={newBook.author_id}
                          onChange={(e) =>
                            setNewBook({
                              ...newBook,
                              author_id: Number(e.target.value),
                            })
                          }
                        >
                          <option value="">Selecione um autor</option>
                          {authors.map((author) => (
                            <option key={author.id} value={author.id}>
                              {author.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-slate-900 text-base font-bold leading-normal">
                        Ano *
                      </label>
                      <div className="relative group">
                        <input
                          className="form-input flex w-full min-w-0 resize-none overflow-hidden rounded-full text-slate-900 border border-slate-300 border-border-dark bg-slate-50 bg-background-dark h-14 px-6 text-base font-normal leading-normal placeholder:text-slate-400 placeholder:text-text-secondary focus:outline-0 focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
                          placeholder="Ano de lançamento do livro"
                          type="text"
                          value={newBook.year}
                          onChange={(e) =>
                            setNewBook({ ...newBook, year: e.target.value })
                          }
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-slate-900 text-base font-bold leading-normal">
                          Categoria *
                        </label>
                        <div className="relative group">
                          <input
                            className="form-input flex w-full min-w-0 resize-none overflow-hidden rounded-full text-slate-900 border border-slate-300 border-border-dark bg-slate-50 bg-background-dark h-14 px-6 text-base font-normal leading-normal placeholder:text-slate-400 placeholder:text-text-secondary focus:outline-0 focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
                            placeholder="Categoria do livro"
                            type="text"
                            value={newBook.category}
                            onChange={(e) =>
                              setNewBook({
                                ...newBook,
                                category: e.target.value,
                              })
                            }
                          />
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col-reverse sm:flex-row justify-end gap-4 pt-6 mt-4 border-t border-slate-100 border-border-dark">
                      <button
                        className="flex items-center justify-center gap-2 rounded-full h-12 px-6 bg-primary hover:bg-primary/90 transition-colors text-gray-600 text-sm font-bold leading-normal tracking-[0.015em] bg-white border border-gray-600 transform hover:-translate-y-0.5 active:translate-y-0 duration-200 cursor-pointer"
                        onClick={(e) => {
                          e.preventDefault();
                          router.push("/books");
                        }}
                      >
                        <span className="truncate">Cancelar</span>
                      </button>
                      <button
                        className="flex items-center justify-center gap-2 rounded-full h-12 px-6 bg-primary hover:bg-primary/90 transition-colors text-white text-sm font-bold leading-normal tracking-[0.015em] bg-gray-600 transform hover:-translate-y-0.5 active:translate-y-0 duration-200 cursor-pointer"
                        onClick={(e) => {
                          e.preventDefault();
                          handleCreateBook();
                        }}
                      >
                        <span className="truncate">Salvar</span>
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default NewBook;
