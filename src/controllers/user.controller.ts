import bcrypt from "bcryptjs";
import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import prisma from "../lib/prisma.js";
import { AuthRequest } from "../middlewares/auth.middleware.js";
import { CreateUser, LoginUser } from "../types/user.types.js";

export async function register(req: Request, res: Response): Promise<void> {
  const { username, email, password }: CreateUser = req.body;

  if (!username || !email || !password) {
    res.status(400).json({ error: "username, email e password são obrigatórios" });
    return;
  }

  const hash = await bcrypt.hash(password, 10);

  try {
    const user = await prisma.user.create({
      data: { username, email, password: hash },
      select: { id: true, username: true, email: true, createdAt: true },
    });
    res.status(201).json(user);
  } catch {
    res.status(409).json({ error: "Username ou email já cadastrado" });
  }
}

export async function login(req: Request, res: Response): Promise<void> {
  const { email, password }: LoginUser = req.body;

  if (!email || !password) {
    res.status(400).json({ error: "email e password são obrigatórios" });
    return;
  }

  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || !(await bcrypt.compare(password, user.password))) {
    res.status(401).json({ error: "Credenciais inválidas" });
    return;
  }

  const token = jwt.sign(
    { userId: user.id },
    process.env.JWT_SECRET as string,
    { expiresIn: "7d" }
  );

  res.json({ token });
}

export async function me(req: AuthRequest, res: Response): Promise<void> {
  const user = await prisma.user.findUnique({
    where: { id: req.userId },
    select: { id: true, username: true, email: true, createdAt: true },
  });

  if (!user) {
    res.status(404).json({ error: "Usuário não encontrado" });
    return;
  }

  res.json(user);
}
