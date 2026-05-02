let listaJuegos = [];

export const obtenerTodos = () => listaJuegos;

export const obtenerPorId = (id) => listaJuegos.find(j => j.id === parseInt(id));

export const agregarJuego = (datos) => {
    const nuevoId = listaJuegos.length > 0 ? listaJuegos[listaJuegos.length - 1].id + 1 : 1;
    const nuevoJuego = { 
        id: nuevoId, 
        ...datos 
    };
    listaJuegos.push(nuevoJuego);
    return nuevoJuego;
};

export const actualizarJuego = (id, datos) => {
    const indice = listaJuegos.findIndex(j => j.id === parseInt(id));
    if (indice !== -1) {
        listaJuegos[indice] = { ...listaJuegos[indice], ...datos };
        return listaJuegos[indice];
    }
    return null;
};

export const eliminarJuego = (id) => {
    const indice = listaJuegos.findIndex(j => j.id === parseInt(id));
    if (indice !== -1) {
        return listaJuegos.splice(indice, 1)[0];
    }
    return null;
};
