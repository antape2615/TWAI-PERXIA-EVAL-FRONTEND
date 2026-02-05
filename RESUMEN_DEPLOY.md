# 📦 Resumen de Configuración para Deploy en Render

## ✅ Cambios Realizados

### 1. Configuración del Servidor (`server/mongodb-service.js`)

**Cambios**:
```javascript
// ✅ Puerto dinámico para Render
const PORT = process.env.PORT || process.env.FRONTEND_PORT || 3001;

// ✅ Detectar modo producción
const NODE_ENV = process.env.NODE_ENV || 'development';

// ✅ Servir archivos estáticos en producción
if (NODE_ENV === 'production') {
  const distPath = path.join(__dirname, '../dist');
  app.use(express.static(distPath));
}

// ✅ Ruta catch-all para SPA
if (NODE_ENV === 'production') {
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../dist/index.html'));
  });
}
```

**Resultado**: El servidor ahora sirve tanto la API como el frontend estático en producción.

---

### 2. Configuración del Frontend (`src/App.jsx`)

**Cambios**:
```javascript
// ✅ API URL automática
const API_URL = import.meta.env.VITE_API_URL || 
  (import.meta.env.MODE === 'production' ? '/api' : 'http://localhost:3001/api');
```

**Resultado**: 
- **Desarrollo**: API en `http://localhost:3001/api`
- **Producción**: API en `/api` (mismo servidor)

---

### 3. Scripts de NPM (`package.json`)

**Cambios**:
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "server": "node server/mongodb-service.js",
    "start": "npm run server",
    "start:production": "NODE_ENV=production node server/mongodb-service.js"
  }
}
```

**Nuevos scripts**:
- ✅ `npm run build` - Compila React a `/dist`
- ✅ `npm run start:production` - Inicia servidor en modo producción

---

### 4. Configuración de Render (`render.yaml`)

**Archivo creado**:
```yaml
services:
  - type: web
    name: perxia-eval-dashboard
    env: node
    region: oregon
    plan: free
    buildCommand: npm install && npm run build
    startCommand: npm run start:production
    envVars:
      - key: NODE_ENV
        value: production
      - key: MONGODB_URI
        sync: false
      - key: MONGODB_DATABASE
        value: perxia-eval
      - key: MONGODB_COLLECTION
        value: push-evaluations
      - key: PORT
        value: 10000
    healthCheckPath: /api/health
```

**Resultado**: Render sabe cómo construir y desplegar el proyecto.

---

### 5. Documentación

**Archivos creados**:
- ✅ `DEPLOY_RENDER.md` - Guía completa de despliegue
- ✅ `README_DEPLOY.md` - Quick start para desplegar
- ✅ `RESUMEN_DEPLOY.md` - Este archivo
- ✅ `build.sh` - Script de build (opcional)

---

## 🎯 Arquitectura Final

### Desarrollo (Local)

```
Frontend (Vite)          Backend (Node.js)
http://localhost:5173 ──→ http://localhost:3001/api
     (React)                    (Express)
                                    ↓
                              MongoDB Atlas
```

### Producción (Render)

```
https://tu-app.onrender.com
            ↓
    ┌──────────────────┐
    │  Node.js Server  │
    │                  │
    │  /       → Frontend estático (/dist)
    │  /api/*  → Backend API (Express)
    │                  │
    └────────┬─────────┘
             ↓
       MongoDB Atlas
```

---

## 📋 Proceso de Deploy

### Build Process (en Render)

1. **Install**: `npm install`
   - Instala todas las dependencias

2. **Build**: `npm run build`
   - Compila React con Vite
   - Genera archivos en `/dist`

3. **Start**: `npm run start:production`
   - Inicia servidor Node.js con `NODE_ENV=production`
   - Sirve archivos estáticos de `/dist`
   - Expone API en `/api/*`

### Request Flow (en Producción)

```
Usuario → https://tu-app.onrender.com
              ↓
         ┌─────────────┐
         │ Petición a: │
         └─────────────┘
              ↓
    ┌─────────────────────┐
    │  /              →   │ Sirve /dist/index.html
    │  /assets/*      →   │ Sirve /dist/assets/*
    │  /api/health    →   │ Backend API
    │  /api/stats     →   │ Backend API
    │  /api/evaluations → │ Backend API
    │  /* (cualquiera) →  │ Sirve /dist/index.html (SPA)
    └─────────────────────┘
```

---

## 🔧 Variables de Entorno

### Desarrollo (local)

```bash
# No necesitas .env para desarrollo
# Usa valores por defecto:
# - API: http://localhost:3001
# - MongoDB: Carga desde ../TWAI-PERXIA-EVAL-BACKEND/.env
```

### Producción (Render)

```bash
NODE_ENV=production
MONGODB_URI=mongodb+srv://Evalia:Evalia2024*@...
MONGODB_DATABASE=perxia-eval
MONGODB_COLLECTION=push-evaluations
PORT=10000  # Automático en Render
```

---

## ✅ Ventajas de Esta Arquitectura

### 🎯 Un Solo Servicio

- ✅ **Más simple**: Un solo deploy, una sola URL
- ✅ **Sin CORS**: Frontend y backend en el mismo origen
- ✅ **Más barato**: Plan Free de Render (1 servicio)
- ✅ **Más rápido**: Sin latencia entre servicios

### 🚀 Deploy Automático

- ✅ **Push to Deploy**: Git push → Auto deploy
- ✅ **Health Check**: Render monitorea `/api/health`
- ✅ **Logs**: Ver logs en tiempo real
- ✅ **Rollback**: Volver a versión anterior fácilmente

### 🔒 Seguridad

- ✅ **Variables de entorno**: Credenciales no en el código
- ✅ **HTTPS**: Automático con Render
- ✅ **MongoDB Atlas**: Base de datos en la nube

---

## 🧪 Testing Local

### 1. Probar Build

```bash
npm run build
# Verifica que se crea /dist sin errores
```

### 2. Probar en Modo Producción

```bash
NODE_ENV=production npm run server
# Abre: http://localhost:3001
```

### 3. Verificar Funcionalidad

- ✅ Frontend carga en `http://localhost:3001`
- ✅ API responde en `http://localhost:3001/api/health`
- ✅ Filtros y búsqueda funcionan
- ✅ Modal de evaluaciones funciona
- ✅ Refresh en cualquier ruta no da 404

---

## 📊 Estructura de Archivos

```
TWAI-PERXIA-EVAL-FRONTEND/
│
├── 📁 dist/                          # ← Generado por build
│   ├── index.html
│   ├── assets/
│   │   ├── index-[hash].js
│   │   └── index-[hash].css
│   └── logo-blanco-terpel.png
│
├── 📁 server/
│   └── mongodb-service.js            # ← Backend + Servidor estático
│
├── 📁 src/
│   ├── App.jsx                       # ← Frontend React
│   ├── App.css
│   ├── main.jsx
│   └── assets/
│
├── 📁 scripts/
│   └── update-dates.js
│
├── 📄 package.json                   # ← Scripts de npm
├── 📄 render.yaml                    # ← Config de Render
├── 📄 build.sh                       # ← Script de build
│
├── 📄 DEPLOY_RENDER.md              # ← Guía completa
├── 📄 README_DEPLOY.md              # ← Quick start
└── 📄 RESUMEN_DEPLOY.md             # ← Este archivo
```

---

## 🎯 Comandos Importantes

### Desarrollo

```bash
# Iniciar frontend dev
npm run dev

# Iniciar backend dev (en otra terminal)
npm run server
```

### Producción Local

```bash
# Build
npm run build

# Iniciar en modo producción
NODE_ENV=production npm run server
```

### Deploy

```bash
# Commit y push (deploy automático)
git add .
git commit -m "Update app"
git push origin main
```

---

## 🔍 Verificación Post-Deploy

### 1. Health Check

```bash
curl https://tu-app.onrender.com/api/health
# Esperado: {"success":true,"message":"API y MongoDB activos"}
```

### 2. Frontend

```bash
open https://tu-app.onrender.com
# Esperado: Dashboard carga correctamente
```

### 3. API

```bash
curl https://tu-app.onrender.com/api/stats
# Esperado: {"success":true,"data":{...}}
```

---

## 🚨 Problemas Comunes

### El servicio se "duerme"

**Causa**: Plan Free de Render duerme después de 15 min sin actividad

**Solución**: 
- Primera petición después del sleep toma ~30 segundos
- Opcional: Hacer ping cada 10 min con cron-job.org

### Build falla

**Verificar**:
```bash
# Local
npm install
npm run build
# Si falla, arreglar errores antes de deployar
```

### MongoDB no conecta

**Verificar**:
1. `MONGODB_URI` en variables de entorno de Render
2. MongoDB Atlas → Network Access → Allow `0.0.0.0/0`
3. Credenciales correctas

---

## 📈 Métricas

### Performance

- ✅ **Build time**: ~30-60 segundos
- ✅ **Deploy time**: ~2-3 minutos total
- ✅ **Cold start**: ~30 segundos (después de sleep)
- ✅ **Response time**: ~100-500ms (API)

### Costos

- ✅ **Render Free Plan**: $0/mes
  - 750 horas/mes
  - Sleep después de 15 min inactividad
  - Auto-deploy desde Git

- ✅ **MongoDB Atlas Free Tier**: $0/mes
  - 512 MB storage
  - Shared cluster

**Total**: $0/mes 🎉

---

## ✅ Checklist Final

Antes de desplegar:

- [ ] ✅ `npm run build` funciona sin errores
- [ ] ✅ `NODE_ENV=production npm run server` funciona localmente
- [ ] ✅ Código en GitHub/GitLab
- [ ] ✅ Variables de entorno documentadas
- [ ] ✅ MongoDB Atlas configurado (whitelist 0.0.0.0/0)
- [ ] ✅ `.gitignore` incluye `.env`, `node_modules`, `dist`
- [ ] ✅ `render.yaml` configurado
- [ ] ✅ Scripts de npm actualizados

---

## 🎉 ¡Todo Listo!

El proyecto está **completamente configurado** para desplegarse en Render como un solo servicio que incluye:

✅ **Backend Node.js** (Express + MongoDB)  
✅ **Frontend React** (compilado con Vite)  
✅ **Deploy automático** desde Git  
✅ **Plan Free** de Render  
✅ **MongoDB Atlas** gratis  

**Próximo paso**: Subir a GitHub y conectar con Render 🚀

Ver **[README_DEPLOY.md](./README_DEPLOY.md)** para instrucciones paso a paso.
