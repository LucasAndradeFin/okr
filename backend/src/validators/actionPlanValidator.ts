/**
 * Action Plan Validators
 */

import { z } from 'zod';

const PrioridadeEnum = z.enum(['BAIXA', 'MEDIA', 'ALTA', 'CRITICA']);

export const createActionPlanSchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório').max(200),
  descricao: z.string().max(1000).optional(),
  keyResultId: z.string().uuid('Key Result ID inválido'),
  responsavel: z.string().min(1, 'Responsável é obrigatório'),
  dataInicio: z.coerce.date(),
  dataFim: z.coerce.date(),
  prioridade: PrioridadeEnum.default('MEDIA'),
}).refine(
  (data) => data.dataFim > data.dataInicio,
  {
    message: 'Data fim deve ser posterior à data início',
    path: ['dataFim'],
  }
);

export const updateActionPlanSchema = z.object({
  nome: z.string().min(1).max(200).optional(),
  descricao: z.string().max(1000).optional(),
  responsavel: z.string().optional(),
  dataInicio: z.coerce.date().optional(),
  dataFim: z.coerce.date().optional(),
  concluido: z.boolean().optional(),
  prioridade: PrioridadeEnum.optional(),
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

export type CreateActionPlanDTO = z.infer<typeof createActionPlanSchema>;
export type UpdateActionPlanDTO = z.infer<typeof updateActionPlanSchema>;
