# 🏗️ Arquitectura - Conexión Directa a MongoDB

## 📋 Descripción General

Este frontend **se conecta DIRECTAMENTE a MongoDB** para obtener las calificaciones de código. No utiliza el backend API del proyecto TWAI-PERXIA-EVAL-BACKEND como intermediario.

## 🔄 Arquitectura del Sistema

```
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND                             │
│  ┌──────────────────────────────────────────────────┐  │
│  │                                                   │  │
│  │    React Dashboard (Puerto 5173/5174)           │  │
│  │    - UI con tema rojo y amarillo                │  │
│  │    - Visualización de datos                      │  │
│  │    - Filtros y paginación                       │  │
│  │                                                   │  │
│  └───────────────────┬──────────────────────────────┘  │
│                      │ HTTP Requests                    │
│                      ↓                                   │
│  ┌──────────────────────────────────────────────────┐  │
│  │                                                   │  │
│  │   Servicio MongoDB (Puerto 3001)                │  │
│  │   server/mongodb-service.js                      │  │
│  │   - API REST mínima                              │  │
│  │   - Conexión directa a MongoDB                  │  │
│  │   - Endpoints: /api/stats, /api/evaluations     │  │
│  │                                                   │  │
│  └───────────────────┬──────────────────────────────┘  │
└────────────────────┬─┴──────────────────────────────────┘
                     │ MongoDB Driver
                     ↓
        ┌────────────────────────────┐
        │                            │
        │     MongoDB Database       │
        │                            │
        │  - Database: perxiaEval    │
        │  - Collection: pushEval... │
        │  - Documentos: evaluaciones│
        │                            │
        └────────────────────────────┘
             (Local o Atlas)
```

## 🔑 Componentes Clave

### 1. React Dashboard (Frontend Web)
- **Ubicación**: `/src/App.jsx`
- **Puerto**: 5173 (o 5174 si está ocupado)
- **Función**: Interfaz visual para el usuario
- **Tecnología**: React 19 + Vite

### 2. Servicio MongoDB (Servidor Interno)
- **Ubicación**: `/server/mongodb-service.js`
- **Puerto**: 3001
- **Función**: Conectar directamente a MongoDB y exponer datos vía API REST
- **Tecnología**: Express + MongoDB Driver

### 3. MongoDB
- **Tipo**: Local o MongoDB Atlas
- **Database**: `perxiaEval`
- **Collection**: `pushEvaluations`
- **Función**: Almacenamiento de evaluaciones

## 🔌 Flujo de Datos

### 1. Inicio del Sistema

```bash
# Terminal 1: Iniciar servicio MongoDB
npm run server
→ Lee configuración de MongoDB
→ Conecta a la base de datos
→ Inicia servidor Express en puerto 3001

# Terminal 2: Iniciar interfaz web
npm run dev
→ Inicia Vite dev server
→ Abre interfaz React en puerto 5173
```

### 2. Consulta de Datos

```
Usuario → React Dashboard → Fetch API → Servicio MongoDB → MongoDB
                                ↓
                        Datos en JSON
                                ↓
                          Renderiza UI
```

### 3. Ejemplo de Request

```javascript
// En React (App.jsx)
fetch('http://localhost:3001/api/stats')
  .then(res => res.json())
  .then(data => {
    // data = { total, passed, failed, avgScore, ... }
  });

// Servicio MongoDB procesa
const stats = await collection.find().toArray();
// Calcula estadísticas
// Retorna JSON
```

## 📡 Endpoints Disponibles

### GET `/api/health`
**Propósito**: Verificar que el servicio esté activo y conectado a MongoDB

**Response**:
```json
{
  "success": true,
  "message": "Servicio MongoDB activo",
  "mongodb": {
    "connected": true,
    "database": "perxiaEval",
    "collection": "pushEvaluations",
    "documents": 156
  },
  "timestamp": "2026-02-05T18:55:12.456Z"
}
```

### GET `/api/stats`
**Propósito**: Obtener estadísticas generales

**Response**:
```json
{
  "success": true,
  "data": {
    "total": 156,
    "passed": 124,
    "failed": 32,
    "passRate": 79.48,
    "avgScore": 82.5,
    "recentEvaluations": [...],
    "branchStats": {
      "main": { "total": 89, "passed": 75, "avgScore": 85.2 }
    }
  }
}
```

### GET `/api/evaluations?page=1&limit=10`
**Propósito**: Listar evaluaciones con paginación

**Query Params**:
- `page` - Número de página (default: 1)
- `limit` - Elementos por página (default: 20)
- `passed` - Filtrar por estado (true/false)
- `branch` - Filtrar por rama
- `minScore` - Score mínimo
- `maxScore` - Score máximo

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "finalScore": 85.5,
      "passed": true,
      "analysis": { "branch": "main", "filesChanged": 12 },
      "metrics": { ... },
      "createdAt": "2026-02-05T14:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 156,
    "pages": 16
  }
}
```

### GET `/api/evaluations/:id`
**Propósito**: Obtener detalles de una evaluación específica

**Response**:
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "finalScore": 85.5,
    "passed": true,
    "analysis": { ... },
    "metrics": { ... },
    "recommendations": [...],
    "htmlReport": "..."
  }
}
```

## ⚙️ Configuración

### Lectura Automática de Configuración

El servicio MongoDB busca la configuración en este orden:

1. **Backend .env.perxia-eval** (prioritario)
   ```
   ../TWAI-PERXIA-EVAL-BACKEND/.env.perxia-eval
   ```

2. **Backend .env** (alternativa)
   ```
   ../TWAI-PERXIA-EVAL-BACKEND/.env
   ```

3. **Frontend .env** (local)
   ```
   ./.env
   ```

4. **Variables de entorno del sistema** (última opción)

### Crear Configuración Local (Opcional)

Si quieres usar una configuración diferente al backend, crea `.env`:

```env
# MongoDB (local)
MONGODB_URI=mongodb://localhost:27017/perxia-eval
MONGODB_DATABASE=perxia-eval
MONGODB_COLLECTION=push-evaluations

# O MongoDB Atlas (cloud)
MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/
MONGODB_DATABASE=perxiaEval
MONGODB_COLLECTION=pushEvaluations

# Puerto del servicio
FRONTEND_PORT=3001
```

## 🔒 Seguridad

### ¿Por qué un servidor intermedio?

Los navegadores **NO PUEDEN** conectarse directamente a MongoDB por seguridad:
- MongoDB usa protocolo TCP, no HTTP
- No hay CORS en MongoDB
- Exposición de credenciales en el cliente

Por eso creamos un **servidor mínimo** (`mongodb-service.js`) que:
- ✅ Se ejecuta en Node.js (puede conectar a MongoDB)
- ✅ Expone una API REST simple
- ✅ Las credenciales de MongoDB quedan en el servidor
- ✅ El navegador solo ve HTTP requests

### Consideraciones de Seguridad

1. **No incluir .env en git**
   ```bash
   # Ya está en .gitignore
   .env
   .env.local
   ```

2. **Usar variables de entorno en producción**
   - No hardcodear credenciales
   - Usar servicios de secrets management

3. **CORS está habilitado**
   - Solo para desarrollo local
   - En producción, limitar a dominios específicos

## 🚀 Comandos Importantes

### Desarrollo Local
```bash
# Iniciar todo con un comando
./start.sh

# O manualmente:
npm run server    # Servicio MongoDB (puerto 3001)
npm run dev       # Interfaz React (puerto 5173)
```

### Verificar Conexión
```bash
# Health check
curl http://localhost:3001/api/health

# Ver estadísticas
curl http://localhost:3001/api/stats

# Listar evaluaciones
curl http://localhost:3001/api/evaluations
```

### Logs y Debugging
```bash
# Ver logs del servicio MongoDB
cat mongodb-service.log

# Ver logs de Vite
# (aparecen en la terminal donde ejecutaste npm run dev)
```

## 🔧 Troubleshooting

### Error: Cannot connect to MongoDB

**Causa**: MongoDB no está corriendo o credenciales incorrectas

**Solución**:
```bash
# Verificar que MongoDB esté corriendo
# macOS:
brew services list | grep mongodb

# Si no está corriendo:
brew services start mongodb-community

# Verificar credenciales en .env
cat ../TWAI-PERXIA-EVAL-BACKEND/.env
```

### Error: EADDRINUSE (puerto ocupado)

**Causa**: Puerto 3001 o 5173 ya está en uso

**Solución**:
```bash
# Matar procesos en puertos
lsof -ti:3001 | xargs kill -9
lsof -ti:5173 | xargs kill -9
```

### Error: Cannot GET /api/...

**Causa**: El servicio MongoDB no está corriendo

**Solución**:
```bash
# Iniciar el servicio
npm run server

# Verificar que esté corriendo
curl http://localhost:3001/api/health
```

## 📊 Ventajas de esta Arquitectura

### ✅ Ventajas

1. **Independiente del backend**: No necesita que el backend API esté corriendo
2. **Conexión directa**: Menos latencia al consultar datos
3. **Configuración compartida**: Usa la misma config del backend
4. **Mínimo overhead**: Solo el código necesario para consultar MongoDB
5. **Fácil de desplegar**: Todo en un solo proyecto

### ⚠️ Consideraciones

1. **Duplicación de lógica**: Si el backend cambia la estructura de datos, hay que actualizar ambos
2. **Dos procesos**: Requiere correr el servicio MongoDB + interfaz web
3. **Seguridad**: El servicio MongoDB debe estar protegido en producción

## 🎯 Resumen

```
┌────────────────────────────────────────┐
│  FRONTEND (este proyecto)              │
│                                        │
│  React UI ──→ Servicio MongoDB ──→ 📊 │
│  (Puerto       (Puerto              DB │
│   5173)         3001)                  │
│                                        │
│  ✅ Conexión directa a MongoDB        │
│  ✅ No depende del backend API        │
│  ✅ Lee configuración del backend     │
└────────────────────────────────────────┘
```

---

**¿Dudas?** Consulta:
- `QUICKSTART.md` - Inicio rápido
- `INSTRUCCIONES.md` - Guía completa
- `README.md` - Documentación técnica
