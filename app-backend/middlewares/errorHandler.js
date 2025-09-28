const errorHandler = (err, req, res, next) => {
  console.error(err);
  if (err.message && err.message.includes('Only jpg/jpeg')) {
    return res.status(400).json({ message: err.message });
  }
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ message: 'File too large. Max 300KB' });
  }
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
};

module.exports = errorHandler;
