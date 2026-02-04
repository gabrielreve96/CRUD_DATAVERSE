# API CRUD DATAVERSE

API REST para operaciones CRUD con Microsoft Dataverse, desarrollada en Node.js con TypeScript y Express.

## 🚀 Características

- ✅ CRUD completo de productos en Dataverse
- ✅ Autenticación OAuth2 con Azure AD
- ✅ Validación de datos con Zod
- ✅ Generación automática de IDs
- ✅ Arquitectura limpia (Controller → Service → Repository)
- ✅ Manejo robusto de errores
- ✅ TypeScript para type safety

## 📋 Requisitos previos

- Node.js v16+
- npm
- Cuenta de Microsoft Dataverse
- Aplicación registrada en Azure AD

## ⚙️ Configuración

### 1. Clonar el repositorio
```bash
git clone <url-del-repositorio>
cd CRUD_DATAVERSE
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
```bash
# Copiar el archivo de ejemplo
cp .env.example .env

# Editar .env con tus credenciales reales
```

### 4. Variables de entorno requeridas
```env
PORT=3001
NODE_ENV=development
JWT_SECRET=tu_secreto_jwt_aqui

# Azure AD / Dataverse
TENANT_ID=tu-tenant-id
CLIENT_ID=tu-client-id  
CLIENT_SECRET=tu-client-secret
DATAVERSE_URL=https://tuorg.crm.dynamics.com
WEBAPI_URL=https://tuorg.api.crm.dynamics.com/api/data/v9.2
ENTITY_SET=nombre_de_tu_tabla
```

## 🏃‍♂️ Ejecutar

### Desarrollo
```bash
npm run dev
```

### Producción
```bash
npm run build
npm start
```

## 📱 Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/productos` | Obtener todos los productos |
| GET | `/api/productos/:id` | Obtener producto por ID |
| POST | `/api/productos` | Crear producto |
| PUT | `/api/productos/:id` | Actualizar producto |
| DELETE | `/api/productos/:id` | Eliminar producto |

## 📝 Ejemplo de uso

### Crear producto (ID automático)
```bash
POST http://localhost:3001/api/productos
Content-Type: application/json

{
  "crcd7_nombredelproducto": "Mi Producto",
  "crcd7_categoria": "Electronica"
}
```

## 🏗️ Arquitectura

```
src/
├── config.ts              # Configuración centralizada
├── index.ts               # Servidor principal
├── controller/             # Controladores HTTP
├── middleware/             # Middlewares (auth, validación)
├── repository/             # Acceso a datos Dataverse
├── router/                 # Definición de rutas
├── schema/                 # Esquemas de validación Zod
└── services/              # Lógica de negocio
```

## 🔒 Seguridad

- ✅ Variables de entorno protegidas
- ✅ Autenticación OAuth2
- ✅ Validación de entrada con Zod
- ✅ Manejo seguro de tokens

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

## ⚠️ Importante

- **NUNCA** subas el archivo `.env` al repositorio
- Usa `.env.example` como plantilla
- Mantén tus credenciales seguras