import express from "express";
import dotenv from "dotenv";
import { config } from "./config";
import productRouter from "./router/product.router";

// Cargar variables de entorno
dotenv.config();

const app = express();
app.use(express.json());

const port = config.PORT;

// Rutas
app.use("/api", productRouter);

// Ruta raíz
app.get("/", (_req, res) => {
  res.json({
    message: "🚀 API DATAVERSE CRUD",
    version: "1.0.0",
    endpoints: {
      health: "GET /api/health",
      products: {
        getAll: "GET /api/productos",
        getById: "GET /api/productos/:id",
        create: "POST /api/productos",
        update: "PUT /api/productos/:id",
        delete: "DELETE /api/productos/:id"
      }
    }
  });
});



/* =====================================================
   START SERVER
===================================================== */

app.listen(port, () => {
  console.log("=======================================");
  console.log(`🚀 Backend activo en http://localhost:${port}`);
  console.log(`📦 Endpoints disponibles:`);
  console.log(`   GET    /api/health`);
  console.log(`   GET    /api/productos`);
  console.log(`   GET    /api/productos/:id`);
  console.log(`   POST   /api/productos`);
  console.log(`   PUT    /api/productos/:id`);
  console.log(`   DELETE /api/productos/:id`);
  console.log("=======================================");
});
