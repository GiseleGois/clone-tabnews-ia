import Confete from "./confete";

// Regera a página no máximo a cada 60 segundos (ISR): o HTML é servido
// pronto do cache e a API do TabNews não é chamada a cada requisição.
export const revalidate = 60;

const URL_CONTEUDOS =
  "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new";

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(URL_CONTEUDOS, {
      next: { revalidate },
      signal: AbortSignal.timeout(5000),
    });

    if (!resposta.ok) {
      return null;
    }

    const total = Number.parseInt(
      resposta.headers.get("x-pagination-total-rows"),
      10,
    );

    return Number.isNaN(total) ? null : total;
  } catch {
    return null;
  }
}

export default async function Page() {
  const total = await buscarTotalDeConteudos();

  return (
    <main className="em-construcao">
      <Confete />
      <h1>Home quebrada</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>
      <p>
        {total === null
          ? "Total de conteúdos publicados indisponível no momento."
          : `${total.toLocaleString("pt-BR")} conteúdos publicados no TabNews.`}
      </p>
      <a href="https://www.tabnews.com.br">Acesse o site oficial do TabNews</a>
    </main>
  );
}
