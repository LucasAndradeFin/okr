/**
 * Objective Controller
 */

import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { ObjectiveService } from '../services/objectiveService';

const prisma = new PrismaClient();
const objectiveService = new ObjectiveService(prisma);

export const objectiveController = {
  async create(req: Request, res: Response) {
    const objective = await objectiveService.create(req.body);
    res.status(201).json({ data: objective });
  },

  async list(req: Request, res: Response) {
    const result = await objectiveService.list(req.query as any);
    res.json(result);
  },

  async findById(req: Request, res: Response) {
    const objective = await objectiveService.findById(req.params.id);

    if (!objective) {
      return res.status(404).json({ error: 'Objective não encontrado' });
    }

    res.json({ data: objective });
  },

  async update(req: Request, res: Response) {
    const objective = await objectiveService.update(req.params.id, req.body);
    res.json({ data: objective });
  },

  async delete(req: Request, res: Response) {
    await objectiveService.delete(req.params.id);
    res.status(204).send();
  },
};
