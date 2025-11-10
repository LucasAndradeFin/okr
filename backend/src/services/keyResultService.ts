/**
 * KeyResult Service
 *
 * @description
 * Serviço para gerenciamento de Key Results com suporte a tipos METRICA e PROJETO.
 * Integra com ProgressCalculator para atualização em cascata.
 */

import { PrismaClient, KeyResult, Milestone, RegistroMetrica } from '@prisma/client';
import { ProgressCalculator } from './progressCalculator';
import { AppError } from '../middlewares/errorHandler';
import {
  CreateKeyResultDTO,
  UpdateKeyResultDTO,
  UpdateRegistroMetricaDTO,
  UpdateMilestoneDTO,
  KeyResultQueryDTO,
} from '../validators/keyResultValidator';

export class KeyResultService {
  private progressCalculator: ProgressCalculator;

  constructor(private prisma: PrismaClient) {
    this.progressCalculator = new ProgressCalculator(prisma);
  }

  /**
   * Cria um novo Key Result
   */
  async create(data: CreateKeyResultDTO): Promise<KeyResult> {
    // Verifica se o Objective existe
    const objective = await this.prisma.objective.findUnique({
      where: { id: data.objectiveId },
    });

    if (!objective) {
      throw new AppError(404, 'Objective não encontrado');
    }

    // Prepara dados baseado no tipo
    if (data.tipo === 'PROJETO') {
      const kr = await this.prisma.keyResult.create({
        data: {
          nome: data.nome,
          descricao: data.descricao,
          objectiveId: data.objectiveId,
          tipo: data.tipo,
          responsavel: data.responsavel,
          dataInicio: data.dataInicio,
          dataFim: data.dataFim,
          milestones: {
            create: data.milestones.map((m, index) => ({
              nome: m.nome,
              ordem: m.ordem ?? index + 1,
              concluido: m.concluido ?? false,
            })),
          },
        },
        include: {
          milestones: true,
        },
      });

      // Recalcula progresso
      await this.progressCalculator.recalculateKeyResult(kr.id);

      return kr;
    } else {
      // METRICA
      const simbolo = data.unidadeMedida === 'personalizado'
        ? data.simboloMedida
        : this.getSimboloMedida(data.unidadeMedida);

      const kr = await this.prisma.keyResult.create({
        data: {
          nome: data.nome,
          descricao: data.descricao,
          objectiveId: data.objectiveId,
          tipo: data.tipo,
          responsavel: data.responsavel,
          dataInicio: data.dataInicio,
          dataFim: data.dataFim,
          unidadeMedida: data.unidadeMedida,
          simboloMedida: simbolo,
          valorInicial: data.valorInicial,
          valorAlvo: data.valorAlvo,
          valorAtual: data.valorAtual ?? data.valorInicial,
        },
      });

      // Se há valor atual diferente do inicial, recalcula
      if (data.valorAtual && data.valorAtual !== data.valorInicial) {
        await this.progressCalculator.recalculateKeyResult(kr.id);
      }

      return kr;
    }
  }

  /**
   * Lista Key Results com filtros
   */
  async list(query: KeyResultQueryDTO) {
    const { objectiveId, tipo, status, page, limit } = query;

    const where: any = {
      deletedAt: null,
    };

    if (objectiveId) where.objectiveId = objectiveId;
    if (tipo) where.tipo = tipo;
    if (status) where.status = status;

    const [data, total] = await Promise.all([
      this.prisma.keyResult.findMany({
        where,
        include: {
          objective: {
            select: {
              nome: true,
              departamento: {
                select: { nome: true, cor: true, icone: true },
              },
            },
          },
          milestones: true,
          _count: {
            select: {
              registros: true,
              actionPlans: true,
            },
          },
        },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.keyResult.count({ where }),
    ]);

    return {
      data,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  /**
   * Busca Key Result por ID
   */
  async findById(id: string): Promise<KeyResult | null> {
    return this.prisma.keyResult.findUnique({
      where: { id, deletedAt: null },
      include: {
        objective: {
          include: {
            departamento: true,
            mission: true,
          },
        },
        milestones: {
          orderBy: { ordem: 'asc' },
        },
        registros: {
          orderBy: { data: 'desc' },
          take: 10,
        },
        actionPlans: {
          where: { deletedAt: null },
        },
      },
    });
  }

  /**
   * Atualiza Key Result
   */
  async update(id: string, data: UpdateKeyResultDTO): Promise<KeyResult> {
    const kr = await this.prisma.keyResult.update({
      where: { id },
      data,
    });

    // Se atualizou valorAtual, recalcula progresso
    if (data.valorAtual !== undefined) {
      await this.progressCalculator.recalculateKeyResult(id);
    }

    return kr;
  }

  /**
   * Deleta Key Result (soft delete)
   */
  async delete(id: string): Promise<void> {
    const kr = await this.prisma.keyResult.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    // Recalcula progresso do Objective
    await this.progressCalculator.recalculateObjective(kr.objectiveId);
  }

  /**
   * Adiciona registro de métrica
   */
  async addRegistroMetrica(
    keyResultId: string,
    data: UpdateRegistroMetricaDTO
  ): Promise<RegistroMetrica> {
    // Verifica se o KR é do tipo MÉTRICA
    const kr = await this.prisma.keyResult.findUnique({
      where: { id: keyResultId },
    });

    if (!kr) {
      throw new AppError(404, 'Key Result não encontrado');
    }

    if (kr.tipo !== 'METRICA') {
      throw new AppError(400, 'Apenas Key Results do tipo MÉTRICA podem ter registros');
    }

    const registro = await this.prisma.registroMetrica.create({
      data: {
        keyResultId,
        valor: data.valor,
        observacao: data.observacao,
        data: data.data,
      },
    });

    // Recalcula progresso
    await this.progressCalculator.recalculateFromRegistro(registro.id);

    return registro;
  }

  /**
   * Atualiza milestone
   */
  async updateMilestone(
    milestoneId: string,
    data: UpdateMilestoneDTO
  ): Promise<Milestone> {
    const milestone = await this.prisma.milestone.update({
      where: { id: milestoneId },
      data: {
        concluido: data.concluido,
        dataConclusao: data.concluido ? data.dataConclusao ?? new Date() : null,
      },
    });

    // Recalcula progresso
    await this.progressCalculator.recalculateFromMilestone(milestoneId);

    return milestone;
  }

  /**
   * Helper para obter símbolo da unidade de medida
   */
  private getSimboloMedida(unidade: string): string {
    const simbolos: Record<string, string> = {
      percentual: '%',
      monetario: 'R$',
      numerico: 'un',
      tempo: 'h',
      conversao: '%',
    };

    return simbolos[unidade] || '';
  }
}
