# Portfólio React Native

Este é um projeto simples de portfólio desenvolvido em **React Native**, mostrando minhas redes sociais e habilidades. Ele utiliza o **Stack Navigator** para navegação entre telas.

---

## Estrutura do Projeto

src/
  components/          # Componentes reutilizáveis
    ButtonComponent/   # Botão customizado
    ImageProfile/      # Componente de imagem de perfil
    TextComponent/     # Componente de texto customizado
  routes/
    stack.routes.tsx   # Configuração do Stack Navigator
  screens/
    MainScreen/        # Tela principal com redes sociais
    SkillScreen/       # Tela com skills
App.tsx                # Ponto de entrada do aplicativo
declarations.d.ts      # Declarações TypeScript


---

## Funcionalidades

- Exibe minhas redes sociais.
- Botão para navegar para a tela de **Skills**.
- Navegação gerenciada pelo **React Navigation (Stack Navigator)**.
- Componentes reutilizáveis para botões, imagens de perfil e textos.

---

## Tecnologias Utilizadas

- **React Native**
- **TypeScript**
- **React Navigation**
- **Expo**

---

## Como Rodar o Projeto

1. Clone o repositório:
```bash
    git clone https://github.com/WillianAmorim/app-portifolio
    cd nome-do-projeto
    npm install
    # ou
    yarn install
    npx expo start
    # ou
    expo start
```
