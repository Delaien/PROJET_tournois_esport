/**
 * @swagger
 * x-internal: true
 * description: Middleware factory de validation basé sur Zod. Valide req.body et renvoie 400 en cas d'erreurs.
 */

export default function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const formattedErrors = result.error.issues.map(issue => ({
        field: issue.path[0],
        message: issue.message
      }));

      return res.status(400).json({
        success: false,
        errors: formattedErrors
      });
    }

    req.body = result.data;
    next();
  };
}
