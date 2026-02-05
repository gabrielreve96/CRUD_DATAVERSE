import {Request,Response} from "express"
import { getEntityDataService } from "../services/entityData"

interface EntityDataRequest {
    entityName: string;
    top?: number;
    select?: string[];
    filter?: string;
}

async function entityDataController(req:Request,res:Response){ 
    console.log("🔍 Entrando en entityDataController");
    const { entityName, top = 10, select, filter }: EntityDataRequest = req.body;
    
    if (!entityName) {
        return res.status(400).json({
            success: false,
            message: "Se requiere el nombre de la entidad (entityName)"
        });
    }
    
    try {
        console.log("🚀 Obteniendo datos para:", entityName);
        const entityData = await getEntityDataService({
            entityName,
            top,
            select,
            filter
        });
        console.log("📦 Registros obtenidos:", entityData.length);
        
        res.json({
            success: true,
            data: entityData,
            entityName,
            count: entityData.length,
            message: "Datos de la entidad obtenidos correctamente"
        })
    } catch (error:any) {
        res.status(500).json({
            success: false,
            error: error.message,
            message: "Error al obtener datos de la entidad"
        })
    }
}

export { entityDataController };