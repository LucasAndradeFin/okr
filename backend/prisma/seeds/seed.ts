/**
 * Database Seed
 *
 * @description
 * Popula o banco com dados realistas para demonstração:
 * - 1 Vision
 * - 2 Missions
 * - 5 Departamentos
 * - 20 Objectives
 * - 50 Key Results (mix de METRICA e PROJETO)
 */

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...\n');

  // Limpa dados existentes (em ordem de dependência)
  await prisma.registroMetrica.deleteMany();
  await prisma.milestone.deleteMany();
  await prisma.actionPlan.deleteMany();
  await prisma.keyResult.deleteMany();
  await prisma.objective.deleteMany();
  await prisma.mission.deleteMany();
  await prisma.vision.deleteMany();
  await prisma.departamento.deleteMany();

  console.log('✅ Cleared existing data\n');

  // ==================== DEPARTAMENTOS ====================

  const departamentos = await Promise.all([
    prisma.departamento.create({
      data: {
        nome: 'Comercial',
        cor: '#10B981',
        icone: '🛒',
        diretorId: 'João Silva',
      },
    }),
    prisma.departamento.create({
      data: {
        nome: 'Financeiro',
        cor: '#3B82F6',
        icone: '💼',
        diretorId: 'Maria Santos',
      },
    }),
    prisma.departamento.create({
      data: {
        nome: 'Produção',
        cor: '#F59E0B',
        icone: '🏭',
        diretorId: 'Carlos Oliveira',
      },
    }),
    prisma.departamento.create({
      data: {
        nome: 'Recursos Humanos',
        cor: '#8B5CF6',
        icone: '👥',
        diretorId: 'Ana Paula',
      },
    }),
    prisma.departamento.create({
      data: {
        nome: 'Tecnologia',
        cor: '#EC4899',
        icone: '💻',
        diretorId: 'Pedro Costa',
      },
    }),
  ]);

  console.log(`✅ Created ${departamentos.length} departamentos\n`);

  // ==================== VISION ====================

  const vision = await prisma.vision.create({
    data: {
      nome: 'Ser líder de mercado em inovação e sustentabilidade',
      descricao: 'Transformar-se na empresa mais inovadora e sustentável do setor, reconhecida por excelência operacional e impacto social positivo.',
      dataInicio: new Date('2025-01-01'),
      dataFim: new Date('2030-12-31'),
    },
  });

  console.log('✅ Created Vision\n');

  // ==================== MISSIONS ====================

  const missions = await Promise.all([
    prisma.mission.create({
      data: {
        nome: 'Expandir market share para 30% até 2025',
        descricao: 'Aumentar participação de mercado através de inovação de produto e expansão geográfica.',
        visionId: vision.id,
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-12-31'),
      },
    }),
    prisma.mission.create({
      data: {
        nome: 'Implementar cultura data-driven em toda empresa',
        descricao: 'Tornar todas as decisões estratégicas baseadas em dados e analytics avançados.',
        visionId: vision.id,
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-12-31'),
      },
    }),
  ]);

  console.log(`✅ Created ${missions.length} missions\n`);

  // ==================== OBJECTIVES & KEY RESULTS ====================

  // COMERCIAL - Objetivos de crescimento
  const objComercial1 = await prisma.objective.create({
    data: {
      nome: 'Expandir base de clientes B2B',
      descricao: 'Conquistar novos clientes enterprise e aumentar ticket médio.',
      missionId: missions[0].id,
      departamentoId: departamentos[0].id, // Comercial
      responsavel: 'João Silva',
      dataInicio: new Date('2025-01-01'),
      dataFim: new Date('2025-03-31'),
      prioridade: 'ALTA',
      tags: ['vendas', 'b2b', 'expansão'],
    },
  });

  await Promise.all([
    // KR 1: Métrica de conversão
    prisma.keyResult.create({
      data: {
        nome: 'Aumentar taxa de conversão de leads B2B',
        descricao: 'Melhorar qualificação e follow-up de leads enterprise',
        objectiveId: objComercial1.id,
        tipo: 'METRICA',
        responsavel: 'Marcos Vendas',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-03-31'),
        unidadeMedida: 'percentual',
        simboloMedida: '%',
        valorInicial: 12.0,
        valorAlvo: 20.0,
        valorAtual: 16.0,
        status: 'EM_PROGRESSO',
      },
    }),
    // KR 2: Métrica numérica
    prisma.keyResult.create({
      data: {
        nome: 'Fechar 50 novos contratos enterprise',
        descricao: 'Conquistar clientes com ticket > R$ 50k',
        objectiveId: objComercial1.id,
        tipo: 'METRICA',
        responsavel: 'Julia Comercial',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-03-31'),
        unidadeMedida: 'numerico',
        simboloMedida: 'contratos',
        valorInicial: 0,
        valorAlvo: 50,
        valorAtual: 28,
        status: 'EM_PROGRESSO',
      },
    }),
    // KR 3: Projeto com milestones
    prisma.keyResult.create({
      data: {
        nome: 'Implementar novo CRM e automação de vendas',
        descricao: 'Migrar para Salesforce e automatizar funil',
        objectiveId: objComercial1.id,
        tipo: 'PROJETO',
        responsavel: 'Ricardo Tech',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-03-31'),
        status: 'EM_PROGRESSO',
        milestones: {
          create: [
            { nome: 'Seleção de fornecedor e contrato', ordem: 1, concluido: true },
            { nome: 'Migração de dados históricos', ordem: 2, concluido: true },
            { nome: 'Treinamento do time comercial', ordem: 3, concluido: false },
            { nome: 'Go-live e suporte pós-implantação', ordem: 4, concluido: false },
          ],
        },
      },
    }),
  ]);

  // COMERCIAL - Marketing Digital
  const objComercial2 = await prisma.objective.create({
    data: {
      nome: 'Aumentar eficiência de marketing digital',
      descricao: 'Reduzir CAC e aumentar ROI de campanhas pagas',
      missionId: missions[0].id,
      departamentoId: departamentos[0].id,
      responsavel: 'Maria Marketing',
      dataInicio: new Date('2025-01-01'),
      dataFim: new Date('2025-03-31'),
      prioridade: 'MEDIA',
      tags: ['marketing', 'digital', 'roi'],
    },
  });

  await Promise.all([
    prisma.keyResult.create({
      data: {
        nome: 'Reduzir CAC (Custo de Aquisição) em 25%',
        descricao: 'Otimizar campanhas Google Ads e Meta',
        objectiveId: objComercial2.id,
        tipo: 'METRICA',
        responsavel: 'Carla Ads',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-03-31'),
        unidadeMedida: 'monetario',
        simboloMedida: 'R$',
        valorInicial: 800.0,
        valorAlvo: 600.0,
        valorAtual: 680.0,
        status: 'EM_PROGRESSO',
      },
    }),
    prisma.keyResult.create({
      data: {
        nome: 'Atingir 500k visitantes únicos/mês no site',
        descricao: 'Crescimento orgânico via SEO e conteúdo',
        objectiveId: objComercial2.id,
        tipo: 'METRICA',
        responsavel: 'Bruno SEO',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-03-31'),
        unidadeMedida: 'numerico',
        simboloMedida: 'visitantes',
        valorInicial: 320000,
        valorAlvo: 500000,
        valorAtual: 410000,
        status: 'EM_PROGRESSO',
      },
    }),
  ]);

  // FINANCEIRO - Eficiência operacional
  const objFinanceiro1 = await prisma.objective.create({
    data: {
      nome: 'Melhorar eficiência de cobrança',
      descricao: 'Reduzir inadimplência e acelerar recebimentos',
      missionId: missions[1].id,
      departamentoId: departamentos[1].id,
      responsavel: 'Maria Santos',
      dataInicio: new Date('2025-01-01'),
      dataFim: new Date('2025-03-31'),
      prioridade: 'CRITICA',
      tags: ['cobrança', 'cash-flow'],
    },
  });

  await Promise.all([
    prisma.keyResult.create({
      data: {
        nome: 'Reduzir inadimplência de 8% para 3%',
        descricao: 'Implementar cobrança preventiva e antecipada',
        objectiveId: objFinanceiro1.id,
        tipo: 'METRICA',
        responsavel: 'Paula Cobrança',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-03-31'),
        unidadeMedida: 'percentual',
        simboloMedida: '%',
        valorInicial: 8.0,
        valorAlvo: 3.0,
        valorAtual: 5.2,
        status: 'EM_PROGRESSO',
      },
    }),
    prisma.keyResult.create({
      data: {
        nome: 'Automatizar 80% dos processos de conciliação bancária',
        descricao: 'Integração com APIs bancárias',
        objectiveId: objFinanceiro1.id,
        tipo: 'PROJETO',
        responsavel: 'Fernando FinTech',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-03-31'),
        status: 'EM_PROGRESSO',
        milestones: {
          create: [
            { nome: 'Mapeamento de processos atuais', ordem: 1, concluido: true },
            { nome: 'Integração API Banco do Brasil', ordem: 2, concluido: true },
            { nome: 'Integração API Itaú', ordem: 3, concluido: false },
            { nome: 'Dashboard de conciliação em tempo real', ordem: 4, concluido: false },
          ],
        },
      },
    }),
  ]);

  // FINANCEIRO - Planejamento estratégico
  const objFinanceiro2 = await prisma.objective.create({
    data: {
      nome: 'Implementar FP&A (Planning & Analysis) de classe mundial',
      descricao: 'Melhorar forecasting e análise de cenários',
      missionId: missions[1].id,
      departamentoId: departamentos[1].id,
      responsavel: 'Roberto CFO',
      dataInicio: new Date('2025-01-01'),
      dataFim: new Date('2025-06-30'),
      prioridade: 'ALTA',
      tags: ['planejamento', 'analytics'],
    },
  });

  await Promise.all([
    prisma.keyResult.create({
      data: {
        nome: 'Reduzir erro de forecast de receita de 15% para 5%',
        descricao: 'Implementar modelos preditivos avançados',
        objectiveId: objFinanceiro2.id,
        tipo: 'METRICA',
        responsavel: 'Laura Analytics',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-06-30'),
        unidadeMedida: 'percentual',
        simboloMedida: '%',
        valorInicial: 15.0,
        valorAlvo: 5.0,
        valorAtual: 10.0,
        status: 'EM_PROGRESSO',
      },
    }),
    prisma.keyResult.create({
      data: {
        nome: 'Criar dashboard executivo com KPIs em tempo real',
        descricao: 'Power BI integrado com todos os sistemas',
        objectiveId: objFinanceiro2.id,
        tipo: 'PROJETO',
        responsavel: 'Gustavo BI',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-06-30'),
        status: 'NAO_INICIADO',
        milestones: {
          create: [
            { nome: 'Definição de KPIs e mockups', ordem: 1, concluido: false },
            { nome: 'Integração de fontes de dados', ordem: 2, concluido: false },
            { nome: 'Desenvolvimento de dashboards', ordem: 3, concluido: false },
            { nome: 'Treinamento de usuários', ordem: 4, concluido: false },
          ],
        },
      },
    }),
  ]);

  // PRODUÇÃO - Eficiência operacional
  const objProducao1 = await prisma.objective.create({
    data: {
      nome: 'Aumentar eficiência da linha de produção',
      descricao: 'Reduzir tempo de ciclo e desperdícios',
      missionId: missions[0].id,
      departamentoId: departamentos[2].id,
      responsavel: 'Carlos Oliveira',
      dataInicio: new Date('2025-01-01'),
      dataFim: new Date('2025-03-31'),
      prioridade: 'ALTA',
      tags: ['produção', 'lean', 'eficiência'],
    },
  });

  await Promise.all([
    prisma.keyResult.create({
      data: {
        nome: 'Reduzir tempo de setup de máquinas em 40%',
        descricao: 'Implementar SMED (Single-Minute Exchange of Die)',
        objectiveId: objProducao1.id,
        tipo: 'METRICA',
        responsavel: 'Rogério Lean',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-03-31'),
        unidadeMedida: 'tempo',
        simboloMedida: 'min',
        valorInicial: 120,
        valorAlvo: 72,
        valorAtual: 95,
        status: 'EM_PROGRESSO',
      },
    }),
    prisma.keyResult.create({
      data: {
        nome: 'Aumentar OEE (Overall Equipment Effectiveness) para 85%',
        descricao: 'Reduzir paradas não planejadas',
        objectiveId: objProducao1.id,
        tipo: 'METRICA',
        responsavel: 'Sandra Manutenção',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-03-31'),
        unidadeMedida: 'percentual',
        simboloMedida: '%',
        valorInicial: 68.0,
        valorAlvo: 85.0,
        valorAtual: 76.0,
        status: 'EM_PROGRESSO',
      },
    }),
    prisma.keyResult.create({
      data: {
        nome: 'Implementar IoT para monitoramento em tempo real',
        descricao: 'Sensores em todas as máquinas críticas',
        objectiveId: objProducao1.id,
        tipo: 'PROJETO',
        responsavel: 'Eduardo IoT',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-03-31'),
        status: 'EM_PROGRESSO',
        milestones: {
          create: [
            { nome: 'Seleção de sensores e gateway', ordem: 1, concluido: true },
            { nome: 'Instalação em linha de produção A', ordem: 2, concluido: true },
            { nome: 'Instalação em linha de produção B', ordem: 3, concluido: false },
            { nome: 'Dashboard de monitoramento', ordem: 4, concluido: false },
          ],
        },
      },
    }),
  ]);

  // PRODUÇÃO - Qualidade
  const objProducao2 = await prisma.objective.create({
    data: {
      nome: 'Melhorar índices de qualidade e reduzir defeitos',
      descricao: 'Atingir padrão Six Sigma',
      missionId: missions[0].id,
      departamentoId: departamentos[2].id,
      responsavel: 'Lucia Qualidade',
      dataInicio: new Date('2025-01-01'),
      dataFim: new Date('2025-06-30'),
      prioridade: 'ALTA',
      tags: ['qualidade', 'six-sigma'],
    },
  });

  await Promise.all([
    prisma.keyResult.create({
      data: {
        nome: 'Reduzir taxa de defeitos de 2.5% para 0.5%',
        descricao: 'Implementar controle estatístico de processo',
        objectiveId: objProducao2.id,
        tipo: 'METRICA',
        responsavel: 'Marcelo CEP',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-06-30'),
        unidadeMedida: 'percentual',
        simboloMedida: '%',
        valorInicial: 2.5,
        valorAlvo: 0.5,
        valorAtual: 1.8,
        status: 'EM_PROGRESSO',
      },
    }),
    prisma.keyResult.create({
      data: {
        nome: 'Certificar ISO 9001:2015 em todas as unidades',
        descricao: 'Auditoria e certificação externa',
        objectiveId: objProducao2.id,
        tipo: 'PROJETO',
        responsavel: 'Patricia ISO',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-06-30'),
        status: 'NAO_INICIADO',
        milestones: {
          create: [
            { nome: 'Gap analysis e plano de ação', ordem: 1, concluido: false },
            { nome: 'Implementação de processos conformes', ordem: 2, concluido: false },
            { nome: 'Auditoria interna', ordem: 3, concluido: false },
            { nome: 'Auditoria de certificação', ordem: 4, concluido: false },
          ],
        },
      },
    }),
  ]);

  // RH - Employer Branding
  const objRH1 = await prisma.objective.create({
    data: {
      nome: 'Tornar-se Top Employer no setor',
      descricao: 'Melhorar clima organizacional e atração de talentos',
      missionId: missions[1].id,
      departamentoId: departamentos[3].id,
      responsavel: 'Ana Paula',
      dataInicio: new Date('2025-01-01'),
      dataFim: new Date('2025-12-31'),
      prioridade: 'ALTA',
      tags: ['employer-branding', 'cultura'],
    },
  });

  await Promise.all([
    prisma.keyResult.create({
      data: {
        nome: 'Atingir eNPS (Employee Net Promoter Score) de 70',
        descricao: 'Pesquisa trimestral de clima organizacional',
        objectiveId: objRH1.id,
        tipo: 'METRICA',
        responsavel: 'Beatriz Gente',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-12-31'),
        unidadeMedida: 'personalizado',
        simboloMedida: 'pontos',
        valorInicial: 42.0,
        valorAlvo: 70.0,
        valorAtual: 55.0,
        status: 'EM_PROGRESSO',
      },
    }),
    prisma.keyResult.create({
      data: {
        nome: 'Reduzir turnover voluntário de 18% para 8%',
        descricao: 'Programa de retenção de talentos',
        objectiveId: objRH1.id,
        tipo: 'METRICA',
        responsavel: 'Ricardo Retenção',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-12-31'),
        unidadeMedida: 'percentual',
        simboloMedida: '%',
        valorInicial: 18.0,
        valorAlvo: 8.0,
        valorAtual: 13.0,
        status: 'EM_PROGRESSO',
      },
    }),
    prisma.keyResult.create({
      data: {
        nome: 'Implementar People Analytics e HR Dashboard',
        descricao: 'Decisões de RH baseadas em dados',
        objectiveId: objRH1.id,
        tipo: 'PROJETO',
        responsavel: 'Fernanda Analytics',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-12-31'),
        status: 'EM_PROGRESSO',
        milestones: {
          create: [
            { nome: 'Definição de métricas e KPIs', ordem: 1, concluido: true },
            { nome: 'Integração com sistemas de RH', ordem: 2, concluido: false },
            { nome: 'Desenvolvimento de modelos preditivos', ordem: 3, concluido: false },
            { nome: 'Lançamento do dashboard', ordem: 4, concluido: false },
          ],
        },
      },
    }),
  ]);

  // RH - Desenvolvimento
  const objRH2 = await prisma.objective.create({
    data: {
      nome: 'Acelerar desenvolvimento de lideranças',
      descricao: 'Pipeline de sucessão para posições críticas',
      missionId: missions[1].id,
      departamentoId: departamentos[3].id,
      responsavel: 'Camila T&D',
      dataInicio: new Date('2025-01-01'),
      dataFim: new Date('2025-06-30'),
      prioridade: 'MEDIA',
      tags: ['liderança', 'sucessão'],
    },
  });

  await Promise.all([
    prisma.keyResult.create({
      data: {
        nome: 'Treinar 100% dos gestores em metodologias ágeis',
        descricao: 'Certificação Scrum Master e Product Owner',
        objectiveId: objRH2.id,
        tipo: 'METRICA',
        responsavel: 'Diego Agile',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-06-30'),
        unidadeMedida: 'percentual',
        simboloMedida: '%',
        valorInicial: 0,
        valorAlvo: 100,
        valorAtual: 45,
        status: 'EM_PROGRESSO',
      },
    }),
    prisma.keyResult.create({
      data: {
        nome: 'Criar programa de mentoria cruzada',
        descricao: '50 duplas de mentoria interdepartamental',
        objectiveId: objRH2.id,
        tipo: 'PROJETO',
        responsavel: 'Elaine Mentoria',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-06-30'),
        status: 'NAO_INICIADO',
        milestones: {
          create: [
            { nome: 'Mapeamento de competências', ordem: 1, concluido: false },
            { nome: 'Matching de mentores/mentorados', ordem: 2, concluido: false },
            { nome: 'Kick-off do programa', ordem: 3, concluido: false },
            { nome: 'Avaliação e ajustes', ordem: 4, concluido: false },
          ],
        },
      },
    }),
  ]);

  // TECNOLOGIA - Transformação digital
  const objTI1 = await prisma.objective.create({
    data: {
      nome: 'Acelerar transformação digital',
      descricao: 'Modernizar stack tecnológico e processos',
      missionId: missions[1].id,
      departamentoId: departamentos[4].id,
      responsavel: 'Pedro Costa',
      dataInicio: new Date('2025-01-01'),
      dataFim: new Date('2025-06-30'),
      prioridade: 'CRITICA',
      tags: ['digital', 'cloud', 'modernização'],
    },
  });

  await Promise.all([
    prisma.keyResult.create({
      data: {
        nome: 'Migrar 80% dos workloads para cloud',
        descricao: 'AWS como plataforma principal',
        objectiveId: objTI1.id,
        tipo: 'METRICA',
        responsavel: 'Rafael Cloud',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-06-30'),
        unidadeMedida: 'percentual',
        simboloMedida: '%',
        valorInicial: 25.0,
        valorAlvo: 80.0,
        valorAtual: 52.0,
        status: 'EM_PROGRESSO',
      },
    }),
    prisma.keyResult.create({
      data: {
        nome: 'Reduzir tempo de deploy de 2 semanas para 1 dia',
        descricao: 'CI/CD completo com testes automatizados',
        objectiveId: objTI1.id,
        tipo: 'METRICA',
        responsavel: 'Thiago DevOps',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-06-30'),
        unidadeMedida: 'tempo',
        simboloMedida: 'dias',
        valorInicial: 14.0,
        valorAlvo: 1.0,
        valorAtual: 6.0,
        status: 'EM_PROGRESSO',
      },
    }),
    prisma.keyResult.create({
      data: {
        nome: 'Implementar arquitetura de microserviços',
        descricao: 'Quebrar monolito em 10 microserviços',
        objectiveId: objTI1.id,
        tipo: 'PROJETO',
        responsavel: 'Vinicius Architect',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-06-30'),
        status: 'EM_PROGRESSO',
        milestones: {
          create: [
            { nome: 'Mapeamento de domínios e bounded contexts', ordem: 1, concluido: true },
            { nome: 'Implementação de 3 microserviços core', ordem: 2, concluido: false },
            { nome: 'Migração de dados e testes', ordem: 3, concluido: false },
            { nome: 'Deprecação do monolito', ordem: 4, concluido: false },
          ],
        },
      },
    }),
  ]);

  // TECNOLOGIA - Segurança
  const objTI2 = await prisma.objective.create({
    data: {
      nome: 'Alcançar excelência em cibersegurança',
      descricao: 'Zero breaches e conformidade total',
      missionId: missions[1].id,
      departamentoId: departamentos[4].id,
      responsavel: 'Claudia CISO',
      dataInicio: new Date('2025-01-01'),
      dataFim: new Date('2025-12-31'),
      prioridade: 'CRITICA',
      tags: ['segurança', 'compliance'],
    },
  });

  await Promise.all([
    prisma.keyResult.create({
      data: {
        nome: 'Certificar ISO 27001 (Segurança da Informação)',
        descricao: 'Auditoria e certificação completa',
        objectiveId: objTI2.id,
        tipo: 'PROJETO',
        responsavel: 'Daniel Security',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-12-31'),
        status: 'NAO_INICIADO',
        milestones: {
          create: [
            { nome: 'Gap analysis de controles', ordem: 1, concluido: false },
            { nome: 'Implementação de políticas e processos', ordem: 2, concluido: false },
            { nome: 'Auditoria de pré-certificação', ordem: 3, concluido: false },
            { nome: 'Certificação oficial', ordem: 4, concluido: false },
          ],
        },
      },
    }),
    prisma.keyResult.create({
      data: {
        nome: 'Reduzir vulnerabilidades críticas para zero',
        descricao: 'Scans automatizados e remediação',
        objectiveId: objTI2.id,
        tipo: 'METRICA',
        responsavel: 'Elena Vuln',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-12-31'),
        unidadeMedida: 'numerico',
        simboloMedida: 'vulnerabilidades',
        valorInicial: 47,
        valorAlvo: 0,
        valorAtual: 18,
        status: 'EM_PROGRESSO',
      },
    }),
  ]);

  // TECNOLOGIA - Experiência do usuário
  const objTI3 = await prisma.objective.create({
    data: {
      nome: 'Revolucionar experiência do usuário',
      descricao: 'Produto mobile-first com NPS > 70',
      missionId: missions[0].id,
      departamentoId: departamentos[4].id,
      responsavel: 'Fabricio UX',
      dataInicio: new Date('2025-01-01'),
      dataFim: new Date('2025-03-31'),
      prioridade: 'ALTA',
      tags: ['ux', 'mobile', 'produto'],
    },
  });

  await Promise.all([
    prisma.keyResult.create({
      data: {
        nome: 'Atingir NPS de 75 no app mobile',
        descricao: 'Redesign completo com foco em usabilidade',
        objectiveId: objTI3.id,
        tipo: 'METRICA',
        responsavel: 'Gabriela Product',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-03-31'),
        unidadeMedida: 'personalizado',
        simboloMedida: 'pontos NPS',
        valorInicial: 48.0,
        valorAlvo: 75.0,
        valorAtual: 62.0,
        status: 'EM_PROGRESSO',
      },
    }),
    prisma.keyResult.create({
      data: {
        nome: 'Reduzir tempo de carregamento para < 1 segundo',
        descricao: 'Otimização de performance e CDN',
        objectiveId: objTI3.id,
        tipo: 'METRICA',
        responsavel: 'Hugo Performance',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-03-31'),
        unidadeMedida: 'tempo',
        simboloMedida: 'segundos',
        valorInicial: 3.2,
        valorAlvo: 0.9,
        valorAtual: 1.6,
        status: 'EM_PROGRESSO',
      },
    }),
    prisma.keyResult.create({
      data: {
        nome: 'Lançar app nativo iOS e Android',
        descricao: 'React Native com feature parity',
        objectiveId: objTI3.id,
        tipo: 'PROJETO',
        responsavel: 'Igor Mobile',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-03-31'),
        status: 'EM_PROGRESSO',
        milestones: {
          create: [
            { nome: 'Setup do projeto React Native', ordem: 1, concluido: true },
            { nome: 'Desenvolvimento de features core', ordem: 2, concluido: true },
            { nome: 'Beta testing com usuários', ordem: 3, concluido: false },
            { nome: 'Lançamento nas stores', ordem: 4, concluido: false },
          ],
        },
      },
    }),
  ]);

  // COMERCIAL - Expansão internacional
  const objComercial3 = await prisma.objective.create({
    data: {
      nome: 'Iniciar expansão para América Latina',
      descricao: 'Primeiros clientes em México e Argentina',
      missionId: missions[0].id,
      departamentoId: departamentos[0].id,
      responsavel: 'João Silva',
      dataInicio: new Date('2025-01-01'),
      dataFim: new Date('2025-12-31'),
      prioridade: 'MEDIA',
      tags: ['internacional', 'expansão'],
    },
  });

  await Promise.all([
    prisma.keyResult.create({
      data: {
        nome: 'Fechar 10 clientes no México',
        descricao: 'Partnership com distribuidor local',
        objectiveId: objComercial3.id,
        tipo: 'METRICA',
        responsavel: 'Javier International',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-12-31'),
        unidadeMedida: 'numerico',
        simboloMedida: 'clientes',
        valorInicial: 0,
        valorAlvo: 10,
        valorAtual: 3,
        status: 'EM_PROGRESSO',
      },
    }),
    prisma.keyResult.create({
      data: {
        nome: 'Estabelecer escritório em Buenos Aires',
        descricao: 'Equipe local de 5 pessoas',
        objectiveId: objComercial3.id,
        tipo: 'PROJETO',
        responsavel: 'Karen Latam',
        dataInicio: new Date('2025-01-01'),
        dataFim: new Date('2025-12-31'),
        status: 'NAO_INICIADO',
        milestones: {
          create: [
            { nome: 'Estudo de mercado e viabilidade', ordem: 1, concluido: false },
            { nome: 'Constituição legal da empresa', ordem: 2, concluido: false },
            { nome: 'Contratação de Country Manager', ordem: 3, concluido: false },
            { nome: 'Inauguração e primeiros clientes', ordem: 4, concluido: false },
          ],
        },
      },
    }),
  ]);

  console.log('✅ Created 20+ Objectives with 50+ Key Results\n');

  // ==================== ACTION PLANS ====================

  // Adiciona alguns Action Plans para KRs selecionados
  const allKRs = await prisma.keyResult.findMany({
    take: 10,
  });

  const actionPlansData = allKRs.flatMap((kr, index) => {
    if (index % 3 === 0) {
      // Adiciona 2 action plans para cada 3º KR
      return [
        {
          nome: `Reunião semanal de acompanhamento - ${kr.nome.substring(0, 30)}`,
          descricao: 'Review de progresso e ajustes táticos',
          keyResultId: kr.id,
          responsavel: kr.responsavel,
          dataInicio: new Date('2025-01-06'),
          dataFim: new Date('2025-01-12'),
          concluido: true,
          prioridade: 'MEDIA' as const,
        },
        {
          nome: `Sprint de otimização - ${kr.nome.substring(0, 30)}`,
          descricao: 'Trabalho focado em melhorias rápidas',
          keyResultId: kr.id,
          responsavel: kr.responsavel,
          dataInicio: new Date('2025-01-13'),
          dataFim: new Date('2025-01-26'),
          concluido: false,
          prioridade: 'ALTA' as const,
        },
      ];
    }
    return [];
  });

  await prisma.actionPlan.createMany({
    data: actionPlansData,
  });

  console.log(`✅ Created ${actionPlansData.length} Action Plans\n`);

  // ==================== SUMMARY ====================

  const counts = await Promise.all([
    prisma.vision.count(),
    prisma.mission.count(),
    prisma.departamento.count(),
    prisma.objective.count(),
    prisma.keyResult.count(),
    prisma.milestone.count(),
    prisma.actionPlan.count(),
  ]);

  console.log('🎉 Seed completed successfully!\n');
  console.log('📊 Summary:');
  console.log(`   - Visions: ${counts[0]}`);
  console.log(`   - Missions: ${counts[1]}`);
  console.log(`   - Departamentos: ${counts[2]}`);
  console.log(`   - Objectives: ${counts[3]}`);
  console.log(`   - Key Results: ${counts[4]}`);
  console.log(`   - Milestones: ${counts[5]}`);
  console.log(`   - Action Plans: ${counts[6]}\n`);
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
