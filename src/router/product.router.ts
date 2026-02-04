import { Router } from "express";
import { getProducts, createProduct, updateProduct, deleteProduct, getProductById } from "../controller/products.controller";
import { authMiddleware } from "../middleware/auth";
import { validateSchema, validateQuery } from "../middleware/validation";
import { CreateProductSchema, UpdateProductSchema, ProductQuerySchema } from "../schema/product.schema";
const router = Router();

// Health check endpoint
router.get("/health", (_req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() });
});

/* =====================================================
   ENDPOINTS CRUD - PRODUCTOS
===================================================== */

// GET - Obtener todos los productos (con validación de query params)
router.get("/productos", 
  authMiddleware, 
  validateQuery(ProductQuerySchema), 
  getProducts
);

// GET - Obtener un producto por ID
router.get("/productos/:id", authMiddleware, getProductById);

// POST - Crear un nuevo producto (con validación de datos)
router.post("/productos", 
  authMiddleware, 
  validateSchema(CreateProductSchema), 
  createProduct
);

// PUT - Actualizar un producto existente (con validación de datos)
router.put("/productos/:id", 
  authMiddleware, 
  validateSchema(UpdateProductSchema), 
  updateProduct
);

// DELETE - Eliminar un producto
router.delete("/productos/:id", authMiddleware, deleteProduct);

export default router;