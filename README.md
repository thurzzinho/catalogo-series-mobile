# Catálogo de Séries (React Native + Rotas)

Aplicativo mobile desenvolvido em **React Native com Expo** para a disciplina de Desenvolvimento Mobile. O app consome dados da API pública do **TVMaze**, permite navegar entre telas, exibe uma interface estilizada com **React Native Paper** e salva séries favoritas localmente no celular com **AsyncStorage**.

## Funcionalidades

- Listagem de séries vindas da API do TVMaze
- Navegação entre telas (**Lista**, **Detalhes** e **Favoritas**)
- Exibição de sinopse, gêneros e pôster na tela de detalhes
- Salvamento local de séries favoritas no aparelho usando AsyncStorage
- Interface estilizada com componentes do React Native Paper

## Tecnologias utilizadas

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [React Native Paper](https://callstack.github.io/react-native-paper/)
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/)
- [TVMaze API](https://www.tvmaze.com/api)

## Pré-requisitos

- [Node.js](https://nodejs.org/)
- [Git](https://git-scm.com/)
- Aplicativo **Expo Go** instalado no celular (Android ou iOS)

## Como rodar o projeto

1. Clone este repositório:
   ```bash
   git clone https://github.com/thurzzinho/catalogo-series-mobile.git
   ```

2. Entre na pasta do projeto:
   ```bash
   cd catalogo-series-mobile
   ```

3. Instale as dependências:
   ```bash
   npm install
   ```

4. Inicie o servidor do Expo:
   ```bash
   npx expo start
   ```

5. Abra o **Expo Go** no celular (na mesma rede Wi-Fi do computador) e escaneie o QR Code exibido no terminal.