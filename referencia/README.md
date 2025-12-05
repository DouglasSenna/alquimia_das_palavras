# 📦 DC Store API

API RESTful desenvolvida em **Node.js** com **Express** e **Sequelize**, utilizando **PostgreSQL**.  
Gerencia entidades de um e-commerce como usuários, clientes, produtos, pedidos, pagamentos e itens de pedidos.

---

## 🚀 Tecnologias Utilizadas

- **Node.js** + **Express**
- **Sequelize** (ORM)
- **PostgreSQL** (Banco de Dados Relacional)
- **JWT** (Autenticação)
- **Bcrypt** (Hash de Senhas)
- **Cookie-Parser** (Gerenciamento de Cookies)
- **CORS** (Permissões de Acesso)
- **dotenv** (Variáveis de Ambiente)
- **Swagger** (Documentação da API)

---

## 📚 Instalação

### 1️⃣ Clone o repositório

```bash
git clone <url-do-repositorio>
cd dc-store-api
```

### 2️⃣ Instale as dependências

```bash
npm install
```

### 3️⃣ Configure o arquivo `.env` na raiz do projeto

```env
DB_HOST=localhost
DB_NAME=nome_do_banco
DB_USER=postgres
DB_PASSWORD=senha_do_banco
DB_PORT=5432

JWT_SECRET=sua_chave_secreta_aqui
JWT_EXPIRES_IN=2h

PORT=3000
```

### 4️⃣ Configure o Banco de Dados

- Crie o banco de dados com o nome definido em `DB_NAME`.
- Os modelos Sequelize criarão as tabelas automaticamente ao rodar a aplicação.

---

## 📖 Scripts Disponíveis

- `npm run dev` → Inicia o servidor em **modo desenvolvimento** com **Nodemon**.
- `npm start` → Inicia o servidor em **modo produção**.

---

## 📂 Estrutura de Pastas

```
dc-store-api/
├── src/
│   ├── config/          # Arquivos de configuração (DB, JWT, Swagger)
│   ├── controllers/     # Lógica das rotas
│   ├── middlewares/     # Middlewares de autenticação, etc.
│   ├── models/          # Models do Sequelize
│   ├── repositories/    # Lógica de acesso ao banco de dados
│   ├── routes/          # Rotas da API + router.js
│   └── app.js           # Configuração principal do Express
├── .env
├── .gitignore
├── package.json
├── server.js
└── README.md
```

---

## ✅ Endpoints Principais

- **Auth**: `/api/auth`
- **Clientes**: `/api/clientes`
- **Endereços**: `/api/enderecos`
- **Categorias**: `/api/categorias`
- **Produtos**: `/api/produtos`
- **Pedidos**: `/api/pedidos`
- **Pagamentos**: `/api/pagamentos`
- **Pedido Itens**: `/api/pedido-itens`

---

## 📄 Documentação Swagger

- Acesse a documentação completa da API em:  
  📌 [http://localhost:3000/api/docs](http://localhost:3000/api/docs)

---

## 🔐 Autenticação

- Utiliza **JWT** armazenado em **Cookies HTTP-Only**.
- Após login, o token é salvo automaticamente no cookie `token`.
- As rotas protegidas exigem autenticação via middleware.

### 📌 Fluxo de Autenticação:

1. O usuário faz **Login** e recebe um cookie com o token JWT.
2. O token é enviado automaticamente nas próximas requisições.
3. Rotas protegidas exigem token válido.
4. **Logout** remove o cookie de autenticação.

---

## 📌 Exemplo de Requisições

### 🔑 Login

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "usuario@email.com",
  "senha": "minhasenha"
}
```

### 📄 Resposta de Sucesso

```json
{
  "message": "Login realizado com sucesso!"
}
```

---

### 🔐 Rota Protegida - Perfil do Usuário

```http
GET /api/auth/perfil
Cookie: token=seu_token_aqui
```

---

## ✍️ Autor

- Rodrigo Medeiros
