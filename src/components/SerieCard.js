import { Image, StyleSheet, Text, View } from 'react-native';

// "props" são os dados que o componente recebe de fora (como os parâmetros de uma função)
export function SerieCard(props) {
  const serie = props.serie;

  // Começamos dizendo que não tem nota; se tiver na API, trocamos pelo número
  let nota = 'Sem nota';
  if (serie.rating && serie.rating.average) {
    nota = serie.rating.average;
  }

  return (
    <View style={styles.cartao}>
      <Image
        source={{ uri: serie.image.medium }}
        style={styles.poster}
      />

      <View style={styles.info}>
        <Text style={styles.titulo}>{serie.name}</Text>
        <Text style={styles.texto}>Nota: {nota}</Text>
        <Text style={styles.texto}>Status: {serie.status}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cartao: {
    flexDirection: 'row', // Deixa a imagem na esquerda e os textos na direita
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 10,
    marginBottom: 12,
  },
  poster: {
    width: 75,
    height: 110,
    borderRadius: 6,
    marginRight: 12,
  },
  info: {
    flex: 1, // Faz a caixa de texto ocupar o espaço que sobrou ao lado da foto
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'SemiBold',
    marginBottom: 6,
  },
  texto: {
    fontSize: 14,
    color: '#555555',
    marginBottom: 4,
  },
});