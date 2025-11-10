# 🎯 OKR Backend API

API REST para o sistema de gestão de OKRs construída com Node.js, TypeScript, Express e Prisma.

## 🏗️ Arquitetura

### Clean Architecture

```
┌─────────────────────────────────────────┐
│     Presentation Layer (Controllers)     │
│           HTTP Handlers & DTOs           │
├─────────────────────────────────────────┤
│      Application Layer (Services)        │
│       Business Logic & Use Cases         │
├─────────────────────────────────────────┤
│        Domain Layer (Validators)         │
│      Domain Rules & Value Objects        │
├─────────────────────────────────────────┤
│    Infrastructure Layer (Prisma ORM)     │
│      Database Access & External APIs     │
└─────────────────────────────────────────┘
```

## 📂 Estrutura de Pastas

```
backend/
├── src/
│   ├── controllers/        # HTTP request handlers
│   │   ├── objectiveController.ts
│   │   ├── keyResultController.ts
│   │   └── departamentoController.ts
│   │
│   ├── services/           # Business logic
│   │   ├── progressCalculator.ts   # ⭐ Cálculo em cascata
│   │   ├── objectiveService.ts
│   │   └── keyResultService.ts
│   │
│   ├── validators/         # Zod schemas
│   │   ├── objectiveValidator.ts
│   │   └── keyResultValidator.ts  # Schemas discriminados
│   │
│   ├── middlewares/        # Express middlewares
│   │   ├── errorHandler.ts
│   │   └── validation.ts
│   │
│   ├── routes/             # API routes
│   │   └── index.ts
│   │
│   └── server.ts           # Entry point
│
├── prisma/
│   ├── schema.prisma       # Database schema
│   ├── migrations/         # SQL migrations
│   └── seeds/
│       └── seed.ts         # Database seed
│
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
├── .env.example
├── docker-compose.yml
├── package.json
├── tsconfig.json
└── README.md
```

## 🚀 Quick Start

### Instalação

```bash
# Instalar dependências
npm install

# Copiar variáveis de ambiente
cp .env.example .env

# Iniciar PostgreSQL com Docker
docker compose up -d

# Gerar Prisma Client
npm run prisma:generate

# Rodar migrations
npm run prisma:migrate

# Popular banco com dados de exemplo
npm run prisma:seed

# Iniciar servidor em modo desenvolvimento
npm run dev
```

O servidor estará rodando em http://localhost:3001

## 📡 Endpoints da API

### Health Check

```bash
GET /api/health
```

### Departamentos

```bash
GET    /api/departamentos           # Lista todos
POST   /api/departamentos           # Cria novo
GET    /api/departamentos/:id       # Busca por ID
PATCH  /api/departamentos/:id       # Atualiza
DELETE /api/departamentos/:id       # Deleta
```

### Objectives

```bash
GET    /api/objectives              # Lista com filtros
POST   /api/objectives              # Cria novo
GET    /api/objectives/:id          # Busca por ID
PATCH  /api/objectives/:id          # Atualiza
DELETE /api/objectives/:id          # Soft delete

# Query params para GET /api/objectives:
# - missionId: string (uuid)
# - departamentoId: string (uuid)
# - status: NAO_INICIADO | EM_PROGRESSO | CONCLUIDO | ATRASADO | BLOQUEADO
# - prioridade: BAIXA | MEDIA | ALTA | CRITICA
# - search: string (busca em nome/descrição)
# - page: number (default: 1)
# - limit: number (default: 20)
```

### Key Results

```bash
GET    /api/key-results             # Lista com filtros
POST   /api/key-results             # Cria novo (METRICA ou PROJETO)
GET    /api/key-results/:id         # Busca por ID
PATCH  /api/key-results/:id         # Atualiza
DELETE /api/key-results/:id         # Soft delete

# Registros de métrica
POST   /api/key-results/:id/registros  # Adiciona registro

# Milestones
PATCH  /api/milestones/:id          # Atualiza milestone (concluído: true/false)
```

## 🔑 Schemas de Validação

### Criar Key Result tipo MÉTRICA

```json
{
  "nome": "Aumentar taxa de conversão",
  "descricao": "Melhorar funil de vendas",
  "objectiveId": "uuid",
  "tipo": "METRICA",
  "responsavel": "João Silva",
  "dataInicio": "2025-01-01",
  "dataFim": "2025-03-31",
  "unidadeMedida": "percentual",  // percentual | monetario | numerico | tempo | conversao | personalizado
  "simboloMedida": "%",           // Opcional se não for 'personalizado'
  "valorInicial": 10.0,
  "valorAlvo": 20.0,
  "valorAtual": 15.0              // Opcional
}
```

### Criar Key Result tipo PROJETO

```json
{
  "nome": "Implementar novo CRM",
  "descricao": "Migração para Salesforce",
  "objectiveId": "uuid",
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
}
```

## ⚡ ProgressCalculator

O coração do sistema é o `ProgressCalculator` que recalcula progresso em cascata:

```typescript
ActionPlan → KeyResult → Objective → Mission → Vision
```

### Quando é acionado?

- ✅ Ao marcar um milestone como concluído
- ✅ Ao adicionar registro de métrica
- ✅ Ao criar/deletar Key Result
- ✅ Ao criar/deletar Objective

### Como funciona?

**Para KR tipo PROJETO:**
```
Progresso = (Milestones Concluídos / Total de Milestones) × 100
```

**Para KR tipo MÉTRICA:**
```
Progresso = ((Valor Atual - Valor Inicial) / (Valor Alvo - Valor Inicial)) × 100
```

**Para Objectives/Missions/Visions:**
```
Progresso = Média dos progressos dos filhos
```

## 🗄️ Database Schema

### Principais Entidades

```
Vision (1)
  └─ Mission (N)
      └─ Objective (N)
          ├─ Departamento (1)
          └─ KeyResult (N)
              ├─ Milestone (N)          # Se tipo PROJETO
              ├─ RegistroMetrica (N)    # Se tipo METRICA
              └─ ActionPlan (N)
```

### Soft Delete

Todas as entidades principais suportam soft delete:

```typescript
{
  createdAt: DateTime
  updatedAt: DateTime
  deletedAt?: DateTime  // Se preenchido, registro está "deletado"
}
```

## 🧪 Testes

```bash
# Rodar todos os testes
npm test

# Com coverage
npm run test -- --coverage

# Watch mode
npm run test:watch

# Apenas um arquivo
npm test -- progressCalculator.test.ts
```

## 🔧 Scripts Disponíveis

```json
{
  "dev": "Inicia servidor em modo desenvolvimento",
  "build": "Compila TypeScript para JavaScript",
  "start": "Inicia servidor compilado",

  "prisma:generate": "Gera Prisma Client",
  "prisma:migrate": "Cria e aplica migrations",
  "prisma:seed": "Popula banco com dados de exemplo",
  "prisma:studio": "Abre Prisma Studio (GUI)",
  "prisma:reset": "Reseta banco (⚠️ apaga tudo)",

  "test": "Roda testes com coverage",
  "test:watch": "Roda testes em watch mode",

  "lint": "Verifica código com ESLint",
  "lint:fix": "Corrige problemas automáticos",
  "format": "Formata código com Prettier"
}
```

## 🐳 Docker

```bash
# Iniciar PostgreSQL
docker compose up -d

# Ver logs
docker compose logs -f postgres

# Parar
docker compose down

# Parar e remover volumes
docker compose down -v
```

## 🔐 Variáveis de Ambiente

```bash
# Environment
NODE_ENV=development

# Server
PORT=3001
HOST=localhost

# Database
DATABASE_URL="postgresql://okr_user:okr_password_strong_123@localhost:5432/okr_system?schema=public"

# CORS
CORS_ORIGIN=http://localhost:5173
```

## 📈 Monitoring & Logs

### Estrutura de Logs

```typescript
// Morgan format
:method :url :status :response-time ms - :res[content-length]

// Exemplo
GET /api/objectives 200 45.123 ms - 1234
```

## 🚨 Error Handling

### Erros Customizados

```typescript
throw new AppError(404, 'Objective não encontrado');
```

### Erros do Prisma

- **P2002**: Unique constraint violation (409 Conflict)
- **P2025**: Record not found (404 Not Found)
- **P2003**: Foreign key constraint failed (400 Bad Request)

### Formato de Erro

```json
{
  "error": "Validation Error",
  "details": [
    {
      "field": "valorAlvo",
      "message": "Valor alvo deve ser diferente do valor inicial"
    }
  ]
}
```

## 🔄 Migrations

### Criar nova migration

```bash
npm run prisma:migrate -- --name add_new_field
```

### Aplicar migrations em produção

```bash
npm run prisma:migrate:prod
```

## 📊 Prisma Studio

Interface visual para o banco de dados:

```bash
npm run prisma:studio
```

Acesse: http://localhost:5555

## 🎯 Best Practices

### Controllers

- Apenas tratam HTTP requests/responses
- Delegam lógica para Services
- Não acessam diretamente o Prisma

### Services

- Contêm toda a lógica de negócio
- Retornam dados sem conhecer HTTP
- Podem chamar outros Services

### Validators

- Schemas Zod para validação
- Schemas discriminados para tipos diferentes
- Refinements para validações complexas

### Middlewares

- Validação de entrada (body, query, params)
- Error handling centralizado
- Logging estruturado

## 🔗 Links Úteis

- [Prisma Docs](https://www.prisma.io/docs)
- [Express Docs](https://expressjs.com)
- [Zod Docs](https://zod.dev)
- [TypeScript Docs](https://www.typescriptlang.org/docs)

---

Desenvolvido com ❤️ usando TypeScript
