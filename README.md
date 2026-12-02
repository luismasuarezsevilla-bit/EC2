# Backend Node EC2

Servidor Express mínimo con el endpoint `GET /api/health`, que responde
`{"status":"ok"}`. No requiere base de datos.

1. Copia `.env.example` a `.env`.
2. Inicia el servidor con `npm start` o `docker compose up -d --build`.

Por defecto escucha en el puerto `3000` y en todas las interfaces dentro del contenedor. `HOST_BIND` controla la interfaz publicada en el host cuando se usa Docker Compose.
