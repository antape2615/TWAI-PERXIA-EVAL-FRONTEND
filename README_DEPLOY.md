# 🚀 Despliegue Rápido en Render

## ⚡ Quick Start

### 1️⃣ Subir a GitHub

```bash
# Si no tienes repositorio
git init
git add .
git commit -m "Initial commit for Render deployment"

# Crear repo en GitHub y ejecutar:
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
git branch -M main
git push -u origin main
```

### 2️⃣ Conectar a Render

1. Ve a [render.com](https://render.com) y crea una cuenta
2. Click en **"New +"** → **"Web Service"**
3. Conecta tu cuenta de GitHub
4. Selecciona el repositorio

### 3️⃣ Configurar el Servicio

**Settings básicos:**
- **Name**: `perxia-eval-dashboard`
- **Region**: Oregon (US West)
- **Branch**: `main`
- **Runtime**: Node
- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm run start:production`
- **Plan**: Free

**Variables de entorno (Environment):**

Click en "Advanced" y añade:

```
NODE_ENV=production
MONGODB_URI=mongodb+srv://Evalia:Evalia2024*@evalia.pjj2kzb.mongodb.net/?retryWrites=true&w=majority&appName=EVALIA
MONGODB_DATABASE=perxia-eval
MONGODB_COLLECTION=push-evaluations
```

### 4️⃣ Desplegar

Click en **"Create Web Service"** y espera 2-3 minutos.

Tu app estará disponible en: `https://perxia-eval-dashboard.onrender.com`

---

## 🔍 Verificar Despliegue

Prueba estos endpoints:

```bash
# Health check
curl https://tu-app.onrender.com/api/health

# Estadísticas
curl https://tu-app.onrender.com/api/stats

# Frontend
open https://tu-app.onrender.com
```

---

## 📊 Arquitectura

**Un solo servicio que incluye:**
- ✅ Backend Node.js (API en `/api/*`)
- ✅ Frontend React (archivos estáticos)
- ✅ Conexión a MongoDB Atlas

```
┌─────────────────────────┐
│   Render Web Service    │
│  ┌──────────────────┐   │
│  │  Node.js Server  │   │
│  │  ├─ API: /api/*  │   │
│  │  └─ Static: /    │   │
│  └──────────────────┘   │
│           ↓             │
│  ┌──────────────────┐   │
│  │  MongoDB Atlas   │   │
│  └──────────────────┘   │
└─────────────────────────┘
```

---

## 🔄 Actualizar

Cada vez que hagas push a `main`, Render redespliega automáticamente:

```bash
git add .
git commit -m "Update: descripción del cambio"
git push origin main
```

---

## 📋 Comandos Útiles

```bash
# Build local
npm run build

# Probar en modo producción localmente
NODE_ENV=production npm run server

# Ver el build
ls -la dist/
```

---

## 🆘 Solución de Problemas

### El servicio no inicia

**Verificar en Render Logs:**
- El build debe mostrar: `✓ built in XXXms`
- El start debe mostrar: `🚀 Servidor corriendo en: http://0.0.0.0:10000`

### MongoDB no conecta

**Verificar:**
1. `MONGODB_URI` está configurado en Render
2. MongoDB Atlas permite IPs: `0.0.0.0/0`
3. Las credenciales son correctas

### Frontend muestra 404

**Verificar:**
- `npm run build` se ejecutó sin errores
- La carpeta `/dist` existe en el deploy
- El servidor tiene la ruta catch-all configurada

---

## 📖 Documentación Completa

Para más detalles, ver: **[DEPLOY_RENDER.md](./DEPLOY_RENDER.md)**

---

## ✅ Checklist Pre-Deploy

- [ ] `npm run build` funciona sin errores
- [ ] Código subido a GitHub
- [ ] Variables de entorno documentadas
- [ ] MongoDB Atlas configurado
- [ ] `.gitignore` incluye `.env`

---

**¡Listo para desplegar!** 🎉
