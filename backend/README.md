# Backend - Portfolio Multipersona

## Instalação

```bash
npm install
```

## Configuração

1. Copie `.env.example` para `.env` e configure as variaveis:

```bash
cp .env.example .env
```

2. Altere os valores conforme seu ambiente MySQL:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=portfolio_multipersona
```

## Banco de Dados

1. Execute o script SQL para criar o banco:

```bash
mysql -u root -p < database/portfolio_schema.sql
```

## Desenvolvimento

```bash
npm run dev
```

Servidor iniciara em `http://localhost:4000`

## Build

```bash
npm run build
npm start
```

## Endpoints

### Health Check
- `GET /api/health` - Verifica saude da API e conexao com o banco

### Install
- `POST /api/install` - Realiza instalacao inicial do portfolio
  ```json
  {
    "profile": {
      "fullName": "Daniel Soares",
      "location": "Mato Grosso",
      "email": "email@example.com",
      "phone": "(00) 00000-0000",
      "githubUrl": "github.com/usuario",
      "linkedinUrl": "linkedin.com/in/usuario",
      "education": "Ciencia da Computacao"
    },
    "adminUser": {
      "username": "admin",
      "password": "senha123"
    }
  }
  ```

### Auth
- `POST /api/auth/login` - Faz login e retorna JWT
  ```json
  {
    "username": "admin",
    "password": "senha123"
  }
  ```
- `GET /api/auth/me` - Retorna dados do usuario autenticado (requer token)

## Logs

O backend registra todas as operacoes em tempo real:
- Informacoes de conexao
- Erros de banco de dados
- Requisicoes HTTP
- Status de instalacao

Isso permite diagnosticar problemas de conexao frontend-backend facilmente.
