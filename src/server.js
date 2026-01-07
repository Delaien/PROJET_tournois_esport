/**
 * @swagger
 * x-internal: true
 * description: Point d'entrée principal de l'application LAN Party Manager.
 */

import express from 'express';
import cookieParser from 'cookie-parser';
import path from 'path';
import { fileURLToPath } from 'url';

import { env } from './config/env.js';
import apiRoutes from './routes/index.js';
import viewRoutes from './routes/viewRoutes.js';
import viewAuthRoutes from './routes/viewAuthRoutes.js';
import { logger } from './middlewares/logger.js';
import notFound from './middlewares/notFound.js';
import errorHandler from './middlewares/errorHandler.js';
import { getFieldError } from './utils/viewHelpers.js';
import { attachUser } from './middlewares/attachUser.js';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger.js';



const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

app.use(logger);

app.use(express.static(path.join(__dirname, '../public')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use('/css', express.static(path.join(__dirname, 'css')));

app.use(attachUser);

app.use((req, res, next) => {
  res.locals.getFieldError = getFieldError;
  next();
});

app.use('/', viewAuthRoutes);
app.use('/', viewRoutes);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));


app.use('/api', apiRoutes);

app.use(notFound);
app.use(errorHandler);

app.listen(env.PORT, () => {
  console.log(`Serveur démarré en mode ${env.NODE_ENV}`);
  console.log(`http://localhost:${env.PORT}`);
});

export default app;
