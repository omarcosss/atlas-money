# Atlas Money 💸

Bem-vindo ao **Atlas Money**, o seu simulador de planejamento financeiro inteligente!

🌐 **Veja o projeto online:** [atlasmoney.marcosc.dev](https://atlasmoney.marcosc.dev)

> **Nota:** Este projeto é uma variante do projeto original "Planej.ai", construído com o objetivo de criar um **Educador Financeiro Inteligente** como parte do curso **"Santander 2026 - AI React Front-end"**.

## 🚀 O que o projeto faz
O Atlas Money é uma aplicação web focada em ajudar as pessoas a planejarem seu futuro financeiro. Através de um formulário passo a passo simples e intuitivo, o usuário insere informações como:
- Renda mensal e despesas fixas
- Empréstimos e financiamentos ativos
- O objetivo financeiro que deseja alcançar (ex: Comprar um carro, fazer uma viagem) e o tempo desejado.

Com esses dados, o aplicativo calcula um cenário financeiro e interage com um chat inteligente para fornecer *insights* e orientações totalmente personalizadas de como atingir sua meta.

---

## 🛠️ Quais tecnologias foram usadas
A aplicação foi construída utilizando ferramentas modernas e focadas em performance e acessibilidade:
- **React 19** com **TypeScript**
- **Vite** (para um ambiente de desenvolvimento super rápido)
- **Tailwind CSS v4** (para estilização utilitária e ágil)
- **React Aria Components** (para componentes acessíveis e robustos nativamente)
- **Phosphor Icons** (pacote de ícones)
- **React Router Dom** (para navegação)

---

## ✨ Qual melhoria foi implementada
Durante o desenvolvimento do desafio, foquei em entregar não apenas funcionalidade, mas uma experiência premium. As principais melhorias implementadas foram:
- **Novo Estilo e Layout**: Criei uma interface moderna, amigável e com *micro-interações*, tornando o preenchimento de dados financeiros algo leve e agradável (fuga do padrão de planilhas complexas).
- **Acessibilidade com React Aria**: Utilização nativa da biblioteca *React Aria Components* para garantir que botões, barras de progresso, *meters* e modais sejam completamente acessíveis para leitores de tela e navegação por teclado.
- **Refatoração e Componentização Avançada**: O projeto foi inteiramente reorganizado, separando os componentes de UI (Shared) dos componentes de regra de negócio (Features), mantendo arquivos estritamente coesos e escaláveis.

---

## 💻 Como executar a aplicação

Siga os passos abaixo para rodar o projeto na sua máquina local:

1. **Clone o repositório**
2. **Instale as dependências** (recomenda-se utilizar o `pnpm`):
   ```bash
   pnpm install
   ```
3. **Inicie o servidor de desenvolvimento**:
   ```bash
   pnpm dev
   ```
4. Acesse `http://localhost:5173` no seu navegador.

---

## 🧪 Como testar o fluxo principal

1. **Página Inicial**: Acesse a aplicação e você verá a tela de introdução do formulário.
2. **Preenchimento**: Responda as perguntas passo a passo (renda, gastos, empréstimos e meta).
3. **Resultados e Insights**: Ao finalizar, você será levado para a página de Resultados. Veja a leitura do seu perfil e interaja com o Chat Integrado fazendo perguntas sobre como acelerar seu objetivo.
4. **Histórico**: Navegue até a aba "Histórico" (pelo cabeçalho) para ver suas simulações anteriores salvas no armazenamento local.

---

## 🧠 O que eu aprendi durante o desafio
Durante este desafio, aprimorei profundamente meus conhecimentos nas seguintes áreas:
- **Acessibilidade em UI**: Aprendi a utilizar a biblioteca *React Aria Components*, compreendendo o quanto ela facilita a criação de componentes semanticamente corretos sem sacrificar a flexibilidade visual do *TailwindCSS*.
- **Gerenciamento de Estado de Formulários Multi-etapas**: Lidar com formulários fracionados exige um bom planejamento para manter a experiência fluida sem perder contexto dos dados digitados (salvamento no decorrer do fluxo).
- **Clean Code e Arquitetura de Pastas**: A importância de manter uma estrutura de pastas organizada (como a separação entre `shared` e `features`), o que provou ser crucial para a legibilidade a longo prazo.
