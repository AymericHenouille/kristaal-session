import type { Board, BoardData } from '../../models/board.js';
import type { BoardStore } from './board-store.js';

export class BoardStoreManager implements BoardStore {
  public constructor(
    private readonly boardStores: BoardStore[],
  ) { }

  public async create(board: BoardData): Promise<Board> {
    const boardStore = await this.getActiveBoardStore();
    return boardStore.create(board);
  }

  public async readById(id: Board['id']): Promise<Board | undefined> {
    const boardStore = await this.getActiveBoardStore();
    return boardStore.readById(id);
  }

  public async update(board: Board): Promise<Board> {
    const boardStore = await this.getActiveBoardStore();
    return boardStore.update(board);
  }

  public async deleteById(id: Board['id']): Promise<void> {
    const boardStore = await this.getActiveBoardStore();
    return boardStore.deleteById(id);
  }

  public async existe(id: Board['id']): Promise<boolean> {
    const boardStore = await this.getActiveBoardStore();
    return boardStore.existe(id);
  }

  public async isOperational(): Promise<boolean> {
    try {
      return await this.getActiveBoardStore() !== undefined;
    } catch {
      return false;
    }
  }

  private async getActiveBoardStore(): Promise<BoardStore> {
    for (const boardStore of this.boardStores) {
      if (await boardStore.isOperational()) {
        return boardStore;
      }
    }
    throw new Error('No operational board store found.');
  }
}
