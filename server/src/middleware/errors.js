export function notFound(req, res) {
  res.status(404).json({ success: false, message: 'The requested resource was not found.' });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  const status = error.status || (error.name === 'ValidationError' ? 400 : error.name === 'CastError' ? 400 : 500);
  if (error.code === 11000) return res.status(409).json({ success: false, message: 'An account with that email already exists.' });
  if (error.name === 'MulterError') return res.status(400).json({ success: false, message: error.code === 'LIMIT_FILE_SIZE' ? 'PDF must be 10 MB or smaller.' : 'Invalid upload.' });
  if (status >= 500) console.error(error);
  res.status(status).json({ success: false, message: status >= 500 ? 'Something went wrong. Please try again.' : error.message });
}
