import { Request, Response } from "express";
import * as productService from "../services/product.services";

// GET - Obtener todos los productos
export const getProducts = async (req: Request, res: Response) => {
  try {
    const products = await productService.getProductsService();
    res.json({
      success: true,
      data: products,
      message: "Productos obtenidos correctamente"
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
      message: "Error al obtener productos"
    });
  }
};

// POST - Crear un nuevo producto
export const createProduct = async (req: Request, res: Response) => {
  try {
    const productData = req.body;
    console.log('Datos recibidos para crear producto:', productData);
    const newProduct = await productService.createProductService(productData);
    res.status(201).json({
      success: true,
      data: newProduct,
      message: "Producto creado correctamente"
    });
  } catch (error: any) {
    console.error('Error en createProduct controller:', error.message);
    
    // Si es error de validación, devolver el JSON parseado
    if (error.name === 'ValidationError') {
      try {
        const errorResponse = JSON.parse(error.message);
        return res.status(400).json(errorResponse);
      } catch (parseError) {
        // Si no se puede parsear, usar formato estándar
      }
    }
    
    res.status(400).json({
      success: false,
      error: error.message,
      message: "Error al crear producto"
    });
  }
};

// PUT - Actualizar un producto
export const updateProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const productData = req.body;
    const updatedProduct = await productService.updateProductService(id, productData);
    res.json({
      success: true,
      data: updatedProduct,
      message: "Producto actualizado correctamente"
    });
  } catch (error: any) {
    const statusCode = error.message.includes('no encontrado') ? 404 : 400;
    res.status(statusCode).json({
      success: false,
      error: error.message,
      message: "Error al actualizar producto"
    });
  }
};

// DELETE - Eliminar un producto
export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await productService.deleteProductService(id);
    res.json({
      success: true,
      message: "Producto eliminado correctamente"
    });
  } catch (error: any) {
    const statusCode = error.message.includes('no encontrado') ? 404 : 400;
    res.status(statusCode).json({
      success: false,
      error: error.message,
      message: "Error al eliminar producto"
    });
  }
};

// GET - Obtener un producto por ID
export const getProductById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const product = await productService.getProductByIdService(id);
    res.json({
      success: true,
      data: product,
      message: "Producto obtenido correctamente"
    });
  } catch (error: any) {
    const statusCode = error.message.includes('no encontrado') ? 404 : 400;
    res.status(statusCode).json({
      success: false,
      error: error.message,
      message: "Error al obtener producto"
    });
  }
};