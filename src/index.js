import express from 'express';

const app = express();
const port = Number(process.env.PORT || 3000);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

const server = app.listen(port, '0.0.0.0', () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
});

function shutdown(signal) {
  console.log(`Recibida señal ${signal}; cerrando servidor`);
  server.close((error) => {
    if (error) {
      console.error('Error al cerrar el servidor:', error);
      process.exitCode = 1;
    }
  });
}

process.once('SIGINT', () => shutdown('SIGINT'));
process.once('SIGTERM', () => shutdown('SIGTERM'));
