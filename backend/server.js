
import express from "express";
import cors from "cors";
import { equipos, partidos } from "./data.js";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Bienvenido a la API de FutbolStats");
});

app.get("/api/equipos", (req, res) => {
    res.json(equipos);
});

app.get("/api/partidos", (req, res) => {
    res.json(partidos);
});

app.post("/api/partidos", (req, res) => {
    const nuevoPartido = req.body;

    if (!nuevoPartido || typeof nuevoPartido !== "object" || Array.isArray(nuevoPartido)) {
        return res.status(400).json({
            mensaje: "Los datos del partido no son válidos"
        });
    }

    nuevoPartido.id = Date.now();
    partidos.push(nuevoPartido);

    res.status(201).json({
        mensaje: "Partido registrado correctamente",
        partido: nuevoPartido
    });
});

app.delete("/api/partidos/:id", (req, res) => {
    const id = Number(req.params.id);

    const indice = partidos.findIndex(
        (partido) => Number(partido.id) === id
    );

    if (indice === -1) {
        return res.status(404).json({
            mensaje: "Partido no encontrado"
        });
    }

    const partidoEliminado = partidos.splice(indice, 1);

    res.json({
        mensaje: "Partido eliminado correctamente",
        partido: partidoEliminado[0]
    });
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
