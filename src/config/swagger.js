import swaggerJsdoc from 'swagger-jsdoc';
import { env } from './env.js';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Tournois E-sport',
      version: '1.0.0',
      description:
        'API de gestion des tournois, equipes et inscriptions pour le projet Tournois E-sport.'
    },
    servers: [
      {
        url: `http://localhost:${env.PORT}`,
        description: 'Serveur local'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            email: { type: 'string', format: 'email' },
            username: { type: 'string' },
            role: { type: 'string', example: 'PLAYER' },
            teamId: { type: 'integer', nullable: true },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        Tournament: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            name: { type: 'string' },
            game: { type: 'string' },
            format: { type: 'string', example: 'SOLO' },
            maxParticipants: { type: 'integer' },
            prizePool: { type: 'number' },
            startDate: { type: 'string', format: 'date-time' },
            endDate: { type: 'string', format: 'date-time', nullable: true },
            status: { type: 'string', example: 'DRAFT' },
            organizerId: { type: 'integer' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        Team: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            name: { type: 'string' },
            tag: { type: 'string' },
            captainId: { type: 'integer' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        Registration: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            tournamentId: { type: 'integer' },
            playerId: { type: 'integer', nullable: true },
            teamId: { type: 'integer', nullable: true },
            status: { type: 'string', example: 'PENDING' },
            registeredAt: { type: 'string', format: 'date-time' },
            confirmedAt: { type: 'string', format: 'date-time', nullable: true }
          }
        },
        Error: {
          type: 'object',
          properties: {
            success: { type: 'boolean' },
            error: { type: 'string' }
          }
        }
      }
    }
  },
  apis: [
    './src/routes/authRoutes.js',
    './src/routes/tournamentRoutes.js',
    './src/routes/teamRoutes.js',
    './src/controllers/authController.js',
    './src/controllers/tournamentController.js',
    './src/controllers/teamController.js',
    './src/controllers/registrationController.js',
    './src/schemas/authSchema.js',
    './src/schemas/tournamentSchema.js',
    './src/schemas/teamSchema.js',
    './src/schemas/registrationSchema.js'
  ]
};

export const swaggerSpec = swaggerJsdoc(options);
