let handler;
let loadError = null;

try {
  require('reflect-metadata');
  require('@nestjs/platform-express');
  require('class-transformer');
  require('class-validator');
  require('@prisma/client');
  handler = require('../dist/vercel.js').default;
} catch (err) {
  loadError = err;
  console.error('Vercel load error:', err);
}

module.exports = async (req, res) => {
  if (loadError) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    return res.end(
      JSON.stringify({
        stage: 'module_load',
        error: loadError.message,
      }),
    );
  }

  try {
    return await handler(req, res);
  } catch (err) {
    console.error('Vercel runtime error:', err);
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json');
      res.end(
        JSON.stringify({
          stage: 'runtime',
          error: err instanceof Error ? err.message : String(err),
        }),
      );
    }
  }
};
