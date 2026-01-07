# API Tournois E-sport

Backend Node.js/Express pour la gestion de tournois e-sport (tournois, equipes, inscriptions) avec Prisma et JWT.

## Prerequis
- Node.js 18+
- npm
- SQLite (via Prisma)

## Installation
```bash
npm install
```

## Configuration
Copiez `.env.example` vers `.env` puis adaptez les valeurs.

Variables utilisees:
- `PORT` (defaut 3000)
- `NODE_ENV`
- `DATABASE_URL` (ex: `file:./dev.db`)
- `JWT_SECRET` (min 32 caracteres)
- `JWT_EXPIRES_IN` (ex: `24h`)

## Base de donnees
Creation des migrations (dev) + seed:
```bash
npx prisma migrate dev --name init_tournaments
npx prisma db seed
```

Si besoin de repartir a zero:
```bash
npx prisma migrate reset
```

## Lancer le serveur
```bash
npm run dev
```

## Interface web
- Accueil (tournois ouverts): `http://localhost:3000/`
- Detail tournoi: `http://localhost:3000/tournaments/:id`
- Inscription: `http://localhost:3000/tournaments/:id/register`
- Creer une equipe: `http://localhost:3000/teams/new`
- Login/Register: `http://localhost:3000/login` et `http://localhost:3000/register`

## API
Auth:
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile`

Tournois:
- `GET /api/tournaments` (filtres + pagination)
- `GET /api/tournaments/:id`
- `POST /api/tournaments` (ORGANIZER/ADMIN)
- `PUT /api/tournaments/:id` (ORGANIZER/ADMIN)
- `DELETE /api/tournaments/:id` (ORGANIZER/ADMIN)
- `PATCH /api/tournaments/:id/status` (transitions)

Equipes:
- `GET /api/teams`
- `GET /api/teams/:id`
- `POST /api/teams` (auth)
- `PUT /api/teams/:id` (capitaine)
- `DELETE /api/teams/:id` (capitaine)

Inscriptions:
- `POST /api/tournaments/:tournamentId/register`
- `GET /api/tournaments/:tournamentId/registrations`
- `PATCH /api/tournaments/:tournamentId/registrations/:id`
- `DELETE /api/tournaments/:tournamentId/registrations/:id`

## Documentation API (Swagger)
Disponible sur: `http://localhost:3000/api-docs`

## Seed (comptes de test)
Mot de passe commun: `Password123`
- Admin: `admin@example.com`
- Organizer: `organizer@example.com`
- Player/capitaine: `player1@example.com` (equipe "Alpha Squad")

## Architecture
- `src/routes` : routes Express
- `src/controllers` : controleurs
- `src/services` : logique metier
- `src/schemas` : validation Zod
- `src/middlewares` : auth, erreurs, etc.
- `src/views` : interface web EJS
- `prisma/` : schema, migrations, seed
