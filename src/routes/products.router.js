import { Router } from "express";
import ProductManager from "../managers/ProductManager.js";

const router = Router();
const manager = new ProductManager("./src/data/products.json");

// GET todos los productos
router.get("/", async (req, res) => {
  const productos = await manager.getProducts();
  res.json(productos);
});

// GET producto por ID
router.get("/:pid", async (req, res) => {
  const producto = await manager.getProductById(req.params.pid);
  if (!producto) return res.status(404).json({ error: "Producto no encontrado" });
  res.json(producto);
});

// POST agregar producto
router.post("/", async (req, res) => {
  const nuevo = await manager.addProduct(req.body);
  res.status(201).json(nuevo);
});

// PUT actualizar producto
router.put("/:pid", async (req, res) => {
  const actualizado = await manager.updateProduct(req.params.pid, req.body);
  if (!actualizado) return res.status(404).json({ error: "Producto no encontrado" });
  res.json(actualizado);
});

// DELETE eliminar producto
router.delete("/:pid", async (req, res) => {
  await manager.deleteProduct(req.params.pid);
  res.json({ mensaje: "Producto eliminado" });
});

export default router;