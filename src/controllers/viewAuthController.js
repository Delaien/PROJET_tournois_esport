/**
 * @swagger
 * x-internal: true
 * description: Contrôleur des vues d'authentification (register/login/logout).
 */

import * as authService from '../services/authService.js';
import { env } from '../config/env.js';

export const showRegisterPage = (req, res) => {
  res.render('auth/register', {
    title: 'Inscription',
    data: {},
    errors: []
  });
};

export const handleRegister = async (req, res, next) => {
  try {
    const { email, username, password, confirmPassword } = req.body;

    const errors = [];

    if (!email) {
      errors.push({ field: 'email', message: 'Email requis.' });
    }
    if (!username) {
      errors.push({ field: 'username', message: "Nom d'utilisateur requis." });
    }
    if (!password) {
      errors.push({ field: 'password', message: 'Mot de passe requis.' });
    }
    if (!confirmPassword) {
      errors.push({
        field: 'confirmPassword',
        message: 'Merci de confirmer votre mot de passe.'
      });
    }
    if (password && confirmPassword && password !== confirmPassword) {
      errors.push({
        field: 'confirmPassword',
        message: 'Les mots de passe ne correspondent pas.'
      });
    }

    if (errors.length > 0) {
      return res.status(400).render('auth/register', {
        title: 'Inscription',
        data: { email, username },
        errors
      });
    }

    await authService.register({ email, username, password });

    return res.redirect('/login?registered=1');
  } catch (error) {
    if (error.code === 'P2002') {
      const errors = [
        {
          field: 'email',
          message: 'Cet email est déjà utilisé.'
        }
      ];
      return res.status(400).render('auth/register', {
        title: 'Inscription',
        data: {
          email: req.body.email,
          username: req.body.username
        },
        errors
      });
    }

    return next(error);
  }
};

export const showLoginPage = (req, res) => {
  const registered = req.query.registered === '1';

  res.render('auth/login', {
    title: 'Connexion',
    data: { email: '' },
    authError: null,
    registered
  });
};

export const handleLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).render('auth/login', {
        title: 'Connexion',
        data: { email },
        authError: 'Email et mot de passe sont requis.',
        registered: false
      });
    }

    const { user, token } = await authService.login({ email, password });

    const isProd = env.NODE_ENV === 'production';

    res.cookie('auth_token', token, {
      httpOnly: true,
      secure: isProd,
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000
    });

    return res.redirect('/');
  } catch (error) {
    if (error.statusCode === 401) {
      return res.status(401).render('auth/login', {
        title: 'Connexion',
        data: { email: req.body.email },
        authError: 'Email ou mot de passe invalide.',
        registered: false
      });
    }

    return next(error);
  }
};

export const logout = (req, res) => {
  res.clearCookie('auth_token');
  res.redirect('/');
};
