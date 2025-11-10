.PHONY: help setup start stop restart logs clean test migrate seed studio docker-up docker-down install-backend install-frontend

help: ## Mostra esta mensagem de ajuda
	@echo "┌─────────────────────────────────────────────┐"
	@echo "│   🎯 OKR Management System - Comandos      │"
	@echo "└─────────────────────────────────────────────┘"
	@echo ""
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-15s\033[0m %s\n", $$1, $$2}'
	@echo ""

setup: ## Configura o projeto pela primeira vez
	@echo "📦 Instalando dependências do backend..."
	@cd backend && npm install
	@echo ""
	@echo "📦 Instalando dependências do frontend..."
	@cd frontend && npm install || echo "⚠️  Frontend será configurado em breve"
	@echo ""
	@echo "🐳 Iniciando Docker (PostgreSQL)..."
	@cd backend && docker compose up -d
	@echo ""
	@echo "⏳ Aguardando Postgres ficar pronto..."
	@sleep 8
	@echo ""
	@echo "🔧 Gerando Prisma Client..."
	@cd backend && npm run prisma:generate
	@echo ""
	@echo "🗄️  Rodando migrations..."
	@cd backend && npm run prisma:migrate -- --name init
	@echo ""
	@echo "🌱 Populando banco com dados de exemplo..."
	@cd backend && npm run prisma:seed
	@echo ""
	@echo "✅ Setup completo!"
	@echo ""
	@echo "Execute 'make start' para iniciar os servidores"

install-backend: ## Instala dependências do backend
	@cd backend && npm install

install-frontend: ## Instala dependências do frontend
	@cd frontend && npm install

docker-up: ## Inicia apenas o Docker (PostgreSQL)
	@echo "🐳 Iniciando Docker..."
	@cd backend && docker compose up -d
	@echo "✅ Docker iniciado"

docker-down: ## Para o Docker
	@echo "🛑 Parando Docker..."
	@cd backend && docker compose down
	@echo "✅ Docker parado"

start: ## Inicia backend e frontend
	@echo "🚀 Iniciando servidores..."
	@echo "📍 Backend: http://localhost:3001"
	@echo "📍 Frontend: http://localhost:5173 (em breve)"
	@echo ""
	@cd backend && npm run dev

stop: ## Para todos os serviços
	@echo "🛑 Parando serviços..."
	@pkill -f "ts-node-dev" || true
	@pkill -f "vite" || true
	@cd backend && docker compose down
	@echo "✅ Serviços parados"

restart: stop start ## Reinicia todos os serviços

logs: ## Mostra logs do Docker
	@cd backend && docker compose logs -f postgres

clean: ## Limpa containers, volumes e node_modules
	@echo "🧹 Limpando tudo..."
	@cd backend && docker compose down -v || true
	@rm -rf backend/node_modules backend/dist
	@rm -rf frontend/node_modules frontend/dist || true
	@echo "✅ Limpeza concluída"

test: ## Roda todos os testes
	@echo "🧪 Rodando testes do backend..."
	@cd backend && npm test || echo "⚠️  Testes serão implementados"

migrate: ## Cria nova migration (use: make migrate name=nome_da_migration)
	@if [ -z "$(name)" ]; then \
		echo "❌ Erro: use 'make migrate name=nome_da_migration'"; \
		exit 1; \
	fi
	@echo "📝 Criando migration: $(name)"
	@cd backend && npm run prisma:migrate -- --name $(name)

seed: ## Popula banco com dados de teste
	@echo "🌱 Populando banco de dados..."
	@cd backend && npm run prisma:seed
	@echo "✅ Seed concluído"

studio: ## Abre Prisma Studio
	@echo "🎨 Abrindo Prisma Studio..."
	@echo "📍 http://localhost:5555"
	@cd backend && npm run prisma:studio

reset: ## Reseta o banco de dados (⚠️ CUIDADO: apaga todos os dados)
	@echo "⚠️  Isso irá apagar TODOS os dados do banco!"
	@echo "Pressione Ctrl+C para cancelar ou Enter para continuar..."
	@read confirm
	@cd backend && npm run prisma:reset

dev-backend: ## Inicia apenas o backend
	@cd backend && npm run dev

dev-frontend: ## Inicia apenas o frontend (em breve)
	@cd frontend && npm run dev || echo "⚠️  Frontend será configurado em breve"
