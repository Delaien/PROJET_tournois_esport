export default function notFound(req, res, next) {
  if (req.accepts('html') && !req.path.startsWith('/api')) {
    return res.status(404).render('error', {
      title: 'Page non trouvee',
      message: 'La page demandee est introuvable.'
    });
  }

  return res.status(404).json({
    success: false,
    error: 'Route not found',
    path: req.url
  });
}
