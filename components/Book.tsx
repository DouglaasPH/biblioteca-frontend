// Nextjs
import Image from "next/image";
import { useRouter } from "next/navigation";

// images
import TrashVector from "../public/trash-2.svg";
import PencilVector from "../public/pencil.svg";

interface Props {
  id: number;
  title: string;
  author_id: string;
  author_name: string;
  year: string;
  category: string;
  onDelete: (id: number) => void;
}

function Book(book: Props) {
  const router = useRouter();

  return (
    <tr className="group hover:bg-gray-100 transition-colors">
      <td className="px-6 py-4">
        <div className="flex items-center gap-4">
          <div className="flex flex-col">
            <span className="text-gray-800 text-sm font-semibold">
              {book.title}
            </span>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <span className="text-gray-600 text-sm font-medium">
          {book.author_name}
        </span>
      </td>
      <td className="px-6 py-4">
        <span className="text-gray-600 text-sm font-medium">{book.year}</span>
      </td>
      <td className="px-6 py-4">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-500 text-white border border-gray-600">
          {book.category}
        </span>
      </td>
      <td className="px-6 py-4 text-right">
        <div className="flex items-center justify-end gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
          <button
            className="p-2 rounded-lg text-black hover:bg-primary hover:text-[#102217] transition-all hover:cursor-pointer"
            title="Editar"
          >
            <Image
              src={PencilVector}
              alt="Editar"
              className="size-5"
              onClick={(e) => {
                e.preventDefault();
                router.push(
                  `/books/${book.id}?title=${book.title}&author_id=${book.author_id}&year=${book.year}&category=${book.category}`
                );
              }}
            />
          </button>
          <button
            className="p-2 rounded-lg text-white hover:bg-red-500/20 hover:text-red-400 transition-all hover:cursor-pointer"
            title="Excluir"
            onClick={() => book.onDelete(book.id)}
          >
            <Image src={TrashVector} alt="Remover" className="size-5" />
          </button>
        </div>
      </td>
    </tr>
  );
}

export default Book;
