// Endereço base da API pública do TVMaze
const BASE_URL = 'https://api.tvmaze.com';

// Função assíncrona (porque buscar dados na internet leva um tempo)
export async function buscarSeries() {
  // 1. Faz o pedido (requisição) para a API
  const resposta = await fetch(`${BASE_URL}/shows`);

  // 2. Verifica se o servidor respondeu com sucesso (código 200 OK)
  if (!resposta.ok) {
    throw new Error('Não foi possível buscar as séries.');
  }

  // 3. Converte a resposta de texto bruto para um array JavaScript (JSON)
  const dados = await resposta.json();

  // 4. Retorna apenas as 15 primeiras séries para o app ficar leve nos testes
  return dados.slice(0, 15);
}