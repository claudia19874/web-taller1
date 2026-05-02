import * as juegosService from './juegos.service.js';

export const listar = (req, res) => {
    res.status(200).json(juegosService.obtenerTodos());
};

export const buscar = (req, res) => {
    const juego = juegosService.obtenerPorId(req.params.id);
    if (!juego) return res.status(404).json({ mensaje: "Juego no encontrado" });
    res.status(200).json(juego);
};

export const crear = (req, res) => {
    const nuevo = juegosService.agregarJuego(req.body);
    res.status(201).json(nuevo);
};

export const editar = (req, res) => {
    const editado = juegosService.actualizarJuego(req.params.id, req.body);
    if (!editado) return res.status(404).json({ mensaje: "No se pudo editar" });
    res.status(200).json(editado);
};

export const borrar = (req, res) => {
    const eliminado = juegosService.eliminarJuego(req.params.id);
    if (!eliminado) return res.status(404).json({ mensaje: "No se pudo borrar" });
    res.status(204).send(); // no devuelve nada es q esta vacio
};