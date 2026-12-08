import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { SerieCard } from './src/components/Seriecard';
import { buscarSeries } from './src/services/api';

export default function App() {
  // 1. "series" guarda a lista que vai vir da API (começa vazia: [])
  const [series, setSeries] = useState([]);
  // 2. "carregando" controla se mostramos a rodinha de loading (começa verdadeiro: true)
  const [carregando, setCarregando] = useState(true);

  // 3. useEffect roda automaticamente assim que a tela abre
  useEffect(() => {
    async function carregar() {
      try {
        const dados = await buscarSeries();
        setSeries(dados); // Salva as séries na memória da tela
      } catch (erro) {
        console.log('Erro ao buscar séries:', erro);
      } finally {
        setCarregando(false); // Terminou de carregar, esconde o loading
      }
    }

    carregar();
  }, []); // Esse [] vazio no final significa: "rode apenas 1 vez quando abrir"

  // Enquanto estiver carregando, mostra uma tela simples de espera
  if (carregando) {
    return (
      <View style={styles.centralizado}>
        <ActivityIndicator size="large" color="#e67e22" />
        <Text>Carregando séries...</Text>
      </View>
    );
  }

  // Quando terminar de carregar, mostra a lista de séries
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Catálogo de Séries</Text>

      <FlatList
        data={series}
        keyExtractor={(item) => String(item.id)}
        renderItem={(info) => <SerieCard serie={info.item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eeeeee',
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  centralizado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
});