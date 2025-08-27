import { Router } from "express";
import CartManager from "../managers/CartManager.js";

const router = Router();
const manager = new CartManager("./src/data/carts.json");

// POST crear carrito
router.post("/", async (req, res) => {
  const carrito = await manager.createCart();
  res.status(201).json(carrito);
});

// GET carrito por ID
router.get("/:cid", async (req, res) => {
  const carrito = await manager.getCartById(req.params.cid);
  if (!carrito) return res.status(404).json({ error: "Carrito no encontrado" });
  res.json(carrito);
});

// POST agregar producto al carrito
router.post("/:cid/product/:pid", async (req, res) => {
  const actualizado = await manager.addProductToCart(req.params.cid, req.params.pid);
  if (!actualizado) return res.status(404).json({ error: "Carrito no encontrado" });
  res.json(actualizado);
});

export default router;