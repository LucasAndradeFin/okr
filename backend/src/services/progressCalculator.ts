/**
 * ProgressCalculator Service
 *
 * @description
 * Serviço responsável pelo cálculo em cascata de progresso.
 * Quando uma entidade é atualizada, o progresso propaga para cima:
 * ActionPlan → KeyResult → Objective → Mission → Vision
 *
 * @example
 * // Ao marcar um milestone como concluído
 * await progressCalculator.recalculateFromKeyResult(keyResultId);
 */

import { PrismaClient } from '@prisma/client';

export class ProgressCalculator {
  constructor(private prisma: PrismaClient) {}

  /**
   * Recalcula progresso de um KeyResult baseado em seus milestones ou registros
   *
   * @param keyResultId - ID do Key Result
   * @returns Progresso calculado (0-100)
   */
  async recalculateKeyResult(keyResultId: string): Promise<number> {
    const kr = await this.prisma.keyResult.findUnique({
      where: { id: keyResultId, deletedAt: null },
      include: {
        milestones: true,
        registros: { orderBy: { data: 'desc' }, take: 1 },
      },
    });

    if (!kr) {
      throw new Error(`KeyResult ${keyResultId} não encontrado`);
    }

    let progresso = 0;

    if (kr.tipo === 'PROJETO') {
      // Progresso = % de milestones concluídos
      const total = kr.milestones.length;
      const concluidos = kr.milestones.filter(m => m.concluido).length;
      progresso = total > 0 ? (concluidos / total) * 100 : 0;
    } else if (kr.tipo === 'METRICA') {
      // Progresso = (atual - inicial) / (alvo - inicial) * 100
      const { valorInicial, valorAlvo, valorAtual } = kr;

      if (valorInicial !== null && valorAlvo !== null && valorAtual !== null) {
        const delta = valorAlvo - valorInicial;

        if (delta !== 0) {
          progresso = ((valorAtual - valorInicial) / delta) * 100;
          // Limita entre 0 e 150 (permite ultrapassar meta em 50%)
          progresso = Math.min(150, Math.max(0, progresso));
        }
      }
    }

    // Atualiza status baseado no progresso
    let status = kr.status;
    if (progresso === 0) {
      status = 'NAO_INICIADO';
    } else if (progresso === 100) {
      status = 'CONCLUIDO';
    } else if (progresso > 0 && progresso < 100) {
      status = 'EM_PROGRESSO';

      // Verifica se está atrasado
      const hoje = new Date();
      const dataFim = new Date(kr.dataFim);
      const dataInicio = new Date(kr.dataInicio);

      const tempoTotal = dataFim.getTime() - dataInicio.getTime();
      const tempoDecorrido = hoje.getTime() - dataInicio.getTime();
      const progressoEsperado = (tempoDecorrido / tempoTotal) * 100;

      // Se o progresso real está 20% abaixo do esperado, marca como atrasado
      if (progresso < progressoEsperado - 20) {
        status = 'ATRASADO';
      }
    }

    // Atualiza no banco
    await this.prisma.keyResult.update({
      where: { id: keyResultId },
      data: {
        progresso: Math.round(progresso * 100) / 100,
        status,
      },
    });

    // Propaga para Objective
    await this.recalculateObjective(kr.objectiveId);

    return progresso;
  }

  /**
   * Recalcula progresso de um Objective baseado em seus KRs
   *
   * @param objectiveId - ID do Objective
   * @returns Progresso calculado (0-100)
   */
  async recalculateObjective(objectiveId: string): Promise<number> {
    const krs = await this.prisma.keyResult.findMany({
      where: { objectiveId, deletedAt: null },
      select: { progresso: true },
    });

    const progresso = krs.length > 0
      ? krs.reduce((sum, kr) => sum + (kr.progresso || 0), 0) / krs.length
      : 0;

    // Atualiza status
    let status: any = 'NAO_INICIADO';
    if (progresso === 0) {
      status = 'NAO_INICIADO';
    } else if (progresso === 100) {
      status = 'CONCLUIDO';
    } else if (progresso > 0) {
      status = 'EM_PROGRESSO';
    }

    const objective = await this.prisma.objective.update({
      where: { id: objectiveId },
      data: {
        progresso: Math.round(progresso * 100) / 100,
        status,
      },
    });

    // Propaga para Mission
    await this.recalculateMission(objective.missionId);

    return progresso;
  }

  /**
   * Recalcula progresso de uma Mission baseado em seus Objectives
   *
   * @param missionId - ID da Mission
   * @returns Progresso calculado (0-100)
   */
  async recalculateMission(missionId: string): Promise<number> {
    const objectives = await this.prisma.objective.findMany({
      where: { missionId, deletedAt: null },
      select: { progresso: true },
    });

    const progresso = objectives.length > 0
      ? objectives.reduce((sum, obj) => sum + (obj.progresso || 0), 0) / objectives.length
      : 0;

    const mission = await this.prisma.mission.update({
      where: { id: missionId },
      data: { progresso: Math.round(progresso * 100) / 100 },
    });

    // Propaga para Vision
    await this.recalculateVision(mission.visionId);

    return progresso;
  }

  /**
   * Recalcula progresso de uma Vision baseado em suas Missions
   *
   * @param visionId - ID da Vision
   * @returns Progresso calculado (0-100)
   */
  async recalculateVision(visionId: string): Promise<number> {
    const missions = await this.prisma.mission.findMany({
      where: { visionId, deletedAt: null },
      select: { progresso: true },
    });

    const progresso = missions.length > 0
      ? missions.reduce((sum, m) => sum + (m.progresso || 0), 0) / missions.length
      : 0;

    await this.prisma.vision.update({
      where: { id: visionId },
      data: { progresso: Math.round(progresso * 100) / 100 },
    });

    return progresso;
  }

  /**
   * Recalcula toda a hierarquia a partir de um ActionPlan
   *
   * @param actionPlanId - ID do Action Plan
   */
  async recalculateFromActionPlan(actionPlanId: string): Promise<void> {
    const actionPlan = await this.prisma.actionPlan.findUnique({
      where: { id: actionPlanId },
      select: { keyResultId: true },
    });

    if (!actionPlan) {
      throw new Error(`ActionPlan ${actionPlanId} não encontrado`);
    }

    await this.recalculateKeyResult(actionPlan.keyResultId);
  }

  /**
   * Recalcula toda hierarquia a partir de um Milestone
   *
   * @param milestoneId - ID do Milestone
   */
  async recalculateFromMilestone(milestoneId: string): Promise<void> {
    const milestone = await this.prisma.milestone.findUnique({
      where: { id: milestoneId },
      select: { keyResultId: true },
    });

    if (!milestone) {
      throw new Error(`Milestone ${milestoneId} não encontrado`);
    }

    await this.recalculateKeyResult(milestone.keyResultId);
  }

  /**
   * Recalcula toda hierarquia a partir de um Registro de Métrica
   *
   * @param registroId - ID do Registro
   */
  async recalculateFromRegistro(registroId: string): Promise<void> {
    const registro = await this.prisma.registroMetrica.findUnique({
      where: { id: registroId },
      select: { keyResultId: true },
    });

    if (!registro) {
      throw new Error(`Registro ${registroId} não encontrado`);
    }

    // Atualiza valorAtual do KR com o último registro
    const kr = await this.prisma.keyResult.findUnique({
      where: { id: registro.keyResultId },
      include: {
        registros: {
          orderBy: { data: 'desc' },
          take: 1,
        },
      },
    });

    if (kr && kr.registros.length > 0) {
      await this.prisma.keyResult.update({
        where: { id: kr.id },
        data: { valorAtual: kr.registros[0].valor },
      });
    }

    await this.recalculateKeyResult(registro.keyResultId);
  }
}
