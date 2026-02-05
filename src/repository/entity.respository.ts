import { entities } from "../interface/entities";
import { config } from "../config";
import { getAccessToken } from "../services/aut.services";

async function entitiesRepository(): Promise<entities[]> {

    try {
        const url = `${config.WEBAPI_URL}/EntityDefinitions`;
        console.log("🌐 Obteniendo EntityDefinitions...");
        
        const data = await fetch(url, {
            method: 'GET',
            headers: {  
                'Authorization': `Bearer ${await getAccessToken()}`,
                'Accept': 'application/json',
                'OData-Version': '4.0',
                'OData-MaxVersion': '4.0'
            }
        });


        if (!data.ok) {
            console.error("❌ Error en respuesta:", data.status, data.statusText);
            const errorText = await data.text();
            console.error("❌ Detalles del error:", errorText);
            throw new Error(`Error fetching entities: ${data.status} ${data.statusText}`);
        }
        const json = await data.json();
        console.log("✅ Respuesta recibida, entidades encontradas:", json.value?.length || 0);
        
        // Filtrar solo las entidades más importantes para evitar sobrecargar la respuesta
        const allEntities = json.value || [];
        const filteredEntities = allEntities.filter((entity: any) => {
            const logicalName = entity.LogicalName?.toLowerCase() || '';
            // Incluir entidades personalizadas (que empiecen con prefijo personalizado) y algunas estándar importantes
            return (
                entity.IsCustomEntity === true || 
                ['account', 'contact', 'lead', 'opportunity', 'case', 'task', 'appointment', 'email', 'phonecall'].includes(logicalName) ||
                logicalName.startsWith('cr')  // Tu prefijo personalizado
            );
        }).slice(0, 20); // Limitar a 20 entidades máximo
        
        console.log("🔧 Entidades filtradas:", filteredEntities.length);
        return filteredEntities;
    } catch (error) {
        console.error('Error in entitiesRepository:', error);
        return [];
    }
}

export { entitiesRepository };