import { Proveedor } from "../interface/entities";
import { getProveedorByIdRepository, getAllProveedoresRepository } from "../repository/proveedores.respository";

interface proveedorDataParams {
    proveedorid: string;
    proveedorSetName: string;
}

async function getProveedorData(proveedorDataParams: proveedorDataParams): Promise<proveedorDataParams> {
    const { proveedorid, proveedorSetName } = proveedorDataParams;
    return { proveedorid, proveedorSetName };
}

async function getProveedorById(proveedorId: string): Promise<Proveedor | null> {
    try {
        console.log(`📋 Service: Buscando proveedor con ID ${proveedorId}`);
        const proveedor = await getProveedorByIdRepository(proveedorId);
        
        if (!proveedor) {
            console.log(`⚠️  Service: Proveedor ${proveedorId} no encontrado`);
            return null;
        }
        
        console.log(`✅ Service: Proveedor encontrado: ${proveedor.crcd7_nombredelproveedor}`);
        return proveedor;
        
    } catch (error) {
        console.error("❌ Error en getProveedorById service:", error);
        throw new Error(`Error al obtener proveedor: ${error}`);
    }
}

async function getAllProveedores(): Promise<Proveedor[]> {
    try {
        console.log("📋 Service: Obteniendo todos los proveedores");
        const proveedores = await getAllProveedoresRepository();
        console.log(`✅ Service: ${proveedores.length} proveedores encontrados`);
        return proveedores;
        
    } catch (error) {
        console.error("❌ Error en getAllProveedores service:", error);
        throw new Error(`Error al obtener proveedores: ${error}`);
    }
}

async function getProveedoresForSelect(): Promise<{id: string, label: string, codigo: string}[]> {
    try {
        console.log("📋 Service: Obteniendo proveedores para selección");
        const proveedores = await getAllProveedoresRepository();
        
        // Retornamos solo los campos necesarios para un dropdown/select
        const proveedoresForSelect = proveedores.map(proveedor => ({
            id: proveedor.crcd7_proveedoresid,
            label: proveedor.crcd7_nombredelproveedor,
            codigo: proveedor.crcd7_idprovedor
        }));
        
        console.log(`✅ Service: ${proveedoresForSelect.length} proveedores preparados para selección`);
        return proveedoresForSelect;
        
    } catch (error) {
        console.error("❌ Error en getProveedoresForSelect service:", error);
        throw new Error(`Error al obtener proveedores para selección: ${error}`);
    }
}

export { getProveedorData, getProveedorById, getAllProveedores, getProveedoresForSelect };