import * as productRepository from "../repository/products.repository";
import { Product } from "../repository/products.repository";
import { 
  validateCreateProduct, 
  validateUpdateProduct,
  CreateProduct,
  UpdateProduct,
  mapDataverseToApi,
  mapApiToDataverse
} from "../schema/product.schema";

// Servicio para obtener todos los productos
export const getProductsService = async (): Promise<Product[]> => {
  try {
    const products = await productRepository.getAllProducts();
    
    // Aquí puedes agregar lógica de negocio adicional
    // Por ejemplo: filtros, transformaciones, etc.
    
    return products;
  } catch (error: any) {
    throw new Error(`Service Error - Obtener productos: ${error.message}`);
  }
};

// Servicio para crear un producto
export const createProductService = async (productData: any): Promise<Product> => {
  try {
    // Validar datos con Zod
    const validatedData = validateCreateProduct(productData);
    
    // El repository se encarga de generar el ID automáticamente si no se proporciona
    const newProduct = await productRepository.createProduct(validatedData);
    return newProduct;
  } catch (error: any) {
    // Si es error de validación de Zod, formatear mejor el mensaje
    if (error.name === 'ZodError') {
      const formattedErrors = error.errors.map((err: any) => ({
        field: err.path.join('.'),
        message: err.message,
        code: err.code
      }));
      
      const validationError = new Error(JSON.stringify({
        success: false,
        message: "Errores de validación",
        errors: formattedErrors
      }));
      validationError.name = 'ValidationError';
      throw validationError;
    }
    
    throw new Error(`Service Error - Crear producto: ${error.message}`);
  }
};

// Servicio para actualizar un producto
export const updateProductService = async (id: string, productData: any): Promise<Product> => {
  try {
    if (!id) {
      throw new Error("El ID del producto es requerido");
    }

    // Validar datos con Zod
    const validatedData = validateUpdateProduct(productData);

    // Verificar si el producto existe antes de actualizar
    await productRepository.getProductById(id);
    
    const updatedProduct = await productRepository.updateProduct(id, validatedData);
    return updatedProduct;
  } catch (error: any) {
    throw new Error(`Service Error - Actualizar producto: ${error.message}`);
  }
};

// Servicio para eliminar un producto
export const deleteProductService = async (id: string): Promise<void> => {
  try {
    if (!id) {
      throw new Error("El ID del producto es requerido");
    }

    // Verificar si el producto existe antes de eliminar
    await productRepository.getProductById(id);
    
    await productRepository.deleteProduct(id);
  } catch (error: any) {
    throw new Error(`Service Error - Eliminar producto: ${error.message}`);
  }
};

// Servicio para obtener un producto por ID
export const getProductByIdService = async (id: string): Promise<Product> => {
  try {
    if (!id) {
      throw new Error("El ID del producto es requerido");
    }

    const product = await productRepository.getProductById(id);
    return product;
  } catch (error: any) {
    throw new Error(`Service Error - Obtener producto por ID: ${error.message}`);
  }
};