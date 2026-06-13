import type { Request, Response } from 'express';
import type { AuthRequest } from '../middleware/auth.js';
import {
  generatePattern,
  getPattern,
  approvePattern,
  rejectPattern,
  getPatternVersions,
  getLatestPattern,
} from '../services/patternService.js';
import type { StyleType } from '../../shared/types.js';

export async function generatePatternHandler(
  req: AuthRequest,
  res: Response,
): Promise<void> {
  try {
    const { measurementId, orderId, styleType } = req.body;

    if (!measurementId || !orderId || !styleType) {
      res.status(400).json({
        code: 400,
        data: null,
        message: '缺少必要参数',
      });
      return;
    }

    const pattern = generatePattern(
      measurementId,
      orderId,
      styleType as StyleType,
    );

    res.status(201).json({
      code: 201,
      data: pattern,
      message: '版型生成成功',
    });
  } catch (error) {
    console.error('生成版型失败:', error);
    res.status(500).json({
      code: 500,
      data: null,
      message: error instanceof Error ? error.message : '生成版型失败',
    });
  }
}

export async function getPatternHandler(
  req: Request,
  res: Response,
): Promise<void> {
  try {
    const { id } = req.params;

    if (!id) {
      res.status(400).json({
        code: 400,
        data: null,
        message: '缺少版型ID',
      });
      return;
    }

    const pattern = getPattern(id);

    if (!pattern) {
      res.status(404).json({
        code: 404,
        data: null,
        message: '版型不存在',
      });
      return;
    }

    res.status(200).json({
      code: 200,
      data: pattern,
      message: '获取版型成功',
    });
  } catch (error) {
    console.error('获取版型失败:', error);
    res.status(500).json({
      code: 500,
      data: null,
      message: '获取版型失败',
    });
  }
}

export async function approvePatternHandler(
  req: AuthRequest,
  res: Response,
): Promise<void> {
  try {
    const { id } = req.params;
    const approvedBy = req.user?.id;

    if (!id) {
      res.status(400).json({
        code: 400,
        data: null,
        message: '缺少版型ID',
      });
      return;
    }

    if (!approvedBy) {
      res.status(401).json({
        code: 401,
        data: null,
        message: '未授权',
      });
      return;
    }

    const pattern = approvePattern(id, approvedBy);

    if (!pattern) {
      res.status(404).json({
        code: 404,
        data: null,
        message: '版型不存在',
      });
      return;
    }

    res.status(200).json({
      code: 200,
      data: pattern,
      message: '版型审核通过',
    });
  } catch (error) {
    console.error('审核版型失败:', error);
    res.status(500).json({
      code: 500,
      data: null,
      message: '审核版型失败',
    });
  }
}

export async function rejectPatternHandler(
  req: AuthRequest,
  res: Response,
): Promise<void> {
  try {
    const { id } = req.params;
    const { reason } = req.body;
    const rejectedBy = req.user?.id;

    if (!id) {
      res.status(400).json({
        code: 400,
        data: null,
        message: '缺少版型ID',
      });
      return;
    }

    if (!reason) {
      res.status(400).json({
        code: 400,
        data: null,
        message: '缺少拒绝原因',
      });
      return;
    }

    if (!rejectedBy) {
      res.status(401).json({
        code: 401,
        data: null,
        message: '未授权',
      });
      return;
    }

    const pattern = rejectPattern(id, reason, rejectedBy);

    if (!pattern) {
      res.status(404).json({
        code: 404,
        data: null,
        message: '版型不存在',
      });
      return;
    }

    res.status(200).json({
      code: 200,
      data: pattern,
      message: '版型已拒绝',
    });
  } catch (error) {
    console.error('拒绝版型失败:', error);
    res.status(500).json({
      code: 500,
      data: null,
      message: '拒绝版型失败',
    });
  }
}

export async function getPatternVersionsHandler(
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

    const versions = getPatternVersions(orderId);

    res.status(200).json({
      code: 200,
      data: versions,
      message: '获取版本列表成功',
    });
  } catch (error) {
    console.error('获取版本列表失败:', error);
    res.status(500).json({
      code: 500,
      data: null,
      message: '获取版本列表失败',
    });
  }
}

export async function getLatestPatternHandler(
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

    const pattern = getLatestPattern(orderId);

    if (!pattern) {
      res.status(404).json({
        code: 404,
        data: null,
        message: '未找到版型记录',
      });
      return;
    }

    res.status(200).json({
      code: 200,
      data: pattern,
      message: '获取最新版型成功',
    });
  } catch (error) {
    console.error('获取最新版型失败:', error);
    res.status(500).json({
      code: 500,
      data: null,
      message: '获取最新版型失败',
    });
  }
}
