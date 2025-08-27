import { promises as fs } from "fs";

class ProductManager {
    constructor(path) {
        this.path = path;
    }

    async _leerArchivo() {
        try {
            const data = await fs.readFile(this.path, "utf-8");
            return JSON.parse(data);
        } catch (error) {
            return [];
        }
    }

    async _guardarArchivo(data) {
        await fs.writeFile(this.path, JSON.stringify(data, null, 2));
    }

    async getProducts() {
        return await this._leerArchivo();
    }

    async getProductById(id) {
        const productos = await this._leerArchivo();
        return productos.find(p => p.id === Number(id));
    }

    async addProduct(producto) {
        const productos = await this._leerArchivo();
        const nuevoId = productos.length ? productos[productos.length - 1].id + 1 : 1;
        const nuevoProducto = { id: nuevoId, status: true, ...producto };
        productos.push(nuevoProducto);
        await this._guardarArchivo(productos);
        return nuevoProducto;
    }

    async updateProduct(id, camposActualizados) {
        const productos = await this._leerArchivo();
        const index = productos.findIndex(p => p.id === Number(id));
        if (index === -1) return null;

        productos[index] = { ...productos[index], ...camposActualizados, id: productos[index].id };
        await this._guardarArchivo(productos);
        return productos[index];
    }

    async deleteProduct(id) {
        const productos = await this._leerArchivo();
        const filtrados = productos.filter(p => p.id !== Number(id));
        await this._guardarArchivo(filtrados);
    }
}

export default ProductManager;