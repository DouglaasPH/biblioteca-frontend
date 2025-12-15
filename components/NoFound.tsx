interface Props {
  type: string;
}

function NoFound({ type }: Props) {
  return (
    <tr>
      <td colSpan={type == "Autor" ? 3 : 5} className="h-48">
        <div className="flex flex-col items-center justify-center text-center gap-2 h-full">
          <h4 className="font-semibold text-xl text-gray-700">
            Nenhum {type} cadastrado.
          </h4>
          <p className="text-gray-400">
            Nenhum {type} cadastrado no momento. Tente adicionar um {type}.
          </p>
        </div>
      </td>
    </tr>
  );
}

export default NoFound;
