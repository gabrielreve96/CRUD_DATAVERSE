# Ejemplos de uso de la API

## Crear un producto (ID automático - RECOMENDADO)

```bash
POST http://localhost:3001/api/productos
Content-Type: application/json

{
  "crcd7_nombredelproducto": "Sample Account",
  "crcd7_categoria": "Electronica"
}
```

## Crear un producto (ID manual - OPCIONAL)

```bash
POST http://localhost:3001/api/productos
Content-Type: application/json

{
  "crcd7_idproductos": "P101",
  "crcd7_nombredelproducto": "Sample Account",
  "crcd7_categoria": "Electronica"
}
```

## Obtener todos los productos

```bash
GET http://localhost:3001/api/productos
```

## Obtener un producto por ID

```bash
GET http://localhost:3001/api/productos/{id_dataverse}
```

## Actualizar un producto

```bash
PUT http://localhost:3001/api/productos/{id_dataverse}
Content-Type: application/json

{
  "crcd7_idproductos": "P101",
  "crcd7_nombredelproducto": "Producto actualizado",
  "crcd7_categoria": "Nueva categoría"
}
```

## Eliminar un producto

```bash
DELETE http://localhost:3001/api/productos/{id_dataverse}
```

## Validaciones

### Campo crcd7_idproductos
- **OPCIONAL**: Se genera automáticamente si no se proporciona
- **Formato si se proporciona**: P### (ejemplo: P001, P101, P999)
- **Generación automática**: Busca el último ID y genera el siguiente (P001, P002, P003...)
- **Longitud**: máximo 20 caracteres

### Campo crcd7_nombredelproducto
- **Requerido**: sí
- **Longitud**: 1-100 caracteres
- **Ejemplo**: "Sample Account", "Producto de prueba"

### Campo crcd7_categoria
- **Requerido**: sí
- **Tipo**: texto libre
- **Longitud**: 1-50 caracteres
- **Ejemplos**: "Electronica", "Ferretería", "Limpieza", etc.

## Funcionamiento del ID automático

1. **Primer producto**: Si no hay productos, se asigna `P001`
2. **Productos existentes**: Se consulta el último ID (ej: P015) y se genera el siguiente (P016)
3. **Ordenamiento**: Se ordena por `crcd7_idproductos desc` para obtener el último ID
4. **Formato garantizado**: Siempre mantiene el formato P### con 3 dígitos

## Respuestas de error

### Error de validación (400)
```json
{
  "success": false,
  "message": "Errores de validación",
  "errors": [
    {
      "field": "crcd7_idproductos",
      "message": "El ID debe tener formato P### (ej: P001)",
      "code": "invalid_string"
    }
  ]
}
```

### Error de autenticación (500)
```json
{
  "success": false,
  "error": "AUTH ERROR",
  "message": "Error al obtener token de autenticación"
}
```