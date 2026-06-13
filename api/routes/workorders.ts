import { Router } from 'express'
import {
  createWorkOrderHandler,
  getWorkOrdersHandler,
  getWorkOrderHandler,
  transitionHandler,
  submitQCHandler,
  submitFittingHandler,
  reportDefectHandler,
} from '../controllers/workOrderController.js'

const router = Router()

router.post('/', createWorkOrderHandler as any)
router.get('/', getWorkOrdersHandler as any)
router.get('/:id', getWorkOrderHandler as any)
router.post('/:id/transition', transitionHandler as any)
router.post('/:id/qc', submitQCHandler as any)
router.post('/:id/fitting', submitFittingHandler as any)
router.post('/:id/defect', reportDefectHandler as any)

export default router
