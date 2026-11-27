import type { Board, BoardData } from '../../models/board.js';

export interface BoardStore {
  create(board: BoardData): Promise<Board>;
  readById(id: Board['id']): Promise<Board | undefined>;
  update(board: Board): Promise<Board>;
  deleteById(id: Board['id']): Promise<void>;
  existe(id: Board['id']): Promise<boolean>;
  isOperational(): Promise<boolean>;
}
