export interface CreateGame {
  title: string;
  categoryId: number;
}

export interface UpdateGame extends Partial<CreateGame> {}
