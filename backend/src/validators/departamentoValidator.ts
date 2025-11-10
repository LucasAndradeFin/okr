/**
 * Departamento Validators
 */

import { z } from 'zod';

export const createDepartamentoSchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório').max(100),
  cor: z.string().regex(/^#[0-9A-F]{6}$/i, 'Cor deve ser um código hexadecimal válido'),
  icone: z.string().min(1, 'Ícone é obrigatório'),
  diretorId: z.string().optional(),
});

export const updateDepartamentoSchema = z.object({
  nome: z.string().min(1).max(100).optional(),
  cor: z.string().regex(/^#[0-9A-F]{6}$/i).optional(),
  icone: z.string().optional(),
  diretorId: z.string().optional(),
});

export type CreateDepartamentoDTO = z.infer<typeof createDepartamentoSchema>;
export type UpdateDepartamentoDTO = z.infer<typeof updateDepartamentoSchema>;
