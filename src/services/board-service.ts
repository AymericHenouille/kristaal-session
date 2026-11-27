import type { Board, BoardData } from '../models/board.js';
import type { BoardStore } from './board-store/board-store.js';

export class BoardService {
  public constructor(
    private readonly boardStore: BoardStore,  
  ) { }
  
  public async register(board: BoardData): Promise<Board> {
    return this.boardStore.create(board);
  }
}
