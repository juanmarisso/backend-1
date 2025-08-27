import express from "express";
import productsRouter from "./routes/products.router.js";
import cartsRouter from "./routes/carts.router.js";

const app = express();

// Middleware para parsear JSON
app.use(express.json());

// Ruta raíz opcional
app.get("/", (req, res) => {
  res.send("Servidor API de Productos y Carritos funcionando ✔");
});

// Rutas
app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);

// Servidor
const PORT = 8081; // o cualquier otro número libre
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});