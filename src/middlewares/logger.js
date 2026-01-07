/**
 * @swagger
 * x-internal: true
 * description: Logger conditionnel selon le mode (development / production).
 */

import { env } from '../config/env.js';

export const logger = (req, res, next) => {
  if (env.NODE_ENV === 'development') {
    console.log('----------------------------------------');
    console.log(`[${new Date().toISOString()}]`);
    console.log(`METHOD : ${req.method}`);
    console.log(`URL    : ${req.url}`);
    console.log(`QUERY  :`, req.query);
    console.log(`BODY   :`, req.body);
    console.log('----------------------------------------');
  } else {
    console.log(`${req.method} ${req.url}`);
  }

  next();
};
