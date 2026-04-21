# World Cup Simulator 2026 - FIFA Edition 🏆

Um simulador interativo e imersivo da Copa do Mundo de 2026, desenvolvido com foco em experiência do usuário (UX), design premium e precisão nas regras oficiais da FIFA (48 seleções).

![World Cup 2026](assets/images/bg-2026.png)

## ✨ Principais Características

- **Formato 48 Seleções**: Simulação completa com 12 grupos e a nova fase de "Mata-mata de 32".
- **Lógica Híbrida de API**: Integração em tempo real com a API Geopost para buscar seleções oficiais e registrar resultados finais.
- **Interface Premium**:
  - Efeito Parallax 3D no Troféu.
  - Vídeo de fundo com controles de áudio.
  - Chaveamento (Bracket) simétrico com scroll horizontal.
  - Carrossel de campeões históricos com links dinâmicos para a Wikipedia.
- **Clean Code**: Arquitetura modular utilizando React (via CDN) e CSS modular com nesting nativo.

## 🚀 Tecnologias Utilizadas

- **HTML5 & CSS3**: Estilização avançada, animações `@keyframes` e variáveis CSS.
- **JavaScript (ES6+)**: Lógica de simulação, manipulação de DOM e integração com API.
- **React 18**: Gerenciamento de estado e componentes de UI.
- **Babel**: Transpilação de JSX em tempo real para compatibilidade no navegador.

## 📂 Estrutura do Projeto

```text
/wordCupSim
├── assets/
│   ├── images/     # Imagens, Troféu, Planos de Fundo
│   └── video/      # Vídeo de fundo em alta resolução
├── src/
│   ├── app.js      # Lógica de negócio, API e Componentes React
│   └── style.css   # Documentação de estilos e animações
├── index.html      # Ponto de entrada da aplicação
└── README.md       # Documentação do projeto
```

## 🛠️ Como Executar

1. Clone o repositório ou baixe os arquivos.
2. Certifique-se de que os arquivos de mídia (`assets/`) estão nos diretórios corretos.
3. Abra o arquivo `index.html` em qualquer navegador moderno.
4. Clique em **"Iniciar Simulação"** para ver a magia acontecer!

## 📡 API e Integração

O projeto consome a API da **Geopost Energy**:
- **GET** `GetAllTeams`: Carregamento das seleções oficiais.
- **POST** `FinalResult`: Registro do campeão mundial gerado na sua simulação.

---
Desenvolvido com ❤️ para fãs de futebol e tecnologia.
