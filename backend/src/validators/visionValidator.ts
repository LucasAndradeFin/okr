/**
 * Vision Validators
 */

import { z } from 'zod';

export const createVisionSchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório').max(200),
  descricao: z.string().max(2000).default(''),
  dataInicio: z.coerce.date(),
  dataFim: z.coerce.date(),
}).refine(
  (data) => data.dataFim > data.dataInicio,
  {
    message: 'Data fim deve ser posterior à data início',
    path: ['dataFim'],
  }
);

export const updateVisionSchema = z.object({
  nome: z.string().min(1).max(200).optional(),
  descricao: z.string().max(2000).optional(),
  dataInicio: z.coerce.date().optional(),
  dataFim: z.coerce.date().optional(),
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

export type CreateVisionDTO = z.infer<typeof createVisionSchema>;
export type UpdateVisionDTO = z.infer<typeof updateVisionSchema>;
