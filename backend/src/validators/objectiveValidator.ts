/**
 * Objective Validators
 *
 * @description
 * Validadores Zod para Objectives com validações de datas, status e prioridade.
 */

import { z } from 'zod';

// ==================== ENUMS ====================

export const StatusEnum = z.enum(['NAO_INICIADO', 'EM_PROGRESSO', 'CONCLUIDO', 'ATRASADO', 'BLOQUEADO']);
export const PrioridadeEnum = z.enum(['BAIXA', 'MEDIA', 'ALTA', 'CRITICA']);

// ==================== SCHEMAS ====================

/**
 * Schema para criação de Objective
 */
export const createObjectiveSchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório').max(200, 'Nome deve ter no máximo 200 caracteres'),
  descricao: z.string().max(2000, 'Descrição deve ter no máximo 2000 caracteres').default(''),
  missionId: z.string().uuid('Mission ID inválido'),
  departamentoId: z.string().uuid('Departamento ID inválido'),
  responsavel: z.string().min(1, 'Responsável é obrigatório'),
  dataInicio: z.coerce.date(),
  dataFim: z.coerce.date(),
  prioridade: PrioridadeEnum.default('MEDIA'),
  tags: z.array(z.string()).default([]),
}).refine(
  (data) => data.dataFim > data.dataInicio,
  {
    message: 'Data fim deve ser posterior à data início',
    path: ['dataFim'],
  }
);

/**
 * Schema para atualização de Objective
 */
export const updateObjectiveSchema = z.object({
  nome: z.string().min(1).max(200).optional(),
  descricao: z.string().max(2000).optional(),
  responsavel: z.string().min(1).optional(),
  dataInicio: z.coerce.date().optional(),
  dataFim: z.coerce.date().optional(),
  status: StatusEnum.optional(),
  prioridade: PrioridadeEnum.optional(),
  tags: z.array(z.string()).optional(),
}).refine(
  (data) => {
    if (data.dataInicio && data.dataFim) {
      return data.dataFim > data.dataInicio;
    }
    return true;
  },
  {
    message: 'Data fim deve ser posterior à data início',
    path: ['dataFim'],
  }
);

/**
 * Schema para query de listagem
 */
export const objectiveQuerySchema = z.object({
  missionId: z.string().uuid().optional(),
  departamentoId: z.string().uuid().optional(),
  status: StatusEnum.optional(),
  prioridade: PrioridadeEnum.optional(),
  responsavel: z.string().optional(),
  search: z.string().optional(), // Busca por nome/descrição
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
});

// ==================== TYPES ====================

export type CreateObjectiveDTO = z.infer<typeof createObjectiveSchema>;
export type UpdateObjectiveDTO = z.infer<typeof updateObjectiveSchema>;
export type ObjectiveQueryDTO = z.infer<typeof objectiveQuerySchema>;
