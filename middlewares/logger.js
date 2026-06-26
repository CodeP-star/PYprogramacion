export const logger = (req, res, next) => {
    const ahora = new Date();
    const fecha = ahora.toLocaleDateString();
    const hora = ahora.toLocaleTimeString();
    
    console.log(`[${fecha} ${hora}] Método: ${req.method} | Ruta: ${req.url}`);
    next();
};

export const rutaInexistente = (req, res, next) => {
    res.status(404).json({ mensaje: "Ruta no encontrada" });
};

export const manejadorErrores = (err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ mensaje: "Error interno del servidor" });
};