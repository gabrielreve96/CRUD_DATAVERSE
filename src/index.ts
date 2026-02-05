import express from "express";
import dotenv from "dotenv";
import { config } from "./config";
import routerEntities from "./router/entities.router";
import routerEntityAttributes from "./router/entity-attributes.router";
import routerEntityData from "./router/entity-data.router";
import productRouter from "./router/product.router";
import { proveedoresRouter } from "./router/proveedores.router";

// Cargar variables de entorno
dotenv.config();

const app = express();
app.use(express.json());

const port = config.PORT;

// Rutas
app.use("/api", productRouter);
app.use("/api", proveedoresRouter);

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
      },
      proveedores: {
        getAll: "GET /api/proveedores - Obtiene todos los proveedores",
        getById: "GET /api/proveedores/:proveedorId - Obtiene un proveedor específico",
        getForSelect: "GET /api/proveedores/select - Obtiene proveedores para dropdown/select"
      },
      dataverse: {
        entities: "GET /entities - Lista todas las entidades",
        entityAttributes: "GET /entity-attributes/:entityName - Obtiene campos de una entidad",
        entityData: "POST /entity-data - Obtiene datos de una entidad específica"
      }
    }
  });
});


app.use("/entities", routerEntities);
app.use("/entity-attributes", routerEntityAttributes);
app.use("/entity-data", routerEntityData);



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
  console.log(`   GET    /api/proveedores`);
  console.log(`   GET    /api/proveedores/select`);
  console.log(`   GET    /api/proveedores/:proveedorId`);
  console.log("=======================================");
});
