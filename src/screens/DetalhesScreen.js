import { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet } from 'react-native';
import { Button, Text } from 'react-native-paper';
// Traz as duas funções do nosso arquivo de AsyncStorage
import { alternarFavorita, ehFavorita } from '../storage/favoritos';

export function DetalhesScreen(props) {
  // Pega a série que veio na "bagagem" (params) da tela anterior
  const serie = props.route.params.serie;

  // Guarda na memória da tela se essa série está favoritada ou não (começa como falso)
  const [favoritada, setFavoritada] = useState(false);

  // Assim que a tela abre, pergunta para o AsyncStorage se essa série já estava salva
  useEffect(() => {
    async function verificar() {
      const resultado = await ehFavorita(serie.id);
      setFavoritada(resultado);
    }

    verificar();
  }, []);

  // Função chamada quando o usuário aperta o botão de favoritar
  async function aoClicarFavoritar() {
    // Salva ou remove do AsyncStorage e guarda a resposta (true ou false)
    const novoEstado = await alternarFavorita(serie);
    // Atualiza o botão na tela na mesma hora
    setFavoritada(novoEstado);
  }

  // A API do TVMaze manda a sinopse com tags HTML (tipo <p> e <b>).
  // Esse comando remove essas tags para mostrar apenas o texto limpo.
  let sinopseLimpa = 'Sem sinopse disponível.';
  if (serie.summary) {
    sinopseLimpa = serie.summary.replace(/<[^>]+>/g, '');
  }

  return (
    // ScrollView permite rolar a tela para baixo se o texto da sinopse for grande
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: serie.image.medium }}
        style={styles.poster}
      />

      {/* variant="headlineMedium" já deixa o título no tamanho ideal do Paper */}
      <Text variant="headlineMedium" style={styles.titulo}>
        {serie.name}
      </Text>

      <Text style={styles.info}>
        Gêneros: {serie.genres.join(', ')}
      </Text>

      {/* Botão que muda de cor e de texto dependendo se está favoritada ou não */}
      <Button
        mode={favoritada ? 'outlined' : 'contained'}
        style={styles.botao}
        onPress={aoClicarFavoritar}
      >
        {favoritada ? 'Remover dos Favoritos' : 'Salvar nos Favoritos'}
      </Button>

      <Text variant="titleMedium" style={styles.subtitulo}>
        Sinopse
      </Text>
      <Text style={styles.sinopse}>{sinopseLimpa}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 16,
  },
  poster: {
    width: 180,
    height: 260,
    borderRadius: 10,
    alignSelf: 'center', // Centraliza a imagem na horizontal
    marginBottom: 16,
  },
  titulo: {
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  info: {
    textAlign: 'center',
    color: '#666666',
    marginBottom: 16,
  },
  botao: {
    marginBottom: 20,
  },
  subtitulo: {
    fontWeight: 'bold',
    marginBottom: 6,
  },
  sinopse: {
    fontSize: 15,
    lineHeight: 22, // Espaço entre as linhas do texto para ficar gostoso de ler
    color: '#333333',
    marginBottom: 30,
  },
});