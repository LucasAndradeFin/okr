/**
 * Departamento Controller
 */

import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const departamentoController = {
  async create(req: Request, res: Response) {
    const departamento = await prisma.departamento.create({
      data: req.body,
    });
    res.status(201).json({ data: departamento });
  },

  async list(req: Request, res: Response) {
    const departamentos = await prisma.departamento.findMany({
      include: {
        _count: {
          select: { objectives: true },
        },
      },
      orderBy: { nome: 'asc' },
    });
    res.json({ data: departamentos });
  },

  async findById(req: Request, res: Response) {
    const departamento = await prisma.departamento.findUnique({
      where: { id: req.params.id },
      include: {
        objectives: {
          where: { deletedAt: null },
          include: {
            _count: {
              select: { keyResults: true },
            },
          },
        },
      },
    });

    if (!departamento) {
      return res.status(404).json({ error: 'Departamento não encontrado' });
    }

    res.json({ data: departamento });
  },

  async update(req: Request, res: Response) {
    const departamento = await prisma.departamento.update({
      where: { id: req.params.id },
      data: req.body,
    });
    res.json({ data: departamento });
  },

  async delete(req: Request, res: Response) {
    await prisma.departamento.delete({
      where: { id: req.params.id },
    });
    res.status(204).send();
  },
};
