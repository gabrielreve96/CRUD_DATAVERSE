import { config } from "../config";
import { getAccessToken } from "../services/aut.services";

interface AttributeInfo {
    LogicalName: string;
    DisplayName?: {
        UserLocalizedLabel?: {
            Label: string;
        };
    };
    AttributeType: string;
}

async function entityAttributesRepository(entityName: string): Promise<AttributeInfo[]> {
    try {
        const url = `${config.WEBAPI_URL}/EntityDefinitions(LogicalName='${entityName}')/Attributes?$select=LogicalName,DisplayName,AttributeType&$top=50`;
        console.log("🌐 Obteniendo atributos de:", entityName);
        console.log("🔗 URL construida:", url);
        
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
            throw new Error(`Error fetching entity attributes: ${data.status} ${data.statusText}`);
        }
        
        const json = await data.json();
        console.log("✅ Respuesta recibida, atributos encontrados:", json.value?.length || 0);
        
        return json.value || [];
    } catch (error) {
        console.error('Error in entityAttributesRepository:', error);
        throw error;
    }
}

export { entityAttributesRepository };