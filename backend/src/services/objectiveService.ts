/**
 * Objective Service
 */

import { PrismaClient, Objective } from '@prisma/client';
import { ProgressCalculator } from './progressCalculator';
import { AppError } from '../middlewares/errorHandler';
import {
  CreateObjectiveDTO,
  UpdateObjectiveDTO,
  ObjectiveQueryDTO,
} from '../validators/objectiveValidator';

export class ObjectiveService {
  private progressCalculator: ProgressCalculator;

  constructor(private prisma: PrismaClient) {
    this.progressCalculator = new ProgressCalculator(prisma);
  }

  async create(data: CreateObjectiveDTO): Promise<Objective> {
    // Verifica se Mission e Departamento existem
    const [mission, departamento] = await Promise.all([
      this.prisma.mission.findUnique({ where: { id: data.missionId } }),
      this.prisma.departamento.findUnique({ where: { id: data.departamentoId } }),
    ]);

    if (!mission) {
      throw new AppError(404, 'Mission não encontrada');
    }

    if (!departamento) {
      throw new AppError(404, 'Departamento não encontrado');
    }

    const objective = await this.prisma.objective.create({
      data,
    });

    // Recalcula progresso da Mission
    await this.progressCalculator.recalculateMission(objective.missionId);

    return objective;
  }

  async list(query: ObjectiveQueryDTO) {
    const { missionId, departamentoId, status, prioridade, responsavel, search, page, limit } = query;

    const where: any = {
      deletedAt: null,
    };

    if (missionId) where.missionId = missionId;
    if (departamentoId) where.departamentoId = departamentoId;
    if (status) where.status = status;
    if (prioridade) where.prioridade = prioridade;
    if (responsavel) where.responsavel = { contains: responsavel, mode: 'insensitive' };
    if (search) {
      where.OR = [
        { nome: { contains: search, mode: 'insensitive' } },
        { descricao: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [data, total] = await Promise.all([
      this.prisma.objective.findMany({
        where,
        include: {
          departamento: true,
          mission: {
            select: { nome: true },
          },
          _count: {
            select: { keyResults: true },
          },
        },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.objective.count({ where }),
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

  async findById(id: string) {
    return this.prisma.objective.findUnique({
      where: { id, deletedAt: null },
      include: {
        departamento: true,
        mission: {
          include: {
            vision: true,
          },
        },
        keyResults: {
          where: { deletedAt: null },
          include: {
            _count: {
              select: {
                milestones: true,
                actionPlans: true,
              },
            },
          },
        },
      },
    });
  }

  async update(id: string, data: UpdateObjectiveDTO): Promise<Objective> {
    return this.prisma.objective.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<void> {
    const objective = await this.prisma.objective.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    // Recalcula progresso da Mission
    await this.progressCalculator.recalculateMission(objective.missionId);
  }
}
