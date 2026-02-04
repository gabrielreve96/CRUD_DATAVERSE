import { getAccessToken } from "../services/aut.services";
import { Request, Response, NextFunction } from "express";
import { config } from "../config";

// Extender Request para incluir el token
declare global {
  namespace Express {
    interface Request {
      accessToken?: string;
    }
  }
}

export async function authMiddleware(req: Request, res: Response, next: NextFunction) {
  try {
    // Verificar si tenemos las configuraciones necesarias
    if (!config.CLIENT_ID || !config.CLIENT_SECRET || !config.TENANT_ID) {
      return res.status(500).json({
        success: false,
        error: "CONFIGURATION ERROR",
        message: "Faltan credenciales de autenticación en las variables de entorno"
      });
    }

    // Obtener token de acceso
    const token = await getAccessToken();
    
    // Adjuntar token al request para uso posterior si es necesario
    req.accessToken = token;
    
    next();
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: "AUTH ERROR",
      message: "Error al obtener token de autenticación",
      details: error.message
    });
  }
}

