
import { config } from "../config";
import { getAccessToken } from "../services/aut.services";
const generateNextProductId = async (): Promise<string> => {
  try {
    const url = `${config.WEBAPI_URL}/${config.ENTITY_SET}?$orderby=crcd7_idproductos desc&$top=1&$select=crcd7_idproductos`;
    const token = await getAccessToken();
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
        "OData-Version": "4.0",
        "OData-MaxVersion": "4.0",
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Dataverse Error (${response.status}): ${errorText}`);
    }

    const data = await response.json();
    
    if (data.value && data.value.length > 0) {
      // Obtener el último ID y generar el siguiente
      const lastId = data.value[0].crcd7_idproductos;
      const lastNumber = parseInt(lastId.replace('P', ''));
      const nextNumber = lastNumber + 1;
      return `P${nextNumber.toString().padStart(3, '0')}`;
    } else {
      // Si no hay productos, empezar con P001
      return 'P001';
    }
  } catch (error: any) {
    // Si hay error, empezar con P001
    console.warn('Error al generar ID automático, usando P001:', error.message);
    return 'P001';
  }
};

export  {
    generateNextProductId
}


