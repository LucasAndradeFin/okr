# 🎯 Sistema de Gestão de OKRs Hierárquico

Sistema enterprise de gestão de OKRs com hierarquia completa (Vision → Mission → Objectives → Key Results → Action Plans) e visualização por estrutura organizacional.

<br />

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D20.19-brightgreen)
![TypeScript](https://img.shields.io/badge/typescript-5.5-blue)
![PostgreSQL](https://img.shields.io/badge/postgresql-16-blue)

---

## 📋 Índice

- [✨ Características](#-características)
- [🏗️ Arquitetura](#️-arquitetura)
- [🚀 Quick Start](#-quick-start)
- [📖 Documentação](#-documentação)
- [🛠️ Tecnologias](#️-tecnologias)
- [🧪 Testes](#-testes)
- [🐛 Troubleshooting](#-troubleshooting)
- [📝 Licença](#-licença)

---

## ✨ Características

### 🎯 Hierarquia Estratégica Completa

```
Vision (3-5 anos)
  ↓
Mission (1 ano)
  ↓
Objectives (Trimestral)
  ↓
Key Results (Trimestral - Métricas mensuráveis)
  ↓
Action Plans (Semanal/Diário - Execução)
```

### 📊 Funcionalidades Core

- **Cálculo de Progresso em Cascata**: Quando um milestone é concluído ou uma métrica atualizada, o progresso propaga automaticamente para cima na hierarquia
- **Key Results Flexíveis**:
  - **Tipo Métrica**: Valores numéricos com baseline, target e atual
  - **Tipo Projeto**: Milestones com % de conclusão
- **Estrutura Organizacional**: Departamentos com cores e ícones customizados
- **Soft Delete**: Histórico completo mantido, nunca deletamos dados fisicamente
- **Validação Robusta**: Schemas Zod com validações refinadas
- **API RESTful**: Endpoints completos para todas as entidades
- **Dados Realistas**: Seed com 5 departamentos, 20+ objectives, 50+ KRs

---

## 🏗️ Arquitetura

### Stack Tecnológico

**Backend**
- Node.js 20+ com TypeScript
- Express.js para API REST
- Prisma ORM com PostgreSQL
- Zod para validação
- Jest para testes

**Frontend** (em desenvolvimento)
- React 18 com TypeScript
- Vite para build
- Tailwind CSS + Shadcn/ui
- Zustand para state management
- React Query para data fetching

**DevOps**
- Docker Compose para PostgreSQL
- Makefile para automação
- GitHub Actions para CI/CD (planejado)

### Estrutura do Projeto

```
okr-system/
├── backend/              # API REST + Prisma
│   ├── src/
│   │   ├── controllers/  # HTTP handlers
│   │   ├── services/     # Business logic
│   │   ├── validators/   # Zod schemas
│   │   ├── middlewares/  # Express middlewares
│   │   ├── routes/       # API routes
│   │   └── server.ts     # Entry point
│   ├── prisma/
│   │   ├── schema.prisma # Database schema
│   │   └── seeds/        # Database seed
│   └── tests/            # Unit & E2E tests
│
├── frontend/             # React SPA (em breve)
│   ├── src/
│   │   ├── components/   # UI components
│   │   ├── pages/        # Page components
│   │   ├── hooks/        # Custom hooks
│   │   ├── services/     # API clients
│   │   └── stores/       # State management
│   └── tests/
│
├── docs/                 # Documentation
├── Makefile              # Comandos simplificados
└── README.md             # Este arquivo
```

---

## 🚀 Quick Start

### Pré-requisitos

- **Node.js** 20.19 ou superior
- **Docker** 24+ (para PostgreSQL)
- **npm** ou **yarn**

### Instalação em 3 Passos

```bash
# 1. Clone o repositório
git clone <repository-url>
cd okr-system

# 2. Execute o setup automático
make setup

# 3. Inicie os servidores
make start
```

### Acessar a Aplicação

- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/api/health
- **Frontend**: http://localhost:5173 (em breve)
- **Prisma Studio**: `make studio` → http://localhost:5555

---

## 📖 Documentação

### Comandos Principais

| Comando | Descrição |
|---------|-----------|
| `make help` | Lista todos os comandos disponíveis |
| `make setup` | Configura projeto pela primeira vez |
| `make start` | Inicia backend + frontend |
| `make stop` | Para todos os serviços |
| `make restart` | Reinicia tudo |
| `make logs` | Visualiza logs do Docker |
| `make test` | Roda todos os testes |
| `make clean` | Remove containers e dependências |
| `make migrate name=<nome>` | Cria nova migration |
| `make seed` | Popula banco com dados de teste |
| `make studio` | Abre Prisma Studio |
| `make reset` | Reseta banco (⚠️ apaga todos os dados) |

### Endpoints da API

**Departamentos**
- `GET /api/departamentos` - Lista departamentos
- `POST /api/departamentos` - Cria departamento
- `GET /api/departamentos/:id` - Busca por ID
- `PATCH /api/departamentos/:id` - Atualiza
- `DELETE /api/departamentos/:id` - Deleta

**Objectives**
- `GET /api/objectives` - Lista com filtros
- `POST /api/objectives` - Cria objective
- `GET /api/objectives/:id` - Busca por ID
- `PATCH /api/objectives/:id` - Atualiza
- `DELETE /api/objectives/:id` - Soft delete

**Key Results**
- `GET /api/key-results` - Lista com filtros
- `POST /api/key-results` - Cria KR (METRICA ou PROJETO)
- `GET /api/key-results/:id` - Busca por ID
- `PATCH /api/key-results/:id` - Atualiza
- `DELETE /api/key-results/:id` - Soft delete
- `POST /api/key-results/:id/registros` - Adiciona registro de métrica
- `PATCH /api/milestones/:id` - Atualiza milestone

### Exemplos de Uso da API

**Criar Key Result tipo MÉTRICA**

```bash
curl -X POST http://localhost:3001/api/key-results \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Aumentar taxa de conversão",
    "descricao": "Melhorar funil de vendas",
    "objectiveId": "uuid-do-objective",
    "tipo": "METRICA",
    "responsavel": "João Silva",
    "dataInicio": "2025-01-01",
    "dataFim": "2025-03-31",
    "unidadeMedida": "percentual",
    "valorInicial": 10.0,
    "valorAlvo": 20.0,
    "valorAtual": 15.0
  }'
```

**Criar Key Result tipo PROJETO**

```bash
curl -X POST http://localhost:3001/api/key-results \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Implementar novo CRM",
    "descricao": "Migração para Salesforce",
    "objectiveId": "uuid-do-objective",
    "tipo": "PROJETO",
    "responsavel": "Maria Santos",
    "dataInicio": "2025-01-01",
    "dataFim": "2025-06-30",
    "milestones": [
      { "nome": "Seleção de fornecedor", "ordem": 1 },
      { "nome": "Migração de dados", "ordem": 2 },
      { "nome": "Treinamento", "ordem": 3 },
      { "nome": "Go-live", "ordem": 4 }
    ]
  }'
```

**Atualizar Milestone (dispara recálculo em cascata)**

```bash
curl -X PATCH http://localhost:3001/api/milestones/:id \
  -H "Content-Type: application/json" \
  -d '{
    "concluido": true
  }'
```

---

## 🛠️ Tecnologias

### Backend

| Tecnologia | Versão | Descrição |
|------------|--------|-----------|
| Node.js | 20+ | Runtime JavaScript |
| TypeScript | 5.5 | Superset tipado do JS |
| Express | 4.19 | Framework web minimalista |
| Prisma | 5.22 | ORM moderno para Node.js |
| PostgreSQL | 16 | Banco de dados relacional |
| Zod | 3.23 | Validação de schemas TypeScript-first |
| Jest | 29 | Framework de testes |

### Frontend (Planejado)

| Tecnologia | Versão | Descrição |
|------------|--------|-----------|
| React | 18 | Biblioteca UI |
| Vite | 5 | Build tool rápido |
| Tailwind CSS | 3 | Utility-first CSS |
| Shadcn/ui | Latest | Componentes UI |
| Zustand | 4 | State management |
| React Query | 5 | Data fetching |

---

## 🧪 Testes

### Rodar Testes

```bash
# Todos os testes
make test

# Apenas unitários
cd backend && npm run test

# Com coverage
cd backend && npm run test -- --coverage

# Watch mode
cd backend && npm run test:watch
```

### Estrutura de Testes

```
backend/tests/
├── unit/
│   ├── services/
│   │   └── progressCalculator.test.ts
│   └── validators/
│       └── keyResultValidator.test.ts
├── integration/
│   └── api/
│       ├── objectives.test.ts
│       └── keyResults.test.ts
└── e2e/
    └── scenarios/
        └── full-hierarchy.test.ts
```

---

## 🐛 Troubleshooting

### Erro: "Port 5432 already in use"

```bash
# Verifique se há outro Postgres rodando
lsof -i :5432

# Ou use outra porta no docker-compose.yml
# Altere "5432:5432" para "5433:5432"
```

### Erro: "Cannot connect to database"

```bash
# Verifique se Docker está rodando
docker ps

# Reinicie o container
make restart

# Veja os logs
make logs
```

### Erro: "Zod validation error"

```bash
# Certifique-se de que está enviando todos os campos obrigatórios
# Veja a documentação dos validators em src/validators/

# Para KR tipo METRICA:
# - tipo: "METRICA"
# - unidadeMedida, valorInicial, valorAlvo são obrigatórios

# Para KR tipo PROJETO:
# - tipo: "PROJETO"
# - milestones: array com pelo menos 1 milestone
```

### Erro: "ECONNREFUSED 127.0.0.1:5432"

```bash
# O PostgreSQL não está pronto ainda
# Aguarde alguns segundos e tente novamente

# Ou reinicie o Docker
make docker-down
make docker-up
sleep 10  # Aguarda Postgres ficar pronto
```

### Limpar e Recomeçar

```bash
# Se nada funcionar, limpe tudo e recomece
make clean
make setup
make start
```

---

## 📝 Variáveis de Ambiente

Copie `.env.example` para `.env` e ajuste conforme necessário:

```bash
# Environment
NODE_ENV=development

# Server
PORT=3001

# Database
DATABASE_URL="postgresql://okr_user:okr_password_strong_123@localhost:5432/okr_system?schema=public"

# CORS
CORS_ORIGIN=http://localhost:5173
```

---

## 🚧 Roadmap

### ✅ Concluído

- [x] Estrutura backend completa
- [x] Schema Prisma com todas as entidades
- [x] ProgressCalculator com cálculo em cascata
- [x] Validadores Zod robustos
- [x] API REST com CRUD completo
- [x] Seed com dados realistas
- [x] Docker Compose
- [x] Makefile com comandos simplificados
- [x] Soft delete e audit trail

### 🚀 Em Desenvolvimento

- [ ] Frontend React com Tailwind
- [ ] Design System completo
- [ ] Componentes de hierarquia visual
- [ ] Formulários dinâmicos de KR
- [ ] Dashboard com gráficos
- [ ] Filtros avançados

### 🔮 Futuro

- [ ] Autenticação e autorização
- [ ] Comentários e discussões
- [ ] Notificações em tempo real
- [ ] Exportação para PDF/Excel
- [ ] Integração com Slack/Teams
- [ ] Mobile app (React Native)
- [ ] AI para sugestões de OKRs

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 👥 Contribuindo

Contribuições são bem-vindas! Por favor:

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

---

## 📞 Suporte

Se encontrar problemas ou tiver dúvidas:

- **Issues**: [GitHub Issues](https://github.com/seu-usuario/okr-system/issues)
- **Email**: seu-email@exemplo.com

---

<p align="center">
  Desenvolvido com ❤️ para gestão estratégica de alto desempenho
</p>

<p align="center">
  <strong>🎯 OKR Management System</strong>
</p>
