// Traz a ferramentapara criar estilos
import { StyleSheet } from 'react-native';

// Traz o "Cartão e o "Texto já prontos e bonitos da biblioteca React Native Paper
import { Card, Text } from 'react-native-paper';

// Cria um bloco reutilizável chamado SerieCard.
export function SerieCard(props) {
// "props" é como uma sacola com as informações que quem chamou esse cartão enviou para cá.
  // Tira a série de dentro da sacola "props" para ficar mais fácil de usar no código
  const serie = props.serie;

  // Começa dizendo que a série não tem nota (caso a internet não traga esse número)
  let nota = 'Sem nota';

  // Se existir uma avaliação e uma média dentro dos dados da série, troca o texto pelo número real
  if (serie.rating && serie.rating.average) {
    nota = serie.rating.average;
  }

 // Tudo o que está dentro do return é o que vai aparecer na tela.
  // O <Card> abre a caixa do cartão já com bordas arredondadas, sombra e fundo branco.
  return (
    <Card style={styles.cartao} onPress={props.aoClicar}>
      <Card.Cover source={{ uri: serie.image.medium }} />
      <Card.Title title={serie.name} />
      <Card.Content>
        <Text>Nota: {nota}</Text>
        <Text>Status: {serie.status}</Text>
      </Card.Content>
    </Card>
  );
}

// A única regra de aparência criada manualmente 
const styles = StyleSheet.create({
  cartao: {
    // espaço de 16 pixels embaixo de cada cartão para eles não ficarem grudados
    marginBottom: 16,
  },
});