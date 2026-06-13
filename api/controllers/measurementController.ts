import type { Request, Response } from 'express';
import type { AuthRequest } from '../middleware/auth.js';
import {
  createMeasurement,
  getMeasurement,
  getMeasurementById,
  updateMeasurement,
  getCustomerHistory,
  calculateDiff,
} from '../services/measurementService.js';
import type { MeasurementData } from '../../shared/types.js';

export async function createMeasurementHandler(
  req: AuthRequest,
  res: Response,
): Promise<void> {
  try {
    const { orderId, customerId, data, specialNotes, photos } = req.body;

    if (!orderId || !customerId || !data) {
      res.status(400).json({
        code: 400,
        data: null,
        message: '缺少必要参数',
      });
      return;
    }

    const tailorId = req.user?.id;

    if (!tailorId) {
      res.status(401).json({
        code: 401,
        data: null,
        message: '未授权',
      });
      return;
    }

    const record = createMeasurement({
      orderId,
      customerId,
      tailorId,
      data: data as MeasurementData,
      specialNotes,
      photos,
    });

    res.status(201).json({
      code: 201,
      data: record,
      message: '量体记录创建成功',
    });
  } catch (error) {
    console.error('创建量体记录失败:', error);
    res.status(500).json({
      code: 500,
      data: null,
      message: '创建量体记录失败',
    });
  }
}

export async function getMeasurementHandler(
  req: Request,
  res: Response,
): Promise<void> {
  try {
    const { orderId } = req.params;

    if (!orderId) {
      res.status(400).json({
        code: 400,
        data: null,
        message: '缺少订单ID',
      });
      return;
    }

    const record = getMeasurement(orderId);

    if (!record) {
      res.status(404).json({
        code: 404,
        data: null,
        message: '量体记录不存在',
      });
      return;
    }

    res.status(200).json({
      code: 200,
      data: record,
      message: '获取量体记录成功',
    });
  } catch (error) {
    console.error('获取量体记录失败:', error);
    res.status(500).json({
      code: 500,
      data: null,
      message: '获取量体记录失败',
    });
  }
}

export async function getMeasurementByIdHandler(
  req: Request,
  res: Response,
): Promise<void> {
  try {
    const { id } = req.params;

    if (!id) {
      res.status(400).json({
        code: 400,
        data: null,
        message: '缺少量体记录ID',
      });
      return;
    }

    const record = getMeasurementById(id);

    if (!record) {
      res.status(404).json({
        code: 404,
        data: null,
        message: '量体记录不存在',
      });
      return;
    }

    res.status(200).json({
      code: 200,
      data: record,
      message: '获取量体记录成功',
    });
  } catch (error) {
    console.error('获取量体记录失败:', error);
    res.status(500).json({
      code: 500,
      data: null,
      message: '获取量体记录失败',
    });
  }
}

export async function updateMeasurementHandler(
  req: AuthRequest,
  res: Response,
): Promise<void> {
  try {
    const { id } = req.params;
    const { data, specialNotes, photos } = req.body;

    if (!id) {
      res.status(400).json({
        code: 400,
        data: null,
        message: '缺少量体记录ID',
      });
      return;
    }

    const record = updateMeasurement(id, {
      data: data as MeasurementData | undefined,
      specialNotes,
      photos,
    });

    if (!record) {
      res.status(404).json({
        code: 404,
        data: null,
        message: '量体记录不存在',
      });
      return;
    }

    res.status(200).json({
      code: 200,
      data: record,
      message: '量体记录更新成功',
    });
  } catch (error) {
    console.error('更新量体记录失败:', error);
    res.status(500).json({
      code: 500,
      data: null,
      message: '更新量体记录失败',
    });
  }
}

export async function getCustomerHistoryHandler(
  req: Request,
  res: Response,
): Promise<void> {
  try {
    const { customerId } = req.params;

    if (!customerId) {
      res.status(400).json({
        code: 400,
        data: null,
        message: '缺少客户ID',
      });
      return;
    }

    const records = getCustomerHistory(customerId);

    res.status(200).json({
      code: 200,
      data: records,
      message: '获取客户历史量体记录成功',
    });
  } catch (error) {
    console.error('获取客户历史量体记录失败:', error);
    res.status(500).json({
      code: 500,
      data: null,
      message: '获取客户历史量体记录失败',
    });
  }
}

export async function calculateDiffHandler(
  req: Request,
  res: Response,
): Promise<void> {
  try {
    const { customerId } = req.params;

    if (!customerId) {
      res.status(400).json({
        code: 400,
        data: null,
        message: '缺少客户ID',
      });
      return;
    }

    const records = getCustomerHistory(customerId);
    const diff = calculateDiff(records);

    res.status(200).json({
      code: 200,
      data: diff,
      message: '计算尺寸差异成功',
    });
  } catch (error) {
    console.error('计算尺寸差异失败:', error);
    res.status(500).json({
      code: 500,
      data: null,
      message: '计算尺寸差异失败',
    });
  }
}
