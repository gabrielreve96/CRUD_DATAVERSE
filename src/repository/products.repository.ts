import { config } from "../config";
import { getAccessToken } from "../services/aut.services";
import { ProductDataverse, CreateProduct, UpdateProduct } from "../schema/product.schema";
import { generateNextProductId } from "../utils/idporduct";
export interface Product extends ProductDataverse {
  // Campos adicionales que puede retornar Dataverse
  createdon?: string;
  modifiedon?: string;
  '@odata.etag'?: string;
}

// GET - Obtener todos los productos
export const getAllProducts = async (): Promise<Product[]> => {
  try {
    const url = `${config.WEBAPI_URL}/${config.ENTITY_SET}`;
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
    return data.value || [];
  } catch (error: any) {
    throw new Error(`Error al obtener productos: ${error.message}`);
  }
};

// Función auxiliar para generar el siguiente ID automáticamente


// POST - Crear un nuevo producto
export const createProduct = async (productData: CreateProduct): Promise<Product> => {
  try {
    // Generar ID automáticamente si no se proporciona
    const productWithId = {
      ...productData,
      crcd7_idproductos: productData.crcd7_idproductos || await generateNextProductId()
    };

    const url = `${config.WEBAPI_URL}/${config.ENTITY_SET}`;
    const token = await getAccessToken();
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
        "OData-Version": "4.0",
        "OData-MaxVersion": "4.0",
        Prefer: "return=representation"
      },
      body: JSON.stringify(productWithId)
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Dataverse Error (${response.status}): ${errorText}`);
    }

    const data = await response.json();
    return data;
  } catch (error: any) {
    throw new Error(`Error al crear producto: ${error.message}`);
  }
};

// PUT - Actualizar un producto
export const updateProduct = async (id: string, productData: UpdateProduct): Promise<Product> => {
  try {
    const url = `${config.WEBAPI_URL}/${config.ENTITY_SET}(${id})`;
    const token = await getAccessToken();
    
    const response = await fetch(url, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
        "OData-Version": "4.0",
        "OData-MaxVersion": "4.0",
        Prefer: "return=representation"
      },
      body: JSON.stringify(productData)
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Dataverse Error (${response.status}): ${errorText}`);
    }

    const data = await response.json();
    return data;
  } catch (error: any) {
    throw new Error(`Error al actualizar producto: ${error.message}`);
  }
};

// DELETE - Eliminar un producto
export const deleteProduct = async (id: string): Promise<void> => {
  try {
    const url = `${config.WEBAPI_URL}/${config.ENTITY_SET}(${id})`;
    const token = await getAccessToken();
    
    const response = await fetch(url, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
        "OData-Version": "4.0",
        "OData-MaxVersion": "4.0"
      }
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Dataverse Error (${response.status}): ${errorText}`);
    }
  } catch (error: any) {
    throw new Error(`Error al eliminar producto: ${error.message}`);
  }
};

// GET - Obtener un producto por ID
export const getProductById = async (id: string): Promise<Product> => {
  try {
    const url = `${config.WEBAPI_URL}/${config.ENTITY_SET}(${id})`;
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
    return data;
  } catch (error: any) {
    throw new Error(`Error al obtener producto: ${error.message}`);
  }
};