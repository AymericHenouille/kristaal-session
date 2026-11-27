import zod from 'zod';

export const BoardStatus = zod.enum([
  'idle',
  'running',
]);

export const BoardData = zod.object({
  name: zod.string(),
  status: BoardStatus,
});

export const Board = BoardData.extend({
  id: zod.uuid(),
});

export type BoardStatus = zod.infer<typeof BoardStatus>;
export type BoardData = zod.infer<typeof BoardData>;
export type Board = zod.infer<typeof Board>;
