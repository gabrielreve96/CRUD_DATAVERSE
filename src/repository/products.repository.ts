import { config } from "../config";
import { getAccessToken } from "../services/aut.services";
import { ProductDataverse, CreateProduct, UpdateProduct } from "../schema/product.schema";
import { generateNextProductId } from "../utils/idporduct";

type LookupBindingInfo = {
  navigationProperty: string;
  targetEntityLogicalName: string;
  targetEntitySetName: string;
};

const proveedorLookupCache = new Map<string, LookupBindingInfo>();

const getProductLogicalName = async (token: string): Promise<string> => {
  const url = `${config.WEBAPI_URL}/EntityDefinitions?$select=LogicalName,EntitySetName&$filter=EntitySetName eq '${config.ENTITY_SET}'`;
  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
      "OData-Version": "4.0",
      "OData-MaxVersion": "4.0",
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`No se pudo resolver LogicalName desde EntitySet '${config.ENTITY_SET}': ${response.status} ${errorText}`);
  }

  const json = await response.json();
  const logicalName = json.value?.[0]?.LogicalName as string | undefined;
  if (!logicalName) {
    throw new Error(`No se encontró EntityDefinition para EntitySetName='${config.ENTITY_SET}'`);
  }
  return logicalName;
};

const resolveProveedorLookupBinding = async (): Promise<LookupBindingInfo> => {
  const cacheKey = `${config.ENTITY_SET}|crcd7_proveedores`;
  const cached = proveedorLookupCache.get(cacheKey);
  if (cached) return cached;

  const token = await getAccessToken();
  const productLogicalName = await getProductLogicalName(token);

  const relUrl = `${config.WEBAPI_URL}/EntityDefinitions(LogicalName='${productLogicalName}')/ManyToOneRelationships?$select=ReferencingAttribute,ReferencingEntityNavigationPropertyName,ReferencedEntity&$filter=ReferencingAttribute eq 'crcd7_proveedores'`;
  const relResponse = await fetch(relUrl, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
      "OData-Version": "4.0",
      "OData-MaxVersion": "4.0",
    },
  });

  if (!relResponse.ok) {
    const errorText = await relResponse.text();
    throw new Error(`No se pudo resolver relación para lookup 'crcd7_proveedores': ${relResponse.status} ${errorText}`);
  }

  const relJson = await relResponse.json();
  const rel = relJson.value?.[0];
  const navigationProperty = rel?.ReferencingEntityNavigationPropertyName as string | undefined;
  const targetEntityLogicalName = rel?.ReferencedEntity as string | undefined;

  if (!navigationProperty || !targetEntityLogicalName) {
    throw new Error(
      `No se encontró ManyToOneRelationship para ReferencingAttribute='crcd7_proveedores' en '${productLogicalName}'. ` +
        `Revisa el nombre lógico del campo lookup en Productos.`
    );
  }

  const entityUrl = `${config.WEBAPI_URL}/EntityDefinitions(LogicalName='${targetEntityLogicalName}')?$select=EntitySetName`;
  const entityResponse = await fetch(entityUrl, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
      "OData-Version": "4.0",
      "OData-MaxVersion": "4.0",
    },
  });

  if (!entityResponse.ok) {
    const errorText = await entityResponse.text();
    throw new Error(`No se pudo resolver EntitySetName para '${targetEntityLogicalName}': ${entityResponse.status} ${errorText}`);
  }

  const entityJson = await entityResponse.json();
  const targetEntitySetName = entityJson?.EntitySetName as string | undefined;
  if (!targetEntitySetName) {
    throw new Error(`No se encontró EntitySetName para '${targetEntityLogicalName}'`);
  }

  const resolved: LookupBindingInfo = {
    navigationProperty,
    targetEntityLogicalName,
    targetEntitySetName,
  };

  console.log("🔎 Lookup Proveedor resuelto:", resolved);
  proveedorLookupCache.set(cacheKey, resolved);
  return resolved;
};

const buildProveedorExpandQuery = async (): Promise<string> => {
  const lookup = await resolveProveedorLookupBinding();
  return `$expand=${lookup.navigationProperty}($select=crcd7_proveedoresid,crcd7_nombredelproveedor,crcd7_idprovedor,crcd7_email,crcd7_telefono,crcd7_pais)`;
};
export interface Product extends ProductDataverse {
  // Campos adicionales que puede retornar Dataverse
  createdon?: string;
  modifiedon?: string;
  '@odata.etag'?: string;
}

// GET - Obtener todos los productos
export const getAllProducts = async (): Promise<Product[]> => {
  try {
    // Incluimos $expand para obtener datos del proveedor (navigation property real desde metadata)
    let url = `${config.WEBAPI_URL}/${config.ENTITY_SET}`;
    try {
      const expand = await buildProveedorExpandQuery();
      url = `${url}?${expand}`;
    } catch (e) {
      console.warn("⚠️ No se pudo resolver $expand de proveedor, devolviendo productos sin expand:", e);
    }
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
export const createProduct = async (
  productData: CreateProduct
): Promise<Product> => {
  try {
    const productForDataverse: any = {
      crcd7_idproductos:
        productData.crcd7_idproductos || await generateNextProductId(),
      crcd7_nombredelproducto: productData.crcd7_nombredelproducto,
      crcd7_categoria: productData.crcd7_categoria,
    };

    // 🔗 LOOKUP proveedor: usar navigation property real desde metadata
    if (productData.proveedorId) {
      const lookup = await resolveProveedorLookupBinding();

      // Verificar que el proveedor exista (evita que Dataverse ignore el lookup)
      const token = await getAccessToken();
      const proveedorUrl = `${config.WEBAPI_URL}/${lookup.targetEntitySetName}(${productData.proveedorId})?$select=crcd7_proveedoresid`;
      const proveedorResp = await fetch(proveedorUrl, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
          "OData-Version": "4.0",
          "OData-MaxVersion": "4.0",
        },
      });
      if (!proveedorResp.ok) {
        const errorText = await proveedorResp.text();
        throw new Error(
          `Proveedor no encontrado o sin acceso (${proveedorResp.status}). ` +
            `Verifica proveedorId y permisos. Detalle: ${errorText}`
        );
      }

      productForDataverse[`${lookup.navigationProperty}@odata.bind`] = `/${lookup.targetEntitySetName}(${productData.proveedorId})`;
    }

    console.log("📦 Payload Dataverse (create product):", JSON.stringify(productForDataverse, null, 2));

    const token = await getAccessToken();
    const url = `${config.WEBAPI_URL}/${config.ENTITY_SET}`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
        "OData-Version": "4.0",
        "OData-MaxVersion": "4.0",
        Prefer: "return=representation",
      },
      body: JSON.stringify(productForDataverse),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Dataverse Error (${response.status}): ${errorText}`);
    }

    const created = await response.json();

    // Dataverse no permite $expand en POST. Si hay proveedor, leer nuevamente con expand.
    if (productData.proveedorId && created?.crcd7_productosid) {
      try {
        const expanded = await getProductById(created.crcd7_productosid);
        return expanded;
      } catch (e) {
        console.warn("⚠️ Producto creado, pero falló el GET con expand:", e);
      }
    }

    return created;
  } catch (error: any) {
    throw new Error(`Error al crear producto: ${error.message}`);
  }
};



// PUT - Actualizar un producto
export const updateProduct = async (id: string, productData: UpdateProduct): Promise<Product> => {
  try {
    // Preparar datos para Dataverse, manejando el lookup de proveedor si está presente
    const updateData: any = { ...productData };
    
    // Si se está actualizando el proveedor, convertir proveedorId a formato lookup
    if ('proveedorId' in productData && productData.proveedorId) {
      const lookup = await resolveProveedorLookupBinding();

      // Verificar que el proveedor exista
      const token = await getAccessToken();
      const proveedorUrl = `${config.WEBAPI_URL}/${lookup.targetEntitySetName}(${productData.proveedorId})?$select=crcd7_proveedoresid`;
      const proveedorResp = await fetch(proveedorUrl, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
          "OData-Version": "4.0",
          "OData-MaxVersion": "4.0",
        },
      });
      if (!proveedorResp.ok) {
        const errorText = await proveedorResp.text();
        throw new Error(
          `Proveedor no encontrado o sin acceso (${proveedorResp.status}). ` +
            `Verifica proveedorId y permisos. Detalle: ${errorText}`
        );
      }

      updateData[`${lookup.navigationProperty}@odata.bind`] = `/${lookup.targetEntitySetName}(${productData.proveedorId})`;
      delete updateData.proveedorId; // Remover el campo original
    }
    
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
      body: JSON.stringify(updateData)
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Dataverse Error (${response.status}): ${errorText}`);
    }

    const updatedProduct = await response.json();
    
    // Si se actualizó el proveedor, obtener el producto con datos expandidos
    if ('proveedorId' in productData) {
      console.log("🔄 Obteniendo producto actualizado con datos de proveedor...");
      const productWithProvider = await getProductById(id);
      return productWithProvider;
    }
    
    return updatedProduct;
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
    // Incluimos $expand para obtener datos del proveedor (navigation property real desde metadata)
    let url = `${config.WEBAPI_URL}/${config.ENTITY_SET}(${id})`;
    try {
      const expand = await buildProveedorExpandQuery();
      url = `${url}?${expand}`;
    } catch (e) {
      console.warn("⚠️ No se pudo resolver $expand de proveedor para getProductById:", e);
    }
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