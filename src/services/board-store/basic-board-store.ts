import { randomUUID } from 'node:crypto';
import type { Board } from '../../models/board.js';
import type { BoardStore } from './board-store.js';

export class BasicBoardStore implements BoardStore {
  private readonly map = new Map<Board['id'], Board>();

  public async create(board: Omit<Board, 'id'>): Promise<Board> {
    this.warn();
    const id = randomUUID();
    const createdBoard = { ...board, id };
    return this.map.set(id, createdBoard).get(id) ?? createdBoard;
  }

  public async readById(id: Board['id']): Promise<Board | undefined> {
    this.warn();
    return this.map.get(id);
  }

  public async update(board: Board): Promise<Board> {
    this.warn();
    return this.map.set(board.id, board).get(board.id) ?? board;
  }

  public async deleteById(id: Board['id']): Promise<void> {
    this.warn();
    this.map.delete(id);
  }

  public async existe(id: Board['id']): Promise<boolean> {
    this.warn();
    return this.map.has(id);
  }

  public isOperational(): Promise<boolean> {
    return Promise.resolve(true);
  }

  private warn(): void {
    console.warn('⚠️ You are using the basic board store please configure a redis server...')
  }
}
