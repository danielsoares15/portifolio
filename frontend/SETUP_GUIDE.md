# Portfólio Multipersona - Guia de Configuração

## 🚀 Início Rápido

### 1. Primeira Instalação
1. Acesse `http://localhost:3000/install`
2. Complete o wizard de 5 etapas:
   - **Boas-vindas**: Apresentação do sistema
   - **Perfil**: Nome, email, localização
   - **Links**: GitHub, LinkedIn, portfolio
   - **Admin**: Criar usuário e senha para acesso administrativo
   - **Concluído**: Confirmação da instalação

### 2. Acessar o Painel Admin
1. Acesse `http://localhost:3000/login`
2. Faça login com as credenciais definidas na instalação
3. Será redirecionado para `http://localhost:3000/admin`

## 📊 Painel Administrativo

O painel é dividido em 5 abas principais:

### Perfil
Edite as informações gerais do portfólio:
- Nome completo
- Email e telefone
- Localização
- GitHub, LinkedIn e links do portfólio
- Descrição do perfil
- Formação, idiomas e informações adicionais

### Personas
Gerencie as categorias/personas:
- **Listar**: Visualize todas as personas criadas
- **Adicionar**: Crie nova persona com:
  - Título (ex: "Desenvolvedor", "Cibersegurança")
  - Função (role)
  - Descrição
  - Cor tema
  - Imagem de perfil
- **Editar**: Modifique qualquer persona existente
- **Remover**: Delete personas que não quer mais

### Certificados
Gerencie certificados por persona:
- **Listar**: Veja todos os certificados da persona selecionada
- **Adicionar**: Novo certificado com:
  - Nome
  - Descrição
  - Categoria
  - Imagem do certificado
  - Link para verificação (opcional)
- **Editar**: Atualize informações
- **Remover**: Delete certificados

### Projetos
Gerencie projetos por persona:
- **Listar**: Veja todos os projetos da persona selecionada
- **Adicionar**: Novo projeto com:
  - Nome
  - Descrição detalhada
  - Tecnologias utilizadas
  - Imagem/screenshot
  - Link para o repositório ou deploy (opcional)
- **Editar**: Atualize informações
- **Remover**: Delete projetos

### Habilidades
Gerencie skills por persona:
- **Adicionar**: Nova habilidade com nível de proficiência
- **Remover**: Delete habilidades
- **Reordenar**: Reorganize a ordem de exibição

## 🔐 Autenticação

O sistema usa autenticação simples baseada em localStorage:
- Credenciais configuradas durante a instalação
- Sessão salva em `sessionStorage`
- Logout automático ao fechar o navegador (opcional)

## 💾 Armazenamento de Dados

Todos os dados são armazenados no `localStorage` do navegador:
- Estrutura modular preparada para migração futura para MySQL/Banco de Dados
- Sincronização em tempo real entre admin e página principal
- Dados persistem entre sessões

## 🎨 Página Principal

A página principal (`/`) exibe dinâmicamente:
- Seletor de personas com cores temáticas
- Hero section com foto rotativa
- Sobre mim (dinâmico da seção Perfil)
- Habilidades da persona ativa
- Certificados com modais de visualização
- Projetos com modals detalhados

## 📱 Recursos Especiais

### Modal de Certificados
- Clique em qualquer certificado para ver detalhes
- Visualize imagem em tamanho maior
- Acesse link de verificação (se disponível)

### Modal de Projetos
- Clique em qualquer projeto para ver detalhes
- Imagem/screenshot em resolução completa
- Todas as tecnologias destacadas
- Link para repositório ou deploy (se disponível)

### Rotação de Personas
- Selecione diferentes personas
- Cores temáticas mudam automaticamente
- Foto do perfil rotaciona entre personas
- Conteúdo se atualiza dinamicamente

## 🛠️ Arquitetura Técnica

### Estrutura de Pastas
```
app/
├── page.tsx              # Página principal
├── install/page.tsx      # Wizard de instalação
├── login/page.tsx        # Página de login
└── admin/page.tsx        # Painel administrativo

components/
├── admin/
│   ├── profile-tab.tsx
│   ├── personas-tab.tsx
│   ├── certificates-tab.tsx
│   ├── projects-tab.tsx
│   └── skills-tab.tsx
└── [outros componentes]

lib/
├── storage-types.ts      # Tipos TypeScript
├── storage.ts            # Serviço de storage
└── auth-context.tsx      # Contexto de autenticação

hooks/
└── use-portfolio-data.ts # Hook para dados dinâmicos
```

### Tipos Principais

**ProfileData**: Informações gerais do portfólio
**PersonaData**: Definição de persona/categoria
**CertificateData**: Certificado com imagem e link
**ProjectData**: Projeto com tecnologias e links
**StorageData**: Estrutura completa do storage

## 🔄 Fluxo de Dados

1. **Instalação**: Dados salvos em `localStorage` via `initInstall()`
2. **Autenticação**: Sessão validada via `validateLogin()`
3. **Admin**: `StorageService` lê/escreve dados
4. **Página Principal**: `usePortfolioData()` carrega dados dinâmicos

## ✅ Checklist de Funcionalidades

- [x] Página de instalação com wizard de 5 etapas
- [x] Login com autenticação
- [x] Painel admin com 5 abas
- [x] CRUD completo para todas as entidades
- [x] Armazenamento em localStorage
- [x] Página principal dinâmica
- [x] Seletor de personas
- [x] Modais para certificados e projetos
- [x] Rotação de imagens de perfil
- [x] Sincronização em tempo real

## 🚀 Próximos Passos (Opcionais)

1. **Migrar para MySQL**: Adaptar `StorageService` para API REST
2. **Autenticação melhorada**: Implementar JWT ou OAuth
3. **Upload de arquivos**: Usar Vercel Blob ou similar
4. **Temas customizáveis**: Sistema de temas dinâmico
5. **Exportar/Importar**: Backup de dados em JSON

## 📧 Suporte

Para ajuda ou dúvidas, consulte a documentação do Next.js em https://nextjs.org/docs
