export default function errorHandler(err, req, res, next) {
  console.error('Error:', err);

  const statusCode = err.statusCode || err.status || 500;
  const message = err.message || 'Server error';

  if (req.path.startsWith('/api') || req.accepts('json')) {
    return res.status(statusCode).json({
      success: false,
      error: message
    });
  }

  return res.status(statusCode).render('error', {
    title: statusCode === 404 ? 'Page non trouvee' : 'Erreur serveur',
    message
  });
}
