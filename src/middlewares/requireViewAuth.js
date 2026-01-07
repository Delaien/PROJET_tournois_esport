/**
 * @swagger
 * x-internal: true
 * description: Protège les routes de vues en redirigeant vers /login si l'utilisateur n'est pas authentifié.
 */

export const requireViewAuth = (req, res, next) => {
  if (!req.user) {
    return res.redirect('/login');
  }
  next();
};
