# 📦 PC Box Store API

Projeto desenvolvido como parte dos estudos para aprimorar habilidades em **Node.js** e **TypeScript**. A aplicação funciona como um integrador, consumindo dados de produtos através de uma API externa, formatando essas informações e preparando estruturas para o armazenamento de dados.

## 🎯 Funcionalidades

- Busca de produtos individuais por ID através de API.
- Listagem e filtragem de produtos.
- Exibição de dados formatados no console para melhor legibilidade.
- Tratamento avançado de erros customizados (ex: `APIError`, `LocalBoxError`).
- *Em desenvolvimento: Armazenamento local de produtos em arquivos JSON (`LocalStoreService`).*

## 🚀 Tecnologias e Arquitetura

- **Node.js** & **TypeScript**
- **Programação Orientada a Objetos (POO):** Estruturação do código utilizando Classes, Interfaces e Segregação de Responsabilidades.
- **Camadas do Projeto:**
  - `Models`: Tipagens, Interfaces e Classes de Erro (ex: `Product`, `LocalProduct`).
  - `Services`: Lógica de integração e regras de negócio (ex: `StoreApiService`).
  - `Utils`: Funções auxiliares (ex: formatação de textos).

## ⚙️ Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:
- Git
- Node.js (versão 18 ou superior)

## 🛠️ Como executar o projeto

1. Clone o repositório e acesse a pasta do projeto:
   ```bash
   git clone https://github.com/MariaAlineMees/pc-box-store-api.git
   cd pc_box_store_api
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Rode o projeto em modo de desenvolvimento (compila o TypeScript e executa):
   ```bash
   npm run dev
   ```
4. Para gerar o build de produção e executar a versão final:
   ```bash
   npm run build
   npm run start
   ```

## 🗂️ Estrutura de Pastas (Resumo)

A organização segue princípios de clean code para facilitar a manutenção e escalabilidade do projeto, separando o ponto de entrada (`main.ts`) dos domínios da aplicação (`models`, `services`, `utils`).