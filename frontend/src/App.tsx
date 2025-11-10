import { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';

function App() {
  const [count, setCount] = useState(0);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div className="flex items-center space-x-3">
                <div className="text-3xl">🎯</div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    OKR Management System
                  </h1>
                  <p className="text-sm text-gray-500">
                    Sistema Enterprise de Gestão de OKRs
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <span className="px-3 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                  🟢 Backend Ready
                </span>
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold">
                  U
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Sistema de Gestão de OKRs Hierárquico
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Gerencie Visões, Missões, Objetivos, Key Results e Action Plans em uma plataforma integrada
            </p>

            {/* Status Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">Backend API</h3>
                  <span className="text-2xl">✅</span>
                </div>
                <p className="text-sm text-gray-600">
                  API REST completa com Prisma, Zod e ProgressCalculator
                </p>
                <div className="mt-4">
                  <a
                    href="http://localhost:3001/api/health"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Testar Health Check →
                  </a>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">Database</h3>
                  <span className="text-2xl">💾</span>
                </div>
                <p className="text-sm text-gray-600">
                  PostgreSQL com Prisma ORM e dados de exemplo
                </p>
                <div className="mt-4">
                  <span className="text-sm text-gray-500 font-medium">
                    5 Depts • 20+ OKRs • 50+ KRs
                  </span>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">Frontend</h3>
                  <span className="text-2xl">🚧</span>
                </div>
                <p className="text-sm text-gray-600">
                  React + TypeScript + Tailwind CSS em desenvolvimento
                </p>
                <div className="mt-4">
                  <span className="text-sm text-gray-500 font-medium">
                    Em construção...
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Hierarchy Demo */}
          <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Hierarquia Estratégica
            </h3>

            <div className="space-y-4">
              {/* Vision */}
              <div className="hierarchy-vision border-2 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">🎯</span>
                  <div>
                    <div className="text-xs font-semibold uppercase">Vision (3-5 anos)</div>
                    <div className="text-lg font-bold">Ser líder de mercado em inovação</div>
                  </div>
                </div>
              </div>

              {/* Mission */}
              <div className="ml-8">
                <div className="hierarchy-mission border-2 rounded-lg p-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">🚀</span>
                    <div>
                      <div className="text-xs font-semibold uppercase">Mission (1 ano)</div>
                      <div className="text-lg font-bold">Expandir market share para 30%</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Objective */}
              <div className="ml-16">
                <div className="hierarchy-objective border-2 rounded-lg p-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">📊</span>
                    <div>
                      <div className="text-xs font-semibold uppercase">Objective (Trimestre)</div>
                      <div className="text-lg font-bold">Expandir base de clientes B2B</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Key Result */}
              <div className="ml-24">
                <div className="hierarchy-keyresult border-2 rounded-lg p-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">📈</span>
                    <div>
                      <div className="text-xs font-semibold uppercase">Key Result (Métrica)</div>
                      <div className="text-lg font-bold">Aumentar conversão de 12% para 20%</div>
                      <div className="mt-2 bg-white/50 rounded-full h-2 w-48">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '66%' }}></div>
                      </div>
                      <div className="text-xs mt-1">66% completado (16% atual)</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Plan */}
              <div className="ml-32">
                <div className="hierarchy-actionplan border-2 rounded-lg p-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">✅</span>
                    <div>
                      <div className="text-xs font-semibold uppercase">Action Plan (Semanal)</div>
                      <div className="text-lg font-bold">Sprint de otimização do funil</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon="📊"
              title="Cálculo em Cascata"
              description="Progresso atualizado automaticamente em toda hierarquia"
            />
            <FeatureCard
              icon="🎯"
              title="Key Results Flexíveis"
              description="Tipo Métrica com valores ou Projeto com milestones"
            />
            <FeatureCard
              icon="🏢"
              title="Departamentos"
              description="Organização por estrutura departamental customizável"
            />
            <FeatureCard
              icon="🔍"
              title="Filtros Avançados"
              description="Busca por departamento, status, responsável e período"
            />
            <FeatureCard
              icon="📈"
              title="Dashboard Analytics"
              description="Visualização de progresso e performance em tempo real"
            />
            <FeatureCard
              icon="🔒"
              title="Soft Delete"
              description="Histórico completo mantido, auditoria total"
            />
          </div>

          {/* API Demo Section */}
          <div className="mt-12 bg-gray-900 rounded-xl shadow-lg p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">API Endpoints Disponíveis</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-sm">
              <div>
                <div className="text-green-400 font-bold mb-2">GET Requests:</div>
                <div className="space-y-1">
                  <div>GET /api/health</div>
                  <div>GET /api/departamentos</div>
                  <div>GET /api/objectives</div>
                  <div>GET /api/key-results</div>
                </div>
              </div>
              <div>
                <div className="text-blue-400 font-bold mb-2">POST Requests:</div>
                <div className="space-y-1">
                  <div>POST /api/departamentos</div>
                  <div>POST /api/objectives</div>
                  <div>POST /api/key-results</div>
                  <div>POST /api/key-results/:id/registros</div>
                </div>
              </div>
            </div>
            <div className="mt-6 p-4 bg-gray-800 rounded-lg">
              <div className="text-xs text-gray-400 mb-2">Base URL:</div>
              <div className="text-green-400">http://localhost:3001/api</div>
            </div>
          </div>

          {/* Counter Demo */}
          <div className="mt-12 text-center">
            <div className="inline-block bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                React + Vite funcionando! ⚛️
              </h3>
              <button
                onClick={() => setCount((count) => count + 1)}
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition-all"
              >
                Contador: {count}
              </button>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="text-center text-gray-600">
              <p className="text-sm">
                🎯 <strong>OKR Management System</strong> • Desenvolvido com ❤️ usando TypeScript
              </p>
              <p className="text-xs mt-2">
                Backend: Node.js + Express + Prisma • Frontend: React + Vite + Tailwind CSS
              </p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

// Feature Card Component
function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="text-4xl mb-3">{icon}</div>
      <h4 className="text-lg font-bold text-gray-900 mb-2">{title}</h4>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}

export default App;
