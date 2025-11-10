/**
 * Key Result Validators
 *
 * @description
 * Validadores Zod para Key Results com suporte a tipos discriminados (METRICA vs PROJETO).
 * Utiliza schemas separados para cada tipo e validações refinadas.
 */

import { z } from 'zod';

// ==================== ENUMS ====================

export const TipoKREnum = z.enum(['METRICA', 'PROJETO']);
export const StatusEnum = z.enum(['NAO_INICIADO', 'EM_PROGRESSO', 'CONCLUIDO', 'ATRASADO', 'BLOQUEADO']);
export const UnidadeMedidaEnum = z.enum([
  'percentual',
  'monetario',
  'numerico',
  'tempo',
  'conversao',
  'personalizado',
]);

// ==================== SCHEMAS BASE ====================

/**
 * Schema base para campos comuns a todos os tipos de KR
 */
const keyResultBaseSchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório').max(200, 'Nome deve ter no máximo 200 caracteres'),
  descricao: z.string().max(1000, 'Descrição deve ter no máximo 1000 caracteres').default(''),
  objectiveId: z.string().uuid('Objective ID inválido'),
  responsavel: z.string().min(1, 'Responsável é obrigatório'),
  dataInicio: z.coerce.date(),
  dataFim: z.coerce.date(),
});

/**
 * Schema para Milestone individual
 */
export const milestoneSchema = z.object({
  nome: z.string().min(1, 'Nome do milestone é obrigatório'),
  ordem: z.number().int().positive('Ordem deve ser positiva'),
  concluido: z.boolean().optional().default(false),
});

// ==================== SCHEMAS POR TIPO ====================

/**
 * Schema para Key Result tipo MÉTRICA
 */
export const keyResultMetricaSchema = keyResultBaseSchema.extend({
  tipo: z.literal('METRICA'),
  unidadeMedida: UnidadeMedidaEnum,
  simboloMedida: z.string().optional(),
  valorInicial: z.number(),
  valorAlvo: z.number(),
  valorAtual: z.number().optional(),
}).refine(
  (data) => data.dataFim > data.dataInicio,
  {
    message: 'Data fim deve ser posterior à data início',
    path: ['dataFim'],
  }
).refine(
  (data) => data.valorAlvo !== data.valorInicial,
  {
    message: 'Valor alvo deve ser diferente do valor inicial',
    path: ['valorAlvo'],
  }
).refine(
  (data) => {
    // Se personalizado, deve ter símbolo
    if (data.unidadeMedida === 'personalizado') {
      return !!data.simboloMedida && data.simboloMedida.length > 0;
    }
    return true;
  },
  {
    message: 'Símbolo é obrigatório para unidade personalizada',
    path: ['simboloMedida'],
  }
);

/**
 * Schema para Key Result tipo PROJETO
 */
export const keyResultProjetoSchema = keyResultBaseSchema.extend({
  tipo: z.literal('PROJETO'),
  milestones: z.array(milestoneSchema).min(1, 'Projeto deve ter pelo menos 1 milestone'),
}).refine(
  (data) => data.dataFim > data.dataInicio,
  {
    message: 'Data fim deve ser posterior à data início',
    path: ['dataFim'],
  }
);

// ==================== SCHEMAS DISCRIMINADOS ====================

/**
 * Schema discriminado para criação de Key Result
 * Usa o campo 'tipo' para determinar qual schema aplicar
 */
export const createKeyResultSchema = z.discriminatedUnion('tipo', [
  keyResultMetricaSchema,
  keyResultProjetoSchema,
]);

/**
 * Schema para atualização de Key Result (campos opcionais)
 */
export const updateKeyResultSchema = z.object({
  nome: z.string().min(1).max(200).optional(),
  descricao: z.string().max(1000).optional(),
  responsavel: z.string().min(1).optional(),
  dataInicio: z.coerce.date().optional(),
  dataFim: z.coerce.date().optional(),
  status: StatusEnum.optional(),
  // Campos específicos de métrica
  valorAtual: z.number().optional(),
}).refine(
  (data) => {
    // Se ambas as datas existem, fim deve ser > início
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

// ==================== SCHEMAS AUXILIARES ====================

/**
 * Schema para atualização de registro de métrica
 */
export const updateRegistroMetricaSchema = z.object({
  valor: z.number(),
  observacao: z.string().max(500).optional(),
  data: z.coerce.date().optional().default(() => new Date()),
});

/**
 * Schema para atualização de milestone
 */
export const updateMilestoneSchema = z.object({
  concluido: z.boolean(),
  dataConclusao: z.coerce.date().optional(),
});

/**
 * Schema para query de listagem
 */
export const keyResultQuerySchema = z.object({
  objectiveId: z.string().uuid().optional(),
  tipo: TipoKREnum.optional(),
  status: StatusEnum.optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
});

// ==================== TYPES ====================

export type CreateKeyResultDTO = z.infer<typeof createKeyResultSchema>;
export type UpdateKeyResultDTO = z.infer<typeof updateKeyResultSchema>;
export type KeyResultMetricaDTO = z.infer<typeof keyResultMetricaSchema>;
export type KeyResultProjetoDTO = z.infer<typeof keyResultProjetoSchema>;
export type MilestoneDTO = z.infer<typeof milestoneSchema>;
export type UpdateRegistroMetricaDTO = z.infer<typeof updateRegistroMetricaSchema>;
export type UpdateMilestoneDTO = z.infer<typeof updateMilestoneSchema>;
export type KeyResultQueryDTO = z.infer<typeof keyResultQuerySchema>;
