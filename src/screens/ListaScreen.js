import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';
// Traz o Botão e o Texto bonitos do React Native Paper
import { Button, Text } from 'react-native-paper';
// Repare no "../": dois pontos significam "volte uma pasta para trás" (sair de screens e ir para src)
import { SerieCard } from '../components/SerieCard';
import { buscarSeries } from '../services/api';

// Toda tela registrada na navegação recebe automaticamente o "navigation" dentro do props
export function ListaScreen(props) {
  // O "navigation" é o nosso controle remoto para trocar de tela
  const navigation = props.navigation;

  const [series, setSeries] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function carregar() {
      try {
        const dados = await buscarSeries();
        setSeries(dados);
      } catch (erro) {
        console.log('Erro ao buscar séries:', erro);
      } finally {
        setCarregando(false);
      }
    }

    carregar();
  }, []);

  if (carregando) {
    return (
      <View style={styles.centralizado}>
        <ActivityIndicator size="large" color="#6200ee" />
        <Text>Carregando séries...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Botão do Paper que leva para a tela de Favoritas */}
      <Button
        mode="contained"
        style={styles.botaoFavoritas}
        onPress={() => navigation.navigate('Favoritas')}
      >
        Ver Minhas Favoritas
      </Button>

      <FlatList
        data={series}
        keyExtractor={(item) => String(item.id)}
        renderItem={(info) => (
          <SerieCard
            serie={info.item}
            // Ao clicar no cartão, vai para a tela "Detalhes" levando a série clicada na bagagem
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
  centralizado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  botaoFavoritas: {
    marginBottom: 16,
  },
});