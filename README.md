# Instrucciones de instalación y ejecución

1. Instalar [Node.js](https://nodejs.org/).

2. Descargar o clonar el repositorio.

3. Abrir la carpeta del proyecto en Visual Studio Code.

4. Abrir la terminal y ejecutar:

```bash
npm install
```

5. Iniciar el backend en una primera terminal con el comando:

```bash
node backend/server.js
```

El servidor estará disponible en `http://localhost:3000`.

6. Abrir una segunda terminal, sin detener el backend, e iniciar el frontend con:

```bash
npm run dev
```

7. Abrir en el navegador la dirección local que aparece en la terminal, normalmente `http://localhost:5173`.

## Backend y API REST

Se incorporó un backend desarrollado con Node.js y Express para gestionar la información de los equipos y los resultados de los partidos.

La API cuenta con las siguientes operaciones:

- **GET /api/equipos:** consultar los equipos participantes.
- **GET /api/partidos:** consultar los partidos registrados.
- **POST /api/partidos:** registrar nuevos resultados.
- **DELETE /api/partidos/:id:** eliminar partidos mediante su identificador.

Los equipos se encuentran definidos en el backend y los resultados se almacenan en memoria durante la ejecución del servidor.

**Importante:** los partidos registrados se pierden cuando se reinicia el backend, ya que el proyecto no utiliza una base de datos.

## Detener la aplicación

Para detener el frontend y el backend:

Presionar `Ctrl + C` en cada una de las terminales donde se encuentran ejecutándose los servidores.
