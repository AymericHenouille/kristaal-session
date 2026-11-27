import { Router } from 'express';

export default function healthRoute() {
  const route = Router();

  route.get('/', (_, response) => {
    response.sendStatus(200);
  });

  return route;
}
