import express, { type Express } from 'express';

import { BoardService } from '../services/board-service.js';

import healthRoute from './health/health-route.js';
import boardRoute from './board/board-route.js';
import { BoardStoreManager } from '../services/board-store/board-store-manager.js';
import { BasicBoardStore } from '../services/board-store/basic-board-store.js';

export function provideRoutes(app: Express): Express {
  const basicBoardStore = new BasicBoardStore();
  const boardStoreManager = new BoardStoreManager([ basicBoardStore ]);
  const boardService = new BoardService(boardStoreManager);

  return app
    .use(express.json())
    .use('/health', healthRoute())
    .use('/board', boardRoute(boardService));
}
