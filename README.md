# Banking API

API REST para gerenciamento de contas bancárias, usuários e transações financeiras, desenvolvida com **Node.js**, **TypeScript** e **PostgreSQL**.

---

## Funcionalidades

* Cadastro e autenticação de usuários (JWT)
* Gerenciamento de perfil
* Criação automática de conta bancária
* Consulta de saldo
* Depósitos
* Saques
* Transferências entre contas
* Extrato de transações

---

## Tecnologias

* Node.js
* TypeScript
* Express
* PostgreSQL
* Prisma
* JWT (JSON Web Token)
* bcrypt
* Zod

---

## Estrutura do Projeto

```
src/
  controllers/
  services/
  repositories/
  routes/
  middlewares/
  schemas/
  config/
  app.ts
  server.ts
```

---

## Como rodar o projeto

### 1. Clone o repositório

```
git clone https://github.com/arthuralbefaro/banking-api-ts.git
cd banking-api-ts
```

---

### 2. Instale as dependências

```
npm install
```

---

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env` baseado no `.env.example`:

```
PORT=3000
DATABASE_URL=postgresql://user:password@localhost:5432/banking
JWT_SECRET=sua_chave
```

---

### 4. Rode as migrations

```
npx prisma migrate dev
```

---

### 5. Inicie a aplicação

```
npm run dev
```

A API estará disponível em:

```
http://localhost:3000
```

---

## Autenticação

A API utiliza JWT para proteger rotas.

Após o login, adicione no header:

```
Authorization: Bearer SEU_TOKEN
```

---

## Principais Endpoints

### Auth

```
POST /auth/register
POST /auth/login
```

---

### Usuário / Conta

```
GET /accounts/me
```

---

### Transações

```
POST /transactions/deposit
POST /transactions/withdraw
POST /transactions/transfer
GET  /accounts/extract
```

---

## Exemplo de requisições

### Login

```json
POST /auth/login
{
  "email": "demo@bank.com",
  "password": "12345678"
}
```

---

### Depósito

```json
POST /transactions/deposit
{
  "amount": 100
}
```

---

### Transferência

```json
POST /transactions/transfer
{
  "amount": 50,
  "receiverAccountNumber": "123456"
}
```

---

## Regras de negócio

* Não é permitido sacar valores maiores que o saldo
* Não é permitido transferir para a mesma conta
* Valores devem ser maiores que zero
* Cada usuário possui uma conta bancária única
* Transações são registradas no extrato

---

## Testes

A API pode ser testada utilizando:

* Thunder Client (VS Code)
* Postman
* curl

---

## Exemplos

> Recomenda-se adicionar prints ou GIFs mostrando:

* Login funcionando
* Depósito
* Transferência
* Extrato

---

## Melhorias futuras

* Documentação com Swagger
* Docker
* Testes automatizados
* Paginação no extrato
* Refresh token

---

## Autor

Desenvolvido por **Arthur Albefaro**
🔗 https://github.com/arthuralbefaro

---

## Considerações

Este projeto foi desenvolvido com foco em aprendizado de backend e simulação de um sistema bancário real, aplicando boas práticas de desenvolvimento, arquitetura e organização de código. Espero que goste do meu projeto!
