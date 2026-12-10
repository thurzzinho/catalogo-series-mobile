import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import { SerieCard } from '../components/SerieCard';
import { listarFavoritas } from '../storage/favoritos';

export function FavoritasScreen(props) {
  const navigation = props.navigation;

  // Guarda na memória a lista de séries favoritas lidas do celular
  const [favoritas, setFavoritas] = useState([]);

  // Função que vai no AsyncStorage e atualiza a lista na tela
  async function carregarFavoritas() {
    const dados = await listarFavoritas();
    setFavoritas(dados);
  }

  useEffect(() => {
    // Toda vez que esta tela ganhar foco (abrir ou quando você voltar para ela),
    // recarrega a lista para mostrar alterações recentes
    const pararDeOuvir = navigation.addListener('focus', () => {
      carregarFavoritas();
    });

    // Limpa o "ouvinte" quando a tela deixar de existir
    return pararDeOuvir;
  }, [navigation]);

  // Se ainda não tiver nenhuma série favoritada, mostra uma mensagem
  if (favoritas.length === 0) {
    return (
      <View style={styles.vazio}>
        <Text variant="titleMedium">Você ainda não favoritou nenhuma série.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={favoritas}
        keyExtractor={(item) => String(item.id)}
        renderItem={(info) => (
          <SerieCard
            serie={info.item}
            // Permite clicar na série favorita para abrir os Detalhes dela também
            aoClicar={() => navigation.navigate('Detalhes', { serie: info.item })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eeeeee',
    padding: 16,
  },
  vazio: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
});