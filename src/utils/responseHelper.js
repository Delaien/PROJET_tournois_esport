/**
 * @swagger
 * x-internal: true
 * description: Helpers pour standardiser les réponses JSON de l'API.
 */

export const success = (data, meta = {}) => ({
  success: true,
  data,
  meta
});

export const created = (data, meta = {}) => ({
  success: true,
  data,
  meta
});

export const error = (message) => ({
  success: false,
  error: message
});
