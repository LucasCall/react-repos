# React Routes - GitHub Repo Tracker

Aplicativo React que permite adicionar repositórios do GitHub, salvar a lista no navegador e visualizar detalhes com as issues do repositório selecionado.

## O que o projeto faz

- Adiciona repositórios pelo formato `owner/repo`
- Valida repositórios duplicados e entradas vazias
- Persiste a lista no `localStorage`
- Navega entre tela inicial e detalhes via React Router
- Lista issues do repositório com paginação

## Tecnologias

- React
- React Router
- Styled Components
- React Icons
- Consumo da API pública do GitHub

## Como rodar

1. Instale as dependências:

```bash
npm install
```

2. Inicie o projeto:

```bash
npm start
```

## Scripts úteis

- `npm start`: inicia o servidor de desenvolvimento
- `npm run build`: gera a versão de produção
- `npm test`: roda os testes em modo watch (se houver)
