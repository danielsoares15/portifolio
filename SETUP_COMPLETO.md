# 🚀 Setup Completo - Frontend + Backend

## 📋 Pré-requisitos

- Node.js 18+
- MySQL 5.7+ (recomendado 8.0+)
- pnpm ou npm

## 🔧 Backend Setup

### 1. Configurar variáveis de ambiente

```bash
cd backend
cp .env.example .env
```

Edite `.env` com suas credenciais MySQL:

```env
PORT=4000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha_mysql
DB_NAME=portfolio_multipersona

JWT_SECRET=seu-segredo-super-forte-aqui
JWT_EXPIRES_IN=12h
CORS_ORIGIN=http://localhost:3000
```

### 2. Criar banco de dados

```bash
mysql -u root -p < database/portfolio_schema.sql
```

**Se receber erro de collation**, o schema será criado automaticamente com collation compatível (utf8mb4_unicode_ci).

### 3. Instalar dependências

```bash
npm install
```

### 4. Testar conexão com o banco

```bash
npm run test:db
```

Você deve ver um resultado como:

```
[2026-04-09T10:30:45.123Z] [TestConnection] [INFO] Testando conexao com o banco de dados...
✓ Conexao obtida com sucesso
✓ Ping ao servidor executado com sucesso
✓ Versao do MySQL: 5.7.44
✓ Tabelas encontradas: 11
  - site_settings
  - admin_users
  - profiles
  ... etc
✅ Todas as verificacoes passaram!
```

### 5. Iniciar o servidor de desenvolvimento

```bash
npm run dev
```

Servidor rodará em `http://localhost:4000`

Você verá logs como:

```
[2026-04-09T10:31:00.456Z] [Server] [INFO] 🚀 Servidor iniciado na porta 4000
[2026-04-09T10:31:00.456Z] [Server] [INFO] Ambiente: development
[2026-04-09T10:31:00.456Z] [Server] [INFO] Banco de dados: localhost:3306/portfolio_multipersona
[2026-04-09T10:31:00.456Z] [Server] [INFO] CORS origin: http://localhost:3000
```

Se houver erro de conexão, o erro será exibido em tempo real para diagnóstico.

---

## 🎨 Frontend Setup

### 1. Instalar dependências

```bash
cd frontend
pnpm install
# ou npm install
```

### 2. Configurar endpoint da API

Edite `frontend/lib/api.ts` (você precisa criar este arquivo):

```typescript
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api"
```

### 3. Iniciar o servidor de desenvolvimento

```bash
pnpm dev
# ou npm run dev
```

Frontend rodará em `http://localhost:3000`

---

## ✅ Testes de Integração

### 1. Verificar saúde da API

```bash
curl http://localhost:4000/api/health
```

Resposta esperada:

```json
{
  "status": "ok",
  "message": "API e banco de dados estao funcionando",
  "timestamp": "2026-04-09T10:32:00.000Z"
}
```

### 2. Verificar status de instalação

```bash
curl http://localhost:4000/api/health/status
```

Resposta (não instalado ainda):

```json
{
  "isInstalled": false,
  "installedAt": null
}
```

### 3. Acessar o frontend

Navegue para `http://localhost:3000`

Você verá:
- Aviso de "Primeira inicialização detectada"
- Botão "Configurar agora" (leva para /install)
- Botão "Ver modo demo" (visualiza dados estáticos)

---

## 🔐 Fluxo de Instalação Completo

1. **Frontend**: Clique em "Configurar agora"
2. **Frontend**: Preencha formulário de instalação em 5 etapas
3. **Frontend**: Na última etapa, defina usuário admin e senha
4. **Sistema**: Dados são enviados via POST para `http://localhost:4000/api/install`
5. **Backend**: Logs mostram cada passo (criação de perfil, usuário, hash de senha)
6. **Backend**: Status de site_settings é marcado como instalado
7. **Frontend**: Redireciona para login
8. **Frontend**: Faz login e recebe JWT token
9. **Frontend**: Acesso ao painel admin

---

## 📊 Logs e Diagnóstico

### Backend logs

Todos os eventos aparecem com timestamp e contexto:

```
[2026-04-09T10:33:15.789Z] [AuthRoutes] [INFO] POST /login - tentativa de autenticacao
[2026-04-09T10:33:15.890Z] [AuthRoutes] [INFO] Login bem-sucedido para usuario: admin
[2026-04-09T10:33:16.100Z] [HTTP] [INFO] POST /api/auth/login - 200 (211ms)
```

### Troubleshooting

**Erro: "Collation desconhecida"**
- Schema já foi corrigido para usar `utf8mb4_unicode_ci` (compatível com MySQL 5.7+)

**Erro: "Unable to connect to database"**
- Verifique credenciais em `.env`
- Verifique se MySQL está rodando: `mysql -u root -p` (sem especificar DB)
- Execute `npm run test:db` para diagnóstico detalhado

**Erro: "CORS origin not allowed"**
- Verifique `CORS_ORIGIN` em `.env`
- Padrão é `http://localhost:3000`

---

## 🚀 Deploy em Produção

### Backend

```bash
npm run build
npm start
```

### Frontend

```bash
pnpm build
pnpm start
```

Lembre-se de atualizar `.env` em ambos com valores de produção!
