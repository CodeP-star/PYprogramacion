let productos = [
    { id: 1, nombre: "Teclado", categoria: "Periféricos", precio: 5000, stock: 15 },
    { id: 2, nombre: "Monitor", categoria: "Monitores", precio: 10000, stock: 8 }
];
let proximoId = 3;

const validarProducto = (datos) => {
    const { nombre, categoria, precio, stock } = datos;
    if (!nombre || nombre.trim() === "") return "El nombre no esté vacío";
    if (!categoria || categoria.trim() === "") return "La categoria no esté vacía";
    if (precio === undefined || precio <= 0) return "El precio sea mayor que 0";
    if (stock === undefined || stock < 0) return "El stock sea mayor o igual a 0";
    return null; 
};

export const getProductos = (req, res) => {
    res.json(productos);
};

export const getProductoById = (req, res) => {
    const id = parseInt(req.params.id);
    const producto = productos.find(p => p.id === id);
    
    if (!producto) {
        return res.status(404).json({ mensaje: "Producto no encontrado" });
    }
    res.json(producto);
};

export const createProducto = (req, res) => {
    const errorValidacion = validarProducto(req.body);
    if (errorValidacion) {
        return res.status(400).json({ error: "Bad Request", mensaje: errorValidacion });
    }

    const { nombre, categoria, precio, stock } = req.body;
    const nuevoProducto = { id: proximoId++, nombre, categoria, precio: Number(precio), stock: Number(stock) };
    
    productos.push(nuevoProducto);
    res.status(201).json(nuevoProducto);
};

export const updateProducto = (req, res) => {
    const id = parseInt(req.params.id);
    const index = productos.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ mensaje: "Producto no encontrado" });
    }

    const errorValidacion = validarProducto(req.body);
    if (errorValidacion) {
        return res.status(400).json({ error: "Bad Request", mensaje: errorValidacion });
    }

    const { nombre, categoria, precio, stock } = req.body;
    productos[index] = { id, nombre, categoria, precio: Number(precio), stock: Number(stock) };
    
    res.json(productos[index]);
};

export const deleteProducto = (req, res) => {
    const id = parseInt(req.params.id);
    const index = productos.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ mensaje: "Producto no encontrado" });
    }

    productos.splice(index, 1);
    res.json({ mensaje: "Producto eliminado correctamente" });
};