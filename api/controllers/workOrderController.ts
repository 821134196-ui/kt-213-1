import type { Request, Response } from 'express'
import {
  createWorkOrder,
  getWorkOrders,
  getWorkOrder,
  transition,
  submitQC,
  submitFitting,
  reportDefect,
} from '../services/workOrderService.js'
import type { ApiResponse, WorkOrderStatus } from '../../shared/types.js'

export async function createWorkOrderHandler(
  req: Request,
  res: Response<ApiResponse>,
): Promise<void> {
  try {
    const { orderId } = req.body
    const workOrder = createWorkOrder(orderId)

    res.status(201).json({
      code: 0,
      data: workOrder,
      message: 'Work order created successfully',
    })
  } catch (error: any) {
    res.status(400).json({
      code: 1,
      data: null,
      message: error.message || 'Failed to create work order',
    })
  }
}

export async function getWorkOrdersHandler(
  req: Request,
  res: Response<ApiResponse>,
): Promise<void> {
  try {
    const { status, station, page, pageSize } = req.query

    const result = getWorkOrders(
      status as WorkOrderStatus | undefined,
      station as string | undefined,
      page ? parseInt(page as string, 10) : undefined,
      pageSize ? parseInt(pageSize as string, 10) : undefined,
    )

    res.status(200).json({
      code: 0,
      data: result,
      message: 'Success',
    })
  } catch (error: any) {
    res.status(500).json({
      code: 1,
      data: null,
      message: error.message || 'Failed to get work orders',
    })
  }
}

export async function getWorkOrderHandler(
  req: Request,
  res: Response<ApiResponse>,
): Promise<void> {
  try {
    const { id } = req.params
    const workOrder = getWorkOrder(id)

    if (!workOrder) {
      res.status(404).json({
        code: 1,
        data: null,
        message: 'Work order not found',
      })
      return
    }

    res.status(200).json({
      code: 0,
      data: workOrder,
      message: 'Success',
    })
  } catch (error: any) {
    res.status(500).json({
      code: 1,
      data: null,
      message: error.message || 'Failed to get work order',
    })
  }
}

export async function transitionHandler(
  req: Request,
  res: Response<ApiResponse>,
): Promise<void> {
  try {
    const { id } = req.params
    const { targetStatus, operator, notes } = req.body

    const workOrder = transition(id, targetStatus, operator, notes)

    res.status(200).json({
      code: 0,
      data: workOrder,
      message: 'Status transition successful',
    })
  } catch (error: any) {
    res.status(400).json({
      code: 1,
      data: null,
      message: error.message || 'Failed to transition status',
    })
  }
}

export async function submitQCHandler(
  req: Request,
  res: Response<ApiResponse>,
): Promise<void> {
  try {
    const { id } = req.params
    const workOrder = submitQC(id, req.body)

    res.status(200).json({
      code: 0,
      data: workOrder,
      message: 'QC result submitted successfully',
    })
  } catch (error: any) {
    res.status(400).json({
      code: 1,
      data: null,
      message: error.message || 'Failed to submit QC result',
    })
  }
}

export async function submitFittingHandler(
  req: Request,
  res: Response<ApiResponse>,
): Promise<void> {
  try {
    const { id } = req.params
    const workOrder = submitFitting(id, req.body)

    res.status(200).json({
      code: 0,
      data: workOrder,
      message: 'Fitting result submitted successfully',
    })
  } catch (error: any) {
    res.status(400).json({
      code: 1,
      data: null,
      message: error.message || 'Failed to submit fitting result',
    })
  }
}

export async function reportDefectHandler(
  req: Request,
  res: Response<ApiResponse>,
): Promise<void> {
  try {
    const { id } = req.params
    const workOrder = reportDefect(id, req.body)

    res.status(200).json({
      code: 0,
      data: workOrder,
      message: 'Defect reported successfully',
    })
  } catch (error: any) {
    res.status(400).json({
      code: 1,
      data: null,
      message: error.message || 'Failed to report defect',
    })
  }
}
