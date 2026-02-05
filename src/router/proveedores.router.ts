import { Router } from "express";
import { getProveedorByIdController, getAllProveedoresController, getProveedoresForSelectController } from "../controller/proveedor.controller";

const proveedoresRouter = Router();

// Obtener todos los proveedores
proveedoresRouter.get("/proveedores", getAllProveedoresController);

// Obtener proveedores para selección (dropdown/select)
proveedoresRouter.get("/proveedores/select", getProveedoresForSelectController);

// Obtener un proveedor específico por ID
proveedoresRouter.get("/proveedores/:proveedorId", getProveedorByIdController);

export { proveedoresRouter };