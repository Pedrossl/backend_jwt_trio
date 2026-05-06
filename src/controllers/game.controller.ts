import { Request, Response } from "express";
import prisma from "../lib/prisma.js";
import { AuthRequest } from "../middlewares/auth.middleware.js";
import { CreateGame, UpdateGame } from "../types/game.types.js";

const gameInclude = {
  category: true,
  user: { select: { id: true, username: true, email: true } },
};

export async function getAll(req: Request, res: Response): Promise<void> {
  const games = await prisma.game.findMany({ include: gameInclude });
  res.json(games);
}

export async function getById(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  const game = await prisma.game.findUnique({
    where: { id },
    include: gameInclude,
  });

  if (!game) {
    res.status(404).json({ error: "Jogo não encontrado" });
    return;
  }

  res.json(game);
}

export async function create(req: AuthRequest, res: Response): Promise<void> {
  const { title, categoryId }: CreateGame = req.body;

  if (!title || !categoryId) {
    res.status(400).json({ error: "title e categoryId são obrigatórios" });
    return;
  }

  try {
    const game = await prisma.game.create({
      data: {
        title,
        categoryId,
        userId: req.userId!,
      },
      include: gameInclude,
    });
    res.status(201).json(game);
  } catch {
    res.status(400).json({ error: "Categoria não encontrada" });
  }
}

export async function update(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  const { title, categoryId }: UpdateGame = req.body;

  try {
    const game = await prisma.game.update({
      where: { id },
      data: { title, categoryId },
      include: gameInclude,
    });
    res.json(game);
  } catch {
    res.status(404).json({ error: "Jogo não encontrado" });
  }
}

export async function remove(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);

  try {
    await prisma.game.delete({ where: { id } });
    res.status(204).send();
  } catch {
    res.status(404).json({ error: "Jogo não encontrado" });
  }
}
