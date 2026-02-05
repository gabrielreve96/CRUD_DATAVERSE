import { entities, Proveedor } from "../interface/entities";
import { config } from "../config";
import { getAccessToken } from "../services/aut.services";

async function getAllProveedoresRepository(): Promise<Proveedor[]> {
    try {
        const url = `${config.WEBAPI_URL}/crcd7_proveedoreses`;
        console.log("🌐 Obteniendo todos los proveedores...");
        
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
            throw new Error(`Error fetching proveedores: ${data.status} ${data.statusText}`);
        }   
        
        const json = await data.json();
        console.log("✅ Respuesta recibida, proveedores encontrados:", json.value?.length || 0);
        return json.value || [];
        
    } catch (error) {
        console.error("❌ Error en getAllProveedoresRepository:", error);
        throw error;
    }
}

async function getProveedorByIdRepository(proveedorId: string): Promise<Proveedor | null> {
    try {
        const url = `${config.WEBAPI_URL}/crcd7_proveedoreses(${proveedorId})`;
        console.log(`🔍 Buscando proveedor con ID: ${proveedorId}`);
        
        const data = await fetch(url, {
            method: 'GET',
            headers: {  
                'Authorization': `Bearer ${await getAccessToken()}`,
                'Accept': 'application/json',
                'OData-Version': '4.0',
                'OData-MaxVersion': '4.0'
            }
        });

        if (data.status === 404) {
            console.log(`⚠️  Proveedor con ID ${proveedorId} no encontrado`);
            return null;
        }

        if (!data.ok) {
            console.error("❌ Error en respuesta:", data.status, data.statusText);
            const errorText = await data.text();
            console.error("❌ Detalles del error:", errorText);
            throw new Error(`Error fetching proveedor: ${data.status} ${data.statusText}`);
        }   
        
        const proveedor = await data.json();
        console.log(`✅ Proveedor encontrado: ${proveedor.crcd7_nombredelproveedor}`);
        return proveedor;
        
    } catch (error) {
        console.error("❌ Error en getProveedorByIdRepository:", error);
        throw error;
    }
}

export { getAllProveedoresRepository, getProveedorByIdRepository };
