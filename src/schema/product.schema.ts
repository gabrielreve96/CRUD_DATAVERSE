import { z } from 'zod';

// Schema principal del producto para Dataverse
export const ProductDataverseSchema = z.object({
  // Campo ID del producto (formato P###)
  crcd7_idproductos: z.string()
    .min(1, 'El ID del producto es requerido')
    .max(20, 'El ID del producto no puede exceder 20 caracteres')
    .regex(/^P\d{3}$/, 'El ID debe tener formato P### (ej: P001, P101)'),
  
  // Nombre del producto
  crcd7_nombredelproducto: z.string()
    .min(1, 'El nombre del producto es requerido')
    .max(100, 'El nombre no puede exceder 100 caracteres')
    .trim(),
  
  // Categoría del producto (texto libre)
  crcd7_categoria: z.string()
    .min(1, 'La categoría es requerida')
    .max(50, 'La categoría no puede exceder 50 caracteres')
    .trim()
});

// Schema para crear un producto (POST) - ID opcional (se genera automáticamente)
export const CreateProductSchema = z.object({
  // ID opcional - se genera automáticamente si no se proporciona
  crcd7_idproductos: z.string()
    .min(1, 'El ID del producto es requerido')
    .max(20, 'El ID del producto no puede exceder 20 caracteres')
    .regex(/^P\d{3}$/, 'El ID debe tener formato P### (ej: P001, P101)')
    .optional(),
  
  // Nombre del producto - requerido
  crcd7_nombredelproducto: z.string()
    .min(1, 'El nombre del producto es requerido')
    .max(100, 'El nombre no puede exceder 100 caracteres')
    .trim(),
  
  // Categoría del producto - requerida
  crcd7_categoria: z.string()
    .min(1, 'La categoría es requerida')
    .max(50, 'La categoría no puede exceder 50 caracteres')
    .trim(),
  
  // ID del proveedor - opcional
  proveedorId: z.string()
    .optional()
});

// Schema para actualizar un producto (PUT/PATCH) - campos opcionales
export const UpdateProductSchema = z.object({
  crcd7_idproductos: z.string()
    .min(1, 'El ID del producto es requerido')
    .max(20, 'El ID del producto no puede exceder 20 caracteres')
    .regex(/^P\d{3}$/, 'El ID debe tener formato P### (ej: P001, P101)')
    .optional(),
  
  crcd7_nombredelproducto: z.string()
    .min(1, 'El nombre del producto es requerido')
    .max(100, 'El nombre no puede exceder 100 caracteres')
    .trim()
    .optional(),
  
  crcd7_categoria: z.string()
    .min(1, 'La categoría es requerida')
    .max(50, 'La categoría no puede exceder 50 caracteres')
    .trim()
    .optional(),
    
  // ID del proveedor para actualización - opcional
  proveedorId: z.string()
    .optional()
}).refine(
  (data) => Object.keys(data).length > 0,
  'Al menos un campo debe ser proporcionado para actualizar'
);

// Schema para respuesta de Dataverse (incluye campos del sistema)
export const ProductResponseSchema = ProductDataverseSchema.extend({
  crcd7_productosid: z.string().uuid().optional(),
  createdon: z.string().datetime().optional(),
  modifiedon: z.string().datetime().optional(),
  '@odata.etag': z.string().optional(),
  // Datos del proveedor expandido
  crcd7_proveedor: z.object({
    crcd7_proveedoresid: z.string().uuid(),
    crcd7_nombredelproveedor: z.string(),
    crcd7_idprovedor: z.string(),
    crcd7_email: z.string().optional(),
    crcd7_telefono: z.string().optional(),
    crcd7_pais: z.string().optional()
  }).optional()
});

// Schema para query parameters
export const ProductQuerySchema = z.object({
  $select: z.string().optional(),
  $filter: z.string().optional(),
  $orderby: z.string().optional(),
  $top: z.coerce.number().min(1).max(5000).optional(),
  $skip: z.coerce.number().min(0).optional()
});

// Tipos TypeScript derivados de los schemas
export type ProductDataverse = z.infer<typeof ProductDataverseSchema>;
export type CreateProduct = z.infer<typeof CreateProductSchema>;
export type UpdateProduct = z.infer<typeof UpdateProductSchema>;
export type ProductResponse = z.infer<typeof ProductResponseSchema>;
export type ProductQuery = z.infer<typeof ProductQuerySchema>;
export type ProductCategory = string;

// Validadores de conveniencia
export const validateCreateProduct = (data: unknown): CreateProduct => {
  return CreateProductSchema.parse(data);
};

export const validateUpdateProduct = (data: unknown): UpdateProduct => {
  return UpdateProductSchema.parse(data);
};

export const validateProductQuery = (data: unknown): ProductQuery => {
  return ProductQuerySchema.parse(data);
};

// Mapeo entre nombres de API y nombres de Dataverse
export const FIELD_MAPPING = {
  id: 'crcd7_idproductos',
  name: 'crcd7_nombredelproducto',
  category: 'crcd7_categoria',
  proveedorId: '_crcd7_proveedor_value'
} as const;

// Función helper para convertir de API a Dataverse
export const mapApiToDataverse = (apiData: any): any => {
  const mapped: any = {
    crcd7_idproductos: apiData.id,
    crcd7_nombredelproducto: apiData.name,
    crcd7_categoria: apiData.category
  };
  
  // Si se proporciona proveedorId, lo mapeamos al campo lookup
  if (apiData.proveedorId) {
    mapped['crcd7_proveedor@odata.bind'] = `/crcd7_proveedoreses(${apiData.proveedorId})`;
  }
  
  return mapped;
};

// Función helper para convertir de Dataverse a API
export const mapDataverseToApi = (dataverseData: any) => {
  return {
    id: dataverseData.crcd7_productosid,
    productCode: dataverseData.crcd7_idproductos,
    name: dataverseData.crcd7_nombredelproducto,
    category: dataverseData.crcd7_categoria,
    proveedorId: dataverseData._crcd7_proveedores_value,
    proveedor: dataverseData.crcd7_proveedor ? {
      id: dataverseData.crcd7_proveedor.crcd7_proveedoresid,
      codigo: dataverseData.crcd7_proveedor.crcd7_idprovedor,
      nombre: dataverseData.crcd7_proveedor.crcd7_nombredelproveedor,
      email: dataverseData.crcd7_proveedor.crcd7_email,
      telefono: dataverseData.crcd7_proveedor.crcd7_telefono,
      pais: dataverseData.crcd7_proveedor.crcd7_pais
    } : null,
    createdOn: dataverseData.createdon,
    modifiedOn: dataverseData.modifiedon
  };
};