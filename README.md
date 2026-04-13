# Backend Node.js - Prova Faculdade



- Docker Compose
- 2 bancos de dados simultaneos
  - MySQL (relacional)
  - MongoDB (nao relacional)
- 2 CRUDs completos
  - Users no MySQL
  - Products no MongoDB
- Arquitetura em camadas (routes -> controllers -> services -> repositories)

## Requisitos

- Node.js 20+
- Docker Desktop

## 1) Configurar variaveis de ambiente

Copie o arquivo .env.example para .env.

Exemplo de .env:

```env
PORT=3000

MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=root
MYSQL_PASSWORD=root
MYSQL_DATABASE=faculdade_db

MONGO_URI=mongodb://localhost:27017/faculdade_db
```

## 2) Subir bancos com Docker Compose

```bash
npm run docker:up
```

Isso sobe:

- MySQL na porta 3306
- MongoDB na porta 27017

A tabela users do MySQL e criada automaticamente pelo script:

- docker/mysql/init.sql

## 3) Rodar API

```bash
npm run dev
```

A API sobe na porta 3000.

Health check:

- GET /health

## Estrutura de pastas

```txt
src/
  modules/
    users/
      routes/
      controllers/
      services/
      repositories/
    products/
      routes/
      controllers/
      services/
      repositories/
      models/
  shared/
    database/
    errors/
    middlewares/
  routes/
  app.js
  server.js
```

## Endpoints

### Users (MySQL)

- POST /users
- GET /users
- GET /users/:id
- PUT /users/:id
- DELETE /users/:id

Exemplo create user:

```json
{
  "nome": "Joao",
  "email": "joao@email.com",
  "idade": 21
}
```

### Products (MongoDB)

- POST /products
- GET /products
- GET /products/:id
- PUT /products/:id
- DELETE /products/:id

Exemplo create product:

```json
{
  "nome": "Mouse Gamer",
  "preço": 199.9,
  "categoria": "Perifericos",
  "estoque": 30
}
```

## Encerrar bancos

```bash
npm run docker:down
```


