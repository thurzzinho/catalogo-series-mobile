import AsyncStorage from '@react-native-async-storage/async-storage';
// permite salvar e ler dados no celular

// nome para o lugar onde vaõ ser salvas as séries favoritas
const CHAVE_FAVORITAS = '@SeriesApp:favoritos';

// essa função ler todas as séries que ja estão como favoritas
export async function listarFavoritas() {
    //vai no lugar e pega o texto que está salvo e como pode demorar um pouco, tem o await
    
    const textoSalvo = await AsyncStorage.getItem(CHAVE_FAVORITAS)


    // se não tive nada salv, devolve a lista vazia ja que não tem nada
    if (!textoSalvo) {
        return[];
    }

    // se tiver algo salvo, pega o texto, trasnforma em lista e devolve
    return JSON.parse(textoSalvo);
}

    //Função para verificar se uma série esta marcada como favorita
    export async function ehFavorita(idDaSerie) {
        const lista = await listarFavoritas();

        //.some() Pergunta: existe no mínimo um ítem na lista com o mesmo id?
        return lista.some((item) => item.id === idDaSerie);
    }

    // Função que adiciona a série nos favoritos (se não estiver) ou remove (se já estiver)
export async function alternarFavorita(serie) {
  // Primeiro, pega a lista atual do celular
  const listaAtual = await listarFavoritas();

  // Descobre se essa série já está na lista
  const jaEstaNaLista = listaAtual.some((item) => item.id === serie.id);

  let novaLista;

  if (jaEstaNaLista) {
    // Se já estava, cria uma lista nova deixando essa série de fora (ou seja, remove ela)
    novaLista = listaAtual.filter((item) => item.id !== serie.id);
  } else {
    // Se não estava, cria uma lista nova copiando tudo que já tinha (...listaAtual) + a série nova
    novaLista = [...listaAtual, serie];
  }

  // Transforma a nova lista em texto e salva por cima na gaveta do celular
  await AsyncStorage.setItem(CHAVE_FAVORITAS, JSON.stringify(novaLista));

  // Devolve true se acabou de favoritar, ou false se acabou de remover
  return !jaEstaNaLista;
}