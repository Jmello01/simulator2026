# World Cup Simulator 2026

Simulador interativo da Copa do Mundo FIFA 2026, desenvolvido com HTML, CSS e JavaScript (React via CDN). A aplicação consome uma API real para buscar as 32 seleções participantes, simula toda a competição com regras oficiais e registra o campeão via POST.

![World Cup 2026](assets/images/bg-2026.png)

## Funcionalidades

### Fase de Grupos
- 32 seleções divididas aleatoriamente em **8 grupos** (A–H), com 4 times cada
- Cada grupo disputa **3 rodadas** com todos os confrontos possíveis (todos contra todos)
- Pontuação oficial: **vitória = 3 pts**, **empate = 1 pt**
- Critérios de desempate em ordem: pontos → saldo de gols → sorteio
- Exibição de todas as partidas e resultados de cada rodada, além da tabela de classificação

### Fase Eliminatória
Chaveamento seguindo o diagrama oficial:

| Confronto | Oitavas |
|-----------|---------|
| Esquerda  | 1ºA × 2ºB · 1ºC × 2ºD · 1ºE × 2ºF · 1ºG × 2ºH |
| Direita   | 1ºB × 2ºA · 1ºD × 2ºC · 1ºF × 2ºE · 1ºH × 2ºG |

- **Oitavas** → **Quartas** → **Semifinal** → **Final**
- Empates resolvidos com **disputa de pênaltis**

### Final Ao Vivo
Experiência interativa ao clicar em **▶ Assistir Final**:
- Placar animado em tempo real com cronômetro
- Campo com **10 jogadores animados** (5 por seleção) com trajetórias individuais em CSS
- Flash de **GOOOOOL!** nos minutos exatos do placar
- Intervalo entre os dois tempos
- Cobranças de pênaltis reveladas uma a uma (quando necessário)
- Revelação do campeão com troféu, confetes e bandeira

### Interface
- **Hero screen** com vídeo de fundo, troféu 3D interativo (efeito parallax), contagem regressiva para 11/06/2026 e carrossel de campeões históricos
- **Chaveamento simétrico** (bracket) com scroll horizontal
- Botão **Avançar →** para pular a animação e ir direto ao resultado

## Integração com API

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET    | `WorldCup/GetAllTeams` | Busca as 32 seleções oficiais |
| POST   | `WorldCup/FinalResult` | Registra o resultado da grande final |

Header obrigatório em todas as requisições: `git-user: jmello01`

Corpo do POST:
```json
{
  "equipeA": "<token>",
  "equipeB": "<token>",
  "golsEquipeA": 1,
  "golsEquipeB": 1,
  "golsPenaltyTimeA": 4,
  "golsPenaltyTimeB": 3
}
```

## Tecnologias

| Tecnologia | Uso |
|------------|-----|
| HTML5 | Estrutura e ponto de entrada |
| CSS3 | Animações `@keyframes`, nesting nativo, variáveis CSS |
| JavaScript ES6+ | Lógica de simulação e integração com API |
| React 18 (CDN) | Componentes, estado e ciclo de vida |
| Babel (CDN) | Transpilação de JSX no navegador |

## Estrutura do Projeto

```
wordCupSim/
├── assets/
│   ├── images/          # trophy.png, bg-2026.png, wordcup2026.png
│   └── video/           # hero-bg.mp4
├── src/
│   ├── app.js           # Lógica, simulação e componentes React
│   ├── style.css        # Estilos gerais, bracket, grupos
│   └── flm.css          # Estilos do modal Final Ao Vivo
├── index.html           # Ponto de entrada
└── README.md
```

## Como Executar

1. Clone o repositório
2. Abra `index.html` em qualquer navegador moderno
3. Clique em **Iniciar Simulação**
4. Após a simulação, clique em **▶ Assistir Final** no champion box para assistir à final ao vivo

> Não requer instalação, build ou servidor — funciona direto no navegador.
