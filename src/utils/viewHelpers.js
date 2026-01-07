/**
 * @swagger
 * x-internal: true
 * description: Helpers utilitaires pour les vues EJS (gestion des erreurs de formulaire).
 */

export const getFieldError = (errors = [], field) => {
  if (!Array.isArray(errors)) return null;

  const err = errors.find(e => {
    if (Array.isArray(e.path)) {
      return e.path[0] === field;
    }
    if (e.field) {
      return e.field === field;
    }
    return false;
  });

  return err ? err.message : null;
};
