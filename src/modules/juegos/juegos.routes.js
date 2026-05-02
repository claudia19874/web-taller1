import { Router } from 'express';
import * as juegosController from './juegos.controller.js';

const router = Router();

router.get('/', juegosController.listar);
router.get('/:id', juegosController.buscar);
router.post('/', juegosController.crear);
router.put('/:id', juegosController.editar);
router.delete('/:id', juegosController.borrar);

export default router;
