import {Request,Response} from "express"
import { getEntityAttributesService } from "../services/entityAttributes"

async function entityAttributesController(req:Request,res:Response){ 
    console.log("🔍 Entrando en entityAttributesController");
    const { entityName } = req.params;
    console.log("📥 Parámetro entityName:", entityName);
    if (!entityName) {
        return res.status(400).json({
            success: false,
            message: "Se requiere el nombre de la entidad"
        });
    }
    
    try {
        console.log("🚀 Obteniendo atributos para:", entityName);
        const attributes = await getEntityAttributesService(entityName);
        console.log("📦 Atributos obtenidos:", attributes.length);
        
        // Formatear los atributos para mejor legibilidad
        const formattedAttributes = attributes.map((attr: any) => ({
            logicalName: attr.LogicalName,
            displayName: attr.DisplayName?.UserLocalizedLabel?.Label || attr.LogicalName,
            attributeType: attr.AttributeType
        }));
        
        res.json({
            success: true,
            data: formattedAttributes,
            entityName,
            count: formattedAttributes.length,
            message: "Atributos de la entidad obtenidos correctamente"
        })
    } catch (error:any) {
        res.status(500).json({
            success: false,
            error: error.message,
            message: "Error al obtener atributos de la entidad"
        })
    }
}

export { entityAttributesController };