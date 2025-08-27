import { promises as fs } from "fs";

class CartManager {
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

  async createCart() {
    const carritos = await this._leerArchivo();
    const nuevoId = carritos.length ? carritos[carritos.length - 1].id + 1 : 1;
    const nuevoCarrito = { id: nuevoId, products: [] };
    carritos.push(nuevoCarrito);
    await this._guardarArchivo(carritos);
    return nuevoCarrito;
  }

  async getCartById(id) {
    const carritos = await this._leerArchivo();
    return carritos.find(c => c.id === Number(id));
  }

  async addProductToCart(cartId, productId) {
    const carritos = await this._leerArchivo();
    const index = carritos.findIndex(c => c.id === Number(cartId));
    if (index === -1) return null;

    const productoIndex = carritos[index].products.findIndex(p => p.product === Number(productId));
    if (productoIndex === -1) {
      carritos[index].products.push({ product: Number(productId), quantity: 1 });
    } else {
      carritos[index].products[productoIndex].quantity++;
    }

    await this._guardarArchivo(carritos);
    return carritos[index];
  }
}

export default CartManager;