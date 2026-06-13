import type { Request, Response } from 'express'
import {
  createFabric,
  getFabrics,
  getFabric,
  updateStock,
  getStockLogs,
} from '../services/fabricService.js'
import type { ApiResponse } from '../../shared/types.js'

export async function createFabricHandler(
  req: Request,
  res: Response<ApiResponse>,
): Promise<void> {
  try {
    const fabric = createFabric(req.body)
    res.status(201).json({
      code: 0,
      data: fabric,
      message: 'Fabric created successfully',
    })
  } catch (error: any) {
    res.status(400).json({
      code: 1,
      data: null,
      message: error.message || 'Failed to create fabric',
    })
  }
}

export async function getFabricsHandler(
  req: Request,
  res: Response<ApiResponse>,
): Promise<void> {
  try {
    const { season, composition, inStock, page, pageSize } = req.query

    const result = getFabrics(
      season as string | undefined,
      composition as string | undefined,
      inStock !== undefined ? inStock === 'true' : undefined,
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
      message: error.message || 'Failed to get fabrics',
    })
  }
}

export async function getFabricHandler(
  req: Request,
  res: Response<ApiResponse>,
): Promise<void> {
  try {
    const { id } = req.params
    const fabric = getFabric(id)

    if (!fabric) {
      res.status(404).json({
        code: 1,
        data: null,
        message: 'Fabric not found',
      })
      return
    }

    res.status(200).json({
      code: 0,
      data: fabric,
      message: 'Success',
    })
  } catch (error: any) {
    res.status(500).json({
      code: 1,
      data: null,
      message: error.message || 'Failed to get fabric',
    })
  }
}

export async function updateStockHandler(
  req: Request,
  res: Response<ApiResponse>,
): Promise<void> {
  try {
    const { id } = req.params
    const { changeMeter, reason, note } = req.body

    const fabric = updateStock(id, changeMeter, reason, note)

    res.status(200).json({
      code: 0,
      data: fabric,
      message: 'Stock updated successfully',
    })
  } catch (error: any) {
    res.status(400).json({
      code: 1,
      data: null,
      message: error.message || 'Failed to update stock',
    })
  }
}

export async function getStockLogsHandler(
  req: Request,
  res: Response<ApiResponse>,
): Promise<void> {
  try {
    const { id } = req.params
    const logs = getStockLogs(id)

    res.status(200).json({
      code: 0,
      data: logs,
      message: 'Success',
    })
  } catch (error: any) {
    res.status(500).json({
      code: 1,
      data: null,
      message: error.message || 'Failed to get stock logs',
    })
  }
}
