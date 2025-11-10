/**
 * Mission Validators
 */

import { z } from 'zod';

export const createMissionSchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório').max(200),
  descricao: z.string().max(2000).default(''),
  visionId: z.string().uuid('Vision ID inválido'),
  dataInicio: z.coerce.date(),
  dataFim: z.coerce.date(),
}).refine(
  (data) => data.dataFim > data.dataInicio,
  {
    message: 'Data fim deve ser posterior à data início',
    path: ['dataFim'],
  }
);

export const updateMissionSchema = z.object({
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

export type CreateMissionDTO = z.infer<typeof createMissionSchema>;
export type UpdateMissionDTO = z.infer<typeof updateMissionSchema>;
