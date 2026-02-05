import { config } from "../config";
import { getAccessToken } from "../services/aut.services";

interface EntityDataParams {
    entityName: string;
    top?: number;
    select?: string[];
    filter?: string;
}

async function entityDataRepository(params: EntityDataParams): Promise<any[]> {
    try {
        const { entityName, top = 10, select, filter } = params;
        
        // Construir la URL con parámetros OData
        let url = `${config.WEBAPI_URL}/${entityName}`;
        const queryParams = [];
        
        if (top) {
            queryParams.push(`$top=${top}`);
        }
        
        if (select && select.length > 0) {
            queryParams.push(`$select=${select.join(',')}`);
        }
        
        if (filter) {
            queryParams.push(`$filter=${encodeURIComponent(filter)}`);
        }
        
        if (queryParams.length > 0) {
            url += `?${queryParams.join('&')}`;
        }
        
        console.log("🌐 Obteniendo datos de:", entityName);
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
            throw new Error(`Error fetching entity data: ${data.status} ${data.statusText}`);
        }
        
        const json = await data.json();
        console.log("✅ Respuesta recibida, registros encontrados:", json.value?.length || 0);
        
        return json.value || [];
    } catch (error) {
        console.error('Error in entityDataRepository:', error);
        throw error;
    }
}

export { entityDataRepository };