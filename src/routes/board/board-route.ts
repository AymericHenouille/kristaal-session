import { Router } from 'express';
import type { BoardService } from '../../services/board-service.js';
import { BoardData } from '../../models/board.js';

export default function boardRoute(boardService: BoardService) {
  const route = Router();

  route.post('/register', async (request, response) => {
    const { success, error, data } = BoardData.safeParse(request.body); 
    if (!success) return response.status(400).send(error.message);
    const board = await boardService.register(data);
    return response.status(200).send(board);
  });

  return route;
}
