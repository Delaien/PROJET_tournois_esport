import express from 'express';
import * as tournamentService from '../services/tournamentService.js';
import * as registrationService from '../services/registrationService.js';
import * as teamService from '../services/teamService.js';
import { requireViewAuth } from '../middlewares/requireViewAuth.js';
import { createTeamSchema } from '../schemas/teamSchema.js';

const router = express.Router();

const parseId = (value) => {
  const parsed = parseInt(value, 10);
  return Number.isNaN(parsed) ? null : parsed;
};

router.get('/', async (req, res, next) => {
  try {
    const result = await tournamentService.listTournaments({
      status: 'OPEN',
      page: 1,
      limit: 50
    });

    res.render('pages/home', {
      title: 'Tournois ouverts',
      tournaments: result.tournaments
    });
  } catch (error) {
    next(error);
  }
});

router.get('/tournaments/:id', async (req, res, next) => {
  try {
    const id = parseId(req.params.id);

    if (!id) {
      return res.status(400).render('error', {
        title: 'ID invalide',
        message: 'Identifiant de tournoi invalide.'
      });
    }

    const tournament = await tournamentService.getTournamentWithRegistrations(id);

    if (!tournament) {
      return res.status(404).render('error', {
        title: 'Tournoi introuvable',
        message: 'Le tournoi demande est introuvable.'
      });
    }

    res.render('pages/tournaments/detail', {
      title: tournament.name,
      tournament
    });
  } catch (error) {
    next(error);
  }
});

router.get(
  '/tournaments/:id/register',
  requireViewAuth,
  async (req, res, next) => {
    try {
      const id = parseId(req.params.id);

      if (!id) {
        return res.status(400).render('error', {
          title: 'ID invalide',
          message: 'Identifiant de tournoi invalide.'
        });
      }

      const tournament = await tournamentService.getTournamentById(id);

      if (!tournament) {
        return res.status(404).render('error', {
          title: 'Tournoi introuvable',
          message: 'Le tournoi demande est introuvable.'
        });
      }

      const teams = await teamService.listTeamsByCaptain(req.user.id);

      res.render('pages/tournaments/register', {
        title: `Inscription - ${tournament.name}`,
        tournament,
        teams,
        errorMessage: null
      });
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  '/tournaments/:id/register',
  requireViewAuth,
  async (req, res, next) => {
    try {
      const id = parseId(req.params.id);

      if (!id) {
        return res.status(400).render('error', {
          title: 'ID invalide',
          message: 'Identifiant de tournoi invalide.'
        });
      }

      const tournament = await tournamentService.getTournamentById(id);

      if (!tournament) {
        return res.status(404).render('error', {
          title: 'Tournoi introuvable',
          message: 'Le tournoi demande est introuvable.'
        });
      }

      const payload = {};
      if (req.body.teamId) {
        payload.teamId = parseId(req.body.teamId);
      }

      await registrationService.createRegistration(id, payload, req.user);

      return res.redirect(`/tournaments/${id}`);
    } catch (error) {
      try {
        const id = parseId(req.params.id);
        const tournament = await tournamentService.getTournamentById(id);
        const teams = await teamService.listTeamsByCaptain(req.user.id);

        return res.status(error.statusCode || 400).render('pages/tournaments/register', {
          title: tournament ? `Inscription - ${tournament.name}` : 'Inscription',
          tournament,
          teams,
          errorMessage: error.message || 'Erreur lors de l inscription.'
        });
      } catch (innerError) {
        return next(innerError);
      }
    }
  }
);

router.get('/teams/new', requireViewAuth, (req, res) => {
  res.render('pages/teams/form', {
    title: 'Creer une equipe',
    data: {},
    errors: [],
    globalError: null
  });
});

router.post('/teams', requireViewAuth, async (req, res, next) => {
  try {
    const result = createTeamSchema.safeParse(req.body);

    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        field: issue.path[0],
        message: issue.message
      }));

      return res.status(400).render('pages/teams/form', {
        title: 'Creer une equipe',
        data: req.body,
        errors,
        globalError: null
      });
    }

    await teamService.createTeam(result.data, req.user.id);

    return res.redirect('/');
  } catch (error) {
    const message = error.message || 'Erreur lors de la creation de l equipe.';

    return res.status(error.statusCode || 400).render('pages/teams/form', {
      title: 'Creer une equipe',
      data: req.body,
      errors: [],
      globalError: message
    });
  }
});

export default router;
