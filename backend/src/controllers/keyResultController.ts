/**
 * KeyResult Controller
 */

import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { KeyResultService } from '../services/keyResultService';

const prisma = new PrismaClient();
const keyResultService = new KeyResultService(prisma);

export const keyResultController = {
  /**
   * POST /api/key-results
   */
  async create(req: Request, res: Response) {
    const kr = await keyResultService.create(req.body);
    res.status(201).json({ data: kr });
  },

  /**
   * GET /api/key-results
   */
  async list(req: Request, res: Response) {
    const result = await keyResultService.list(req.query as any);
    res.json(result);
  },

  /**
   * GET /api/key-results/:id
   */
  async findById(req: Request, res: Response) {
    const kr = await keyResultService.findById(req.params.id);

    if (!kr) {
      return res.status(404).json({ error: 'Key Result não encontrado' });
    }

    res.json({ data: kr });
  },

  /**
   * PATCH /api/key-results/:id
   */
  async update(req: Request, res: Response) {
    const kr = await keyResultService.update(req.params.id, req.body);
    res.json({ data: kr });
  },

  /**
   * DELETE /api/key-results/:id
   */
  async delete(req: Request, res: Response) {
    await keyResultService.delete(req.params.id);
    res.status(204).send();
  },

  /**
   * POST /api/key-results/:id/registros
   * Adiciona registro de métrica
   */
  async addRegistro(req: Request, res: Response) {
    const registro = await keyResultService.addRegistroMetrica(
      req.params.id,
      req.body
    );
    res.status(201).json({ data: registro });
  },

  /**
   * PATCH /api/milestones/:id
   * Atualiza milestone
   */
  async updateMilestone(req: Request, res: Response) {
    const milestone = await keyResultService.updateMilestone(
      req.params.id,
      req.body
    );
    res.json({ data: milestone });
  },
};
