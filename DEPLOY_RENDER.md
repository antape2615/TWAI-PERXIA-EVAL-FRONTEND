# 🚀 Guía de Despliegue en Render

## 📋 Resumen

Este proyecto se despliega como **un solo servicio** en Render que incluye:
- ✅ Backend Node.js con Express (API de MongoDB)
- ✅ Frontend React compilado (archivos estáticos)
- ✅ Conexión a MongoDB Atlas

---

## 🎯 Arquitectura del Despliegue

```
┌─────────────────────────────────────────┐
│         Render Web Service              │
│  (Un solo servicio en el plan Free)     │
├─────────────────────────────────────────┤
│                                          │
│  📦 Backend (Node.js + Express)         │
│     ├─ Rutas API: /api/*                │
│     ├─ Archivos estáticos: /dist/*      │
│     └─ SPA Fallback: /* → index.html    │
│                                          │
│  🌐 Frontend (React compilado)          │
│     └─ Archivos en /dist                │
│                                          │
│  🗄️  MongoDB Atlas (externo)            │
│     └─ Conexión vía MONGODB_URI         │
│                                          │
└─────────────────────────────────────────┘
```

---

## 📝 Pasos para Desplegar en Render

### 1️⃣ Preparar el Repositorio Git

```bash
cd /Users/angietatianapena/Perxia-Suite/TWAI-PERXIA-EVAL-FRONTEND

# Inicializar git si no está inicializado
git init

# Añadir todos los archivos
git add .

# Hacer commit
git commit -m "Deploy: Configuración inicial para Render"

# Crear repositorio en GitHub/GitLab
# Subir el código
git remote add origin <TU_REPO_URL>
git branch -M main
git push -u origin main
```

### 2️⃣ Crear Servicio en Render

1. **Ir a [render.com](https://render.com)** y crear cuenta / iniciar sesión

2. **Crear nuevo Web Service**:
   - Click en "New +" → "Web Service"
   - Conectar tu repositorio de GitHub/GitLab
   - Seleccionar el repositorio `TWAI-PERXIA-EVAL-FRONTEND`

3. **Configurar el servicio**:

| Campo | Valor |
|-------|-------|
| **Name** | `perxia-eval-dashboard` |
| **Region** | Oregon (US West) |
| **Branch** | `main` |
| **Root Directory** | (dejar vacío) |
| **Runtime** | Node |
| **Build Command** | `npm install && npm run build` |
| **Start Command** | `npm run start:production` |
| **Plan** | Free |

4. **Añadir Variables de Entorno**:

Click en "Advanced" → "Add Environment Variable"

| Variable | Valor | Descripción |
|----------|-------|-------------|
| `NODE_ENV` | `production` | Modo de producción |
| `MONGODB_URI` | `mongodb+srv://Evalia:Evalia2024*@evalia.pjj2kzb.mongodb.net/?retryWrites=true&w=majority&appName=EVALIA` | URI de MongoDB Atlas |
| `MONGODB_DATABASE` | `perxia-eval` | Nombre de la base de datos |
| `MONGODB_COLLECTION` | `push-evaluations` | Nombre de la colección |
| `PORT` | `10000` | Puerto (automático en Render) |

5. **Crear el servicio**:
   - Click en "Create Web Service"
   - Render comenzará a construir y desplegar automáticamente

---

## 🔧 Configuración de Archivos

### `render.yaml`

Este archivo le dice a Render cómo construir y desplegar:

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
        sync: false  # Se configura manualmente en Render
      - key: MONGODB_DATABASE
        value: perxia-eval
      - key: MONGODB_COLLECTION
        value: push-evaluations
      - key: PORT
        value: 10000
    healthCheckPath: /api/health
```

### `package.json` - Scripts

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

### `server/mongodb-service.js` - Servir archivos estáticos

```javascript
// Servir archivos estáticos del frontend en producción
if (NODE_ENV === 'production') {
  const distPath = path.join(__dirname, '../dist');
  app.use(express.static(distPath));
}

// ... (rutas API) ...

// Ruta catch-all para SPA
if (NODE_ENV === 'production') {
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../dist/index.html'));
  });
}
```

### `src/App.jsx` - API URL

```javascript
// En producción, la API está en el mismo servidor
const API_URL = import.meta.env.VITE_API_URL || 
  (import.meta.env.MODE === 'production' ? '/api' : 'http://localhost:3001/api');
```

---

## 🔍 Proceso de Build

### 1. Build Command: `npm install && npm run build`

```bash
# 1. Instalar dependencias
npm install

# 2. Compilar React con Vite
npm run build
# → Genera archivos en /dist
```

### 2. Start Command: `npm run start:production`

```bash
# Ejecuta: NODE_ENV=production node server/mongodb-service.js

# El servidor:
# 1. Lee NODE_ENV=production
# 2. Sirve archivos estáticos de /dist
# 3. Expone rutas API en /api/*
# 4. Redirige todas las rutas no-API a /dist/index.html (SPA)
```

---

## 📊 Rutas del Servidor

### Rutas API (Backend)

| Ruta | Método | Descripción |
|------|--------|-------------|
| `/api/health` | GET | Health check |
| `/api/stats` | GET | Estadísticas |
| `/api/evaluations` | GET | Lista de evaluaciones |
| `/api/evaluations/:id` | GET | Evaluación individual |
| `/api/evaluations/:id` | DELETE | Eliminar evaluación |

### Rutas Frontend (Archivos Estáticos)

| Ruta | Respuesta |
|------|-----------|
| `/` | `dist/index.html` |
| `/assets/*` | Archivos estáticos (JS, CSS, imágenes) |
| Cualquier otra ruta | `dist/index.html` (SPA routing) |

---

## 🧪 Probar Localmente en Modo Producción

### Simular el ambiente de Render:

```bash
# 1. Build del frontend
npm run build

# 2. Iniciar servidor en modo producción
NODE_ENV=production npm run server

# 3. Abrir en navegador
open http://localhost:3001
```

### Verificar:

- ✅ El servidor sirve el frontend en `/`
- ✅ Las rutas API funcionan en `/api/*`
- ✅ El routing del SPA funciona (ej: refresh en `/` no da 404)
- ✅ Los assets se cargan correctamente

---

## 🔍 Monitoreo y Logs

### Ver logs en Render:

1. Ir a tu servicio en Render Dashboard
2. Click en la pestaña "Logs"
3. Ver logs en tiempo real:

```
🔥 Perxia Code Evaluator - Servicio MongoDB
🚀 Servidor corriendo en: http://0.0.0.0:10000
📁 Sirviendo archivos estáticos desde: /opt/render/project/src/dist
🔌 Conectando a MongoDB...
✅ Conectado a MongoDB exitosamente
📊 Database: perxia-eval
📦 Collection: push-evaluations
```

### Health Check:

Render automáticamente chequea `/api/health` cada 30 segundos:

```bash
curl https://tu-app.onrender.com/api/health
# Respuesta esperada:
# {"success":true,"message":"API y MongoDB activos","timestamp":"..."}
```

---

## 🚨 Solución de Problemas

### ❌ Error: "Application failed to respond"

**Causa**: El servidor no está escuchando en el puerto correcto

**Solución**: Asegurarse de usar `process.env.PORT`:

```javascript
const PORT = process.env.PORT || 3001;
```

### ❌ Error: "Cannot GET /"

**Causa**: No se están sirviendo los archivos estáticos

**Solución**: Verificar que:
1. `npm run build` se ejecutó correctamente
2. La carpeta `/dist` existe
3. El servidor tiene la lógica para servir estáticos:

```javascript
if (NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../dist')));
}
```

### ❌ Error: "404 Not Found" en rutas de React Router

**Causa**: Falta la ruta catch-all

**Solución**: Añadir al final del archivo (después de rutas API):

```javascript
if (NODE_ENV === 'production') {
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../dist/index.html'));
  });
}
```

### ❌ Error: "MongoServerSelectionError"

**Causa**: No puede conectar a MongoDB

**Solución**: Verificar variables de entorno en Render:
- `MONGODB_URI` debe estar configurado
- La URI debe ser válida
- La IP de Render debe estar en la whitelist de MongoDB Atlas

### ❌ Error: "API calls failing with CORS"

**Causa**: En producción, no deberían haber problemas de CORS porque frontend y backend están en el mismo origen

**Solución**: Si persiste, verificar:
```javascript
app.use(cors());  // Debe estar antes de las rutas
```

---

## 🔒 Seguridad

### Variables de Entorno Sensibles

⚠️ **NUNCA** hacer commit de:
- `.env` con credenciales reales
- `MONGODB_URI` con contraseñas

✅ **Siempre**:
- Configurar variables en Render Dashboard
- Usar `.env.example` para documentar variables necesarias
- Añadir `.env` al `.gitignore`

### MongoDB Atlas IP Whitelist

Render usa IPs dinámicas. Opciones:

1. **Whitelist 0.0.0.0/0** (permitir todas las IPs)
   - En MongoDB Atlas → Network Access → Add IP → "Allow access from anywhere"

2. **Usar MongoDB Atlas con autenticación fuerte**
   - Usuario y contraseña robustos
   - Limitar permisos del usuario

---

## 📊 Plan Free de Render

### Limitaciones:

- ✅ **Gratis para siempre**
- ⏱️ **Se duerme después de 15 minutos de inactividad**
  - Primera petición después del sleep: ~30 segundos
- 💾 **750 horas/mes** de uptime
- 🌐 **URL personalizada**: `tu-app.onrender.com`
- 🔄 **Auto-deploy** desde Git

### Evitar el Sleep (Opcional):

Crear un servicio externo que haga ping cada 10 minutos:

```bash
# Usar cron-job.org o similar
curl https://tu-app.onrender.com/api/health
```

---

## 🔄 Actualizar el Despliegue

### Deploy Manual:

1. Hacer cambios en el código
2. Commit y push a GitHub:
```bash
git add .
git commit -m "Update: descripción del cambio"
git push origin main
```
3. Render automáticamente detecta el push y redespliega

### Deploy Manual desde Render:

1. Ir al Dashboard de Render
2. Click en "Manual Deploy" → "Deploy latest commit"

---

## 🎯 URLs Finales

Una vez desplegado:

| Servicio | URL |
|----------|-----|
| **Frontend** | `https://perxia-eval-dashboard.onrender.com` |
| **API Health** | `https://perxia-eval-dashboard.onrender.com/api/health` |
| **API Stats** | `https://perxia-eval-dashboard.onrender.com/api/stats` |
| **API Evaluations** | `https://perxia-eval-dashboard.onrender.com/api/evaluations` |

---

## ✅ Checklist de Despliegue

Antes de desplegar, verificar:

- [ ] `npm run build` funciona sin errores
- [ ] `NODE_ENV=production npm run server` funciona localmente
- [ ] Frontend se ve correctamente en `http://localhost:3001`
- [ ] API responde en `http://localhost:3001/api/health`
- [ ] `.gitignore` incluye `node_modules`, `dist`, `.env`
- [ ] Variables de entorno documentadas en `README.md`
- [ ] MongoDB Atlas permite conexiones desde 0.0.0.0/0
- [ ] Credenciales de MongoDB Atlas son correctas

---

## 📝 Estructura Final del Proyecto

```
TWAI-PERXIA-EVAL-FRONTEND/
├── dist/                      # ← Generado por npm run build
│   ├── index.html
│   ├── assets/
│   └── ...
├── server/
│   └── mongodb-service.js     # ← Sirve API + estáticos
├── src/
│   ├── App.jsx               # ← API_URL detecta producción
│   ├── App.css
│   └── assets/
├── scripts/
│   └── update-dates.js
├── public/
├── package.json              # ← Scripts: build, start:production
├── render.yaml               # ← Configuración de Render
├── build.sh                  # ← Script de build
├── .gitignore
└── DEPLOY_RENDER.md          # ← Esta documentación
```

---

## 🎉 Resumen

✅ **Un solo servicio en Render**
✅ **Backend sirve API + Frontend**
✅ **MongoDB Atlas como base de datos**
✅ **Plan Free de Render**
✅ **Auto-deploy desde Git**
✅ **Health check automático**

**¡Listo para desplegar en Render con un solo servicio!** 🚀
