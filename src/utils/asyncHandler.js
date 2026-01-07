/**
 * @swagger
 * x-internal: true
 * description: Helper asyncHandler pour envelopper les handlers async et propager les erreurs aux middlewares.
 */

export const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
