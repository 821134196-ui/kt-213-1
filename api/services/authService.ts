import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { getDb, generateId } from '../repositories/db.js';
import type { User, UserRole } from '../../shared/types.js';

const JWT_SECRET = process.env.JWT_SECRET || 'tailor_pat_secret_key_2024';
const JWT_EXPIRES_IN = '7d';

interface LoginResult {
  token: string;
  user: User;
}

interface RegisterParams {
  phone: string;
  password: string;
  name: string;
  role: UserRole;
}

function rowToUser(row: any): User {
  return {
    id: row.id,
    phone: row.phone,
    name: row.name,
    role: row.role as UserRole,
    createdAt: row.created_at,
  };
}

export async function login(phone: string, password: string): Promise<LoginResult> {
  const db = getDb();

  const row = db.prepare('SELECT * FROM users WHERE phone = ?').get(phone) as any;

  if (!row) {
    throw new Error('用户不存在');
  }

  const isValid = await bcrypt.compare(password, row.password_hash);
  if (!isValid) {
    throw new Error('密码错误');
  }

  const user = rowToUser(row);

  const token = jwt.sign(
    {
      id: user.id,
      role: user.role,
      name: user.name,
    },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );

  return { token, user };
}

export async function register(params: RegisterParams): Promise<LoginResult> {
  const { phone, password, name, role } = params;
  const db = getDb();

  const existing = db.prepare('SELECT id FROM users WHERE phone = ?').get(phone);
  if (existing) {
    throw new Error('手机号已注册');
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const id = generateId('usr');

  db.prepare(
    `INSERT INTO users (id, phone, name, password_hash, role)
     VALUES (?, ?, ?, ?, ?)`
  ).run(id, phone, name, passwordHash, role);

  const row = db.prepare('SELECT * FROM users WHERE id = ?').get(id) as any;
  const user = rowToUser(row);

  const token = jwt.sign(
    {
      id: user.id,
      role: user.role,
      name: user.name,
    },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );

  return { token, user };
}
