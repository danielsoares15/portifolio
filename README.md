<<<<<<< HEAD
# Portfólio Multipersona

Demo: [https://dso15.space](https://dso15.space)

Imagens diretamente no README:

![Exemplo 1](https://i.imgur.com/vSWciu1.png)
![Exemplo 2](https://i.imgur.com/PzsEjRE.png)
![Exemplo 3](https://i.imgur.com/DzjS8ZE.png)


---

## Estrutura do Projeto

```
portifolio commit/
├── backend/
│   ├── package.json
│   ├── tsconfig.json
│   ├── database/
│   │   └── portfolio_schema.sql
│   ├── src/
│   │   ├── index.ts            # Ponto de entrada do backend (Express)
│   │   ├── config/
│   │   │   └── env.ts          # Carrega variáveis de ambiente
│   │   ├── db/
│   │   │   └── pool.ts         # Conexão com banco MySQL
│   │   ├── middleware/
│   │   │   ├── auth.ts         # Middleware de autenticação JWT
│   │   │   └── request-logger.ts # Logger de requisições
│   │   ├── routes/
│   │   │   ├── auth.ts         # Rotas de autenticação (login, me)
│   │   │   ├── health.ts       # Health check
│   │   │   └── install.ts      # Instalação inicial do sistema
│   │   ├── types/
│   │   │   └── express.d.ts    # Tipagens customizadas Express
│   │   └── utils/
│   │       └── logger.ts       # Utilitário de logs
│   └── .env.example            # Exemplo de variáveis de ambiente
├── frontend/
│   ├── package.json
│   ├── tsconfig.json
│   ├── app/
│   │   ├── layout.tsx          # Layout global
│   │   ├── page.tsx            # Página inicial
│   │   ├── admin/              # Painel administrativo
│   │   ├── install/            # Wizard de instalação
│   │   └── login/              # Tela de login
│   ├── components/
│   │   ├── about-section.tsx   # Seção sobre
│   │   ├── certificates-section.tsx
│   │   ├── hero-section.tsx
│   │   ├── persona-selector.tsx
│   │   ├── projects-section.tsx
│   │   ├── skills-section.tsx
│   │   ├── theme-provider.tsx
│   │   └── admin/              # Abas do painel admin
│   │       ├── certificates-tab.tsx
│   │       ├── personas-tab.tsx
│   │       ├── profile-tab.tsx
│   │       ├── projects-tab.tsx
│   │       └── skills-tab.tsx
│   ├── hooks/                  # Hooks customizados
│   ├── lib/                    # Contextos, storage e utilitários
│   ├── public/                 # Arquivos públicos (imagens, etc)
│   └── styles/                 # CSS global
└── README.md
```


## Backend

- Instale dependências: `npm install`
- Configure `.env` (veja `.env.example`)
- Crie o banco: `mysql -u root -p < backend/database/portfolio_schema.sql`
- Rode em dev: `npm run dev`
- Endpoints: `/api/health`, `/api/install`, `/api/auth/login`

**Descrição:**
- API REST em Node.js + Express + MySQL.
- Autenticação JWT, hash de senha com bcryptjs.
- Endpoint `/api/install` para criar perfil e admin.
- Health check em `/api/health`.
- Login em `/api/auth/login`.
- Variáveis de ambiente em `.env` (não commitado, veja `.env.example`).
- Script SQL em `backend/database/portfolio_schema.sql`.

## Frontend

- Instale dependências: `npm install` ou `pnpm install`
- Rode em dev: `pnpm dev`
- Instalação inicial: acesse `/install`
- Painel admin: `/admin`

**Descrição:**
- Aplicação Next.js (React) com painel administrativo e instalação guiada.
- Wizard `/install` para configurar perfil/admin.
- Painel admin `/admin` para gerenciar perfil, personas, projetos, certificados e skills.
- Componentes reutilizáveis em `components/` e `components/ui/`.
- Dados salvos em localStorage (modo demo/local).
- Autenticação via contexto React + validação local.

## Segurança

- Não faça commit do arquivo `.env`
- Senhas são hasheadas no backend
- JWT secreto deve ser forte e único

---

Este projeto é uma base histórica, não é a versão final online.
=======
# portifolio
portfolio inicial desc
>>>>>>> 7e68a6ed3795341df2f0391a02632d7a1a461e4e
