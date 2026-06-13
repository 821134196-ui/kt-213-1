import type { Request, Response } from 'express';
import { login, register } from '../services/authService.js';
import type { ApiResponse, UserRole } from '../../shared/types.js';

export async function loginHandler(req: Request, res: Response): Promise<void> {
  try {
    const { phone, password } = req.body;

    if (!phone || !password) {
      const response: ApiResponse<null> = {
        code: 400,
        data: null,
        message: '手机号和密码不能为空',
      };
      res.status(400).json(response);
      return;
    }

    const result = await login(phone, password);

    const response: ApiResponse<typeof result> = {
      code: 200,
      data: result,
      message: 'success',
    };
    res.status(200).json(response);
  } catch (error) {
    const message = error instanceof Error ? error.message : '登录失败';
    const response: ApiResponse<null> = {
      code: 401,
      data: null,
      message,
    };
    res.status(401).json(response);
  }
}

export async function registerHandler(req: Request, res: Response): Promise<void> {
  try {
    const { phone, password, name, role } = req.body;

    if (!phone || !password || !name || !role) {
      const response: ApiResponse<null> = {
        code: 400,
        data: null,
        message: '参数不完整',
      };
      res.status(400).json(response);
      return;
    }

    const validRoles: UserRole[] = ['customer', 'tailor', 'factory', 'admin'];
    if (!validRoles.includes(role)) {
      const response: ApiResponse<null> = {
        code: 400,
        data: null,
        message: '无效的角色类型',
      };
      res.status(400).json(response);
      return;
    }

    const result = await register({ phone, password, name, role });

    const response: ApiResponse<typeof result> = {
      code: 200,
      data: result,
      message: 'success',
    };
    res.status(200).json(response);
  } catch (error) {
    const message = error instanceof Error ? error.message : '注册失败';
    const response: ApiResponse<null> = {
      code: 400,
      data: null,
      message,
    };
    res.status(400).json(response);
  }
}
