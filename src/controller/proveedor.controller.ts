import { Request, Response } from "express";
import { getProveedorById, getAllProveedores, getProveedoresForSelect } from "../services/proveedores.services";

async function getProveedorByIdController(req: Request, res: Response) {
    try {
        const { proveedorId } = req.params;
        
        if (!proveedorId) {
            return res.status(400).json({
                error: "ID del proveedor es requerido",
                message: "Debe proporcionar el ID del proveedor en los parámetros de la URL"
            });
        }

        console.log(`🎯 Controller: Buscando proveedor ${proveedorId}`);
        const proveedor = await getProveedorById(proveedorId);
        
        if (!proveedor) {
            return res.status(404).json({
                error: "Proveedor no encontrado",
                message: `No se encontró un proveedor con el ID: ${proveedorId}`
            });
        }
        
        res.status(200).json({
            success: true,
            message: "Proveedor obtenido correctamente",
            data: proveedor
        });
        
    } catch (error) {
        console.error("❌ Error en getProveedorByIdController:", error);
        res.status(500).json({
            error: "Error interno del servidor",
            message: "Error al obtener el proveedor",
            details: error instanceof Error ? error.message : "Error desconocido"
        });
    }
}

async function getAllProveedoresController(req: Request, res: Response) {
    try {
        console.log("🎯 Controller: Obteniendo todos los proveedores");
        const proveedores = await getAllProveedores();
        
        res.status(200).json({
            success: true,
            message: "Proveedores obtenidos correctamente",
            count: proveedores.length,
            data: proveedores
        });
        
    } catch (error) {
        console.error("❌ Error en getAllProveedoresController:", error);
        res.status(500).json({
            error: "Error interno del servidor",
            message: "Error al obtener los proveedores",
            details: error instanceof Error ? error.message : "Error desconocido"
        });
    }
}

async function getProveedoresForSelectController(req: Request, res: Response) {
    try {
        console.log("🎯 Controller: Obteniendo proveedores para selección");
        const proveedores = await getProveedoresForSelect();
        
        res.status(200).json({
            success: true,
            message: "Proveedores para selección obtenidos correctamente",
            count: proveedores.length,
            data: proveedores
        });
        
    } catch (error) {
        console.error("❌ Error en getProveedoresForSelectController:", error);
        res.status(500).json({
            error: "Error interno del servidor",
            message: "Error al obtener proveedores para selección",
            details: error instanceof Error ? error.message : "Error desconocido"
        });
    }
}

export { getProveedorByIdController, getAllProveedoresController, getProveedoresForSelectController };