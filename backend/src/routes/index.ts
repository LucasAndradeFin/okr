/**
 * API Routes
 */

import { Router } from 'express';
import { objectiveController } from '../controllers/objectiveController';
import { keyResultController } from '../controllers/keyResultController';
import { departamentoController } from '../controllers/departamentoController';
import { validateBody, validateQuery } from '../middlewares/validation';
import {
  createObjectiveSchema,
  updateObjectiveSchema,
  objectiveQuerySchema,
} from '../validators/objectiveValidator';
import {
  createKeyResultSchema,
  updateKeyResultSchema,
  keyResultQuerySchema,
  updateRegistroMetricaSchema,
  updateMilestoneSchema,
} from '../validators/keyResultValidator';
import {
  createDepartamentoSchema,
  updateDepartamentoSchema,
} from '../validators/departamentoValidator';

const router = Router();

// ==================== HEALTH CHECK ====================

router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

// ==================== DEPARTAMENTOS ====================

router.post(
  '/departamentos',
  validateBody(createDepartamentoSchema),
  departamentoController.create
);

router.get('/departamentos', departamentoController.list);

router.get('/departamentos/:id', departamentoController.findById);

router.patch(
  '/departamentos/:id',
  validateBody(updateDepartamentoSchema),
  departamentoController.update
);

router.delete('/departamentos/:id', departamentoController.delete);

// ==================== OBJECTIVES ====================

router.post(
  '/objectives',
  validateBody(createObjectiveSchema),
  objectiveController.create
);

router.get(
  '/objectives',
  validateQuery(objectiveQuerySchema),
  objectiveController.list
);

router.get('/objectives/:id', objectiveController.findById);

router.patch(
  '/objectives/:id',
  validateBody(updateObjectiveSchema),
  objectiveController.update
);

router.delete('/objectives/:id', objectiveController.delete);

// ==================== KEY RESULTS ====================

router.post(
  '/key-results',
  validateBody(createKeyResultSchema),
  keyResultController.create
);

router.get(
  '/key-results',
  validateQuery(keyResultQuerySchema),
  keyResultController.list
);

router.get('/key-results/:id', keyResultController.findById);

router.patch(
  '/key-results/:id',
  validateBody(updateKeyResultSchema),
  keyResultController.update
);

router.delete('/key-results/:id', keyResultController.delete);

// Registros de métrica
router.post(
  '/key-results/:id/registros',
  validateBody(updateRegistroMetricaSchema),
  keyResultController.addRegistro
);

// Milestones
router.patch(
  '/milestones/:id',
  validateBody(updateMilestoneSchema),
  keyResultController.updateMilestone
);

export default router;
