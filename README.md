# 📚 Frontend – Biblioteca Acadêmica

Este repositório contém o **frontend** do projeto **Biblioteca Acadêmica**, desenvolvido em **Next.js** com **Tailwind CSS**, responsável por consumir a API backend e permitir o gerenciamento de **Autores** e **Livros**.

---

## 🎯 Objetivo do Frontend

Fornecer uma interface web simples e funcional que permita:

- Listar, criar, editar e excluir **Autores**
- Listar, criar, editar e excluir **Livros**
- Relacionar livros a autores
- Consumir dados reais da API via HTTP

O foco do projeto é praticar **CRUD**, **integração com API REST** e **organização básica de um projeto Next.js**.

---

## 🛠️ Tecnologias Utilizadas

- **Next.js**
- **React.js**
- **Tailwind CSS**
- **Fetch API** (requisições HTTP)
- **TypeScript**

---

## 📁 Estrutura de Pastas

```bash
biblioteca-frontend/
 ├─ app/
 │   ├─ authors/
 │   │   ├─ page.tsx
 │   │   ├─ new/page.tsx
 │   │   └─ [id]/page.tsx
 │   ├─ books/
 │   │   ├─ page.tsx
 │   │   ├─ new/page.tsx
 │   │   └─ [id]/page.tsx
 │   ├─ layout.tsx
 │   └─ page.tsx
 ├─ lib/
 │   └─ authors_api.ts
 │   └─ books_api.ts
 ├─ public/
 │   └─ pencil.svg
 │   └─ trash-2.svg
 ├─ utils/
 │   └─ utils.ts
 ├─ .gitignore
 ├─ eslint.config.mjs
 ├─ next-env.d.ts
 ├─ next.config.ts
 ├─ package.json
 ├─ package-lock.json
 ├─ postcss.config.mjs
 ├─ README.md
 ├─ tsconfig.json
```

> A estrutura pode variar, desde que o projeto esteja organizado e funcional.

---

## 🧭 Rotas da Aplicação

| Rota            | Descrição           |
| --------------- | ------------------- |
| `/authors`      | Listagem de autores |
| `/authors/new`  | Cadastro de autor   |
| `/authors/[id]` | Edição de autor     |
| `/books`        | Listagem de livros  |
| `/books/new`    | Cadastro de livro   |
| `/books/[id]`   | Edição de livro     |

---

## 🧩 Funcionalidades Implementadas

### 👤 Autores

- Listar autores
- Cadastrar novo autor
- Editar autor existente
- Excluir autor

Campos:

- **Nome** (obrigatório)
- Nacionalidade (obrigatório)

---

### 📘 Livros

- Listar livros
- Cadastrar novo livro
- Editar livro existente
- Excluir livro

Campos:

- **Título** (obrigatório)
- Autor (obrigatório)
- Ano (obrigatório)
- Categoria (obrigatório)

---

## 🔗 Integração com o Backend

O frontend consome a API desenvolvida em **Express.js**.

> Certifique-se de que o backend esteja rodando antes de iniciar o frontend.

---

## ▶️ Como Rodar o Projeto

### Pré-requisitos

- Node.js (versão 18 ou superior recomendada)
- Backend da Biblioteca rodando localmente

### Passos

```bash
# instalar dependências
npm install

# iniciar o servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em: **http://localhost:3000**

```

```

---

## ✅ Requisitos Atendidos

- [x] CRUD de Autores
- [x] CRUD de Livros
- [x] Integração real com API REST
- [x] Uso de rotas com App Router do Next.js

---

## ⭐ Funcionalidades Bônus

- Exibição do nome do autor junto ao livro

---

## 📌 Observações

Este frontend tem foco **educacional**, priorizando funcionamento e integração com a API, não design avançado.

---

👨‍💻 Projeto desenvolvido para fins acadêmicos – CRUD Biblioteca

```

```
