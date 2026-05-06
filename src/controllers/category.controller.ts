import { Request, Response } from "express";
import prisma from "../lib/prisma.js";

export async function getAll(req: Request, res: Response): Promise<void> {
  const categories = await prisma.category.findMany();
  res.json(categories);
}

export async function getById(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);

  const category = await prisma.category.findUnique({
    where: { id },
    include: { games: true },
  });

  if (!category) {
    res.status(404).json({ error: "Categoria não encontrada" });
    return;
  }

  res.json(category);
}

export async function create(req: Request, res: Response): Promise<void> {
  const { name } = req.body as { name: string };

  if (!name) {
    res.status(400).json({ error: "name é obrigatório" });
    return;
  }

  try {
    const category = await prisma.category.create({ data: { name } });
    res.status(201).json(category);
  } catch {
    res.status(409).json({ error: "Categoria já existe" });
  }
}

export async function remove(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);

  try {
    await prisma.category.delete({ where: { id } });
    res.status(204).send();
  } catch {
    res.status(404).json({ error: "Categoria não encontrada" });
  }
}
