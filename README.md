# Backend JWT Trio

API REST com autenticação JWT, construída com Node.js, Express, TypeScript, Prisma e MariaDB/MySQL.

## Tecnologias

- **Node.js** + **TypeScript**
- **Express 5**
- **Prisma ORM** (MariaDB/MySQL)
- **JWT** para autenticação
- **bcryptjs** para hash de senhas

## Pré-requisitos

- Node.js 18+
- MariaDB ou MySQL rodando localmente

## Como rodar o projeto

### 1. Clone o repositório e instale as dependências

```bash
git clone <url-do-repo>
cd backend_jwt_trio
npm install
```

### 2. Configure as variáveis de ambiente

Copie o arquivo `.env.example` e preencha com seus dados:

```bash
cp .env.example .env
```

```env
DATABASE_URL="mysql://root:sua_senha@localhost:3306/nome_do_banco"
JWT_SECRET="sua_chave_secreta_longa_e_segura"
PORT=3000
```

### 3. Execute as migrations do banco de dados

```bash
npm run db:migrate
npm run db:generate
```

### 4. Inicie o servidor em modo desenvolvimento

```bash
npm run dev
```

O servidor estará disponível em `http://localhost:3000`.

---

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia em modo desenvolvimento com hot reload |
| `npm run build` | Compila o TypeScript para JavaScript |
| `npm start` | Inicia a versão compilada (produção) |
| `npm run db:migrate` | Cria e aplica as migrations do banco |
| `npm run db:generate` | Gera o Prisma Client |

---

## Endpoints da API

### Usuários — `/users`

| Método | Rota | Autenticação | Descrição |
|---|---|---|---|
| POST | `/users/register` | Não | Cadastra um novo usuário |
| POST | `/users/login` | Não | Autentica e retorna o token JWT |
| GET | `/users/me` | Sim | Retorna os dados do usuário logado |

### Categorias — `/categories`

| Método | Rota | Autenticação | Descrição |
|---|---|---|---|
| GET | `/categories` | Não | Lista todas as categorias |
| GET | `/categories/:id` | Não | Busca uma categoria por ID |
| POST | `/categories` | Sim | Cria uma nova categoria |
| DELETE | `/categories/:id` | Sim | Remove uma categoria |

### Jogos — `/games`

| Método | Rota | Autenticação | Descrição |
|---|---|---|---|
| GET | `/games` | Não | Lista todos os jogos |
| GET | `/games/:id` | Não | Busca um jogo por ID |
| POST | `/games` | Sim | Cria um novo jogo |
| PUT | `/games/:id` | Sim | Atualiza um jogo |
| DELETE | `/games/:id` | Sim | Remove um jogo |

> Rotas marcadas com **Sim** exigem o header: `Authorization: Bearer <token>`

---

## Modelo de dados

```
User
  id, username, email, password, createdAt, updatedAt

Category
  id, name

Game
  id, title, categoryId, userId, createdAt, updatedAt
```

---

## Exemplos de uso

### Cadastro

```bash
POST /users/register
Content-Type: application/json

{
  "username": "pedro",
  "email": "pedro@email.com",
  "password": "senha123"
}
```

### Login

```bash
POST /users/login
Content-Type: application/json

{
  "email": "pedro@email.com",
  "password": "senha123"
}
```

Resposta:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Criar jogo (autenticado)

```bash
POST /games
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "The Last of Us",
  "categoryId": 1
}
```
