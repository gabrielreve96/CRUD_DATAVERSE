import {Request,Response} from "express"
import { getEntitiesService } from "../services/entity"

async function entitiesController(req:Request,res:Response){ 
    console.log("🔍 Entrando en entitiesController");
    try {
        console.log("🚀 Llamando a getEntitiesService...");
        const entities = await getEntitiesService();
        console.log("📦 Entities obtenidas:", entities.length);
        
        // Formatear la respuesta para que sea más legible
        const formattedEntities = entities.map((entity: any) => ({
            logicalName: entity.LogicalName,
            displayName: entity.DisplayName?.UserLocalizedLabel?.Label || entity.LogicalName,
            entitySetName: entity.EntitySetName,
            isCustom: entity.IsCustomEntity || false
        }));
        
        res.json({
            success: true,
            data: formattedEntities,
            count: formattedEntities.length,
            message: "Entidades obtenidas correctamente"
        })
    } catch (error:any) {
        res.status(500).json({
            success:false,
            error:error.message,
            message:"Error al obtener entidades"
        })
    }
}

export {    entitiesController};