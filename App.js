// NavigationContainer é a "caixa principal" que controla todas as rotas do app
import { NavigationContainer } from '@react-navigation/native';
// createNativeStackNavigator cria a navegação em "pilha" (uma tela abre em cima da outra)
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// PaperProvider entrega o visual do React Native Paper para todas as telas
import { PaperProvider } from 'react-native-paper';

// Importa as nossas 3 telas
import { DetalhesScreen } from './src/screens/DetalhesScreen';
import { FavoritasScreen } from './src/screens/FavoritasScreen';
import { ListaScreen } from './src/screens/ListaScreen';

// Cria o controlador da pilha de telas
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        {/* Stack.Navigator guarda todas as telas. A primeira da lista é a tela inicial! */}
        <Stack.Navigator>
          <Stack.Screen
            name="Lista"
            component={ListaScreen}
            options={{ title: 'Catálogo de Séries' }}
          />
          <Stack.Screen
            name="Detalhes"
            component={DetalhesScreen}
            options={{ title: 'Detalhes da Série' }}
          />
          <Stack.Screen
            name="Favoritas"
            component={FavoritasScreen}
            options={{ title: 'Minhas Favoritas' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}