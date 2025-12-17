"use client";

//Nextjs
import { useParams } from "next/navigation";

interface Type {
  status_code: string;
  title: string;
  description: string;
}

function ErrorPage() {
  const { error_code } = useParams();

  const errorTypes: Type[] = [
    {
      status_code: "400",
      title: "Requisição inválida",
      description:
        "Sua solicitação não pôde ser processada porque algumas das informações enviadas são inválidas ou incompletas. Verifique os dados e tente novamente.",
    },
    {
      status_code: "404",
      title: "Página não encontrada",
      description:
        "Desculpe, não foi possível encontrar a página que você procura. Ela pode ter sido movida ou removida. Verifique o endereço ou retorne à página inicial.",
    },
    {
      status_code: "500",
      title: "Erro interno do servidor",
      description:
        "Algo deu errado do nosso lado. Nossa equipe técnica foi notificada e está trabalhando para corrigir o problema. Tente novamente mais tarde.",
    },
    {
      status_code: "502",
      title: "Gateway inválido",
      description:
        "O servidor encontrou um problema temporário ao processar sua solicitação. Aguarde alguns instantes e tente novamente.",
    },
    {
      status_code: "503",
      title: "Serviço indisponível",
      description:
        "A biblioteca está em manutenção ou enfrentando um alto volume de acessos no momento. Tente novamente em breve — voltaremos em instantes!",
    },
  ];

  const currentErrorType: Type | undefined = errorTypes.find((errorType) => {
    return errorType.status_code === error_code;
  });

  return (
    <main className="h-screen w-full flex flex-col justify-start pt-20 items-center gap-10 text-center px-5">
      <section className="flex flex-col gap-6">
        <h1 className="text-8xl font-bold text-gray-400">
          {currentErrorType !== undefined ? currentErrorType.status_code : null}
        </h1>
        <h3 className="text-xl font-semibold text-gray-900">
          {currentErrorType !== undefined ? currentErrorType.title : null}
        </h3>
        <p className="text-muted-foreground">
          {currentErrorType !== undefined ? currentErrorType.description : null}
        </p>
      </section>
    </main>
  );
}

export default ErrorPage;
