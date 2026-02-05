# 🔥 LÉEME PRIMERO - Frontend Perxia Code Evaluator

## ✅ ¡Proyecto Completado!

Se ha creado un **dashboard frontend moderno con colores rojo y amarillo** que se conecta **DIRECTAMENTE a MongoDB** para revisar las calificaciones de código.

---

## 🎯 Lo Más Importante

### El frontend se conecta DIRECTAMENTE a MongoDB
- ❌ NO necesita el backend API del proyecto principal
- ✅ SI necesita MongoDB (local o Atlas)
- ✅ Tiene su propio servicio Node.js que consulta MongoDB

### Colores del Dashboard
- 🔴 **Rojo** - Color primario (header, botones, rechazadas)
- 🟡 **Amarillo** - Color secundario (títulos, scores, destacados)  
- ⚫ **Fondo oscuro** - Para mejor contraste

---

## 🚀 Inicio Rápido (2 Pasos)

### Paso 1: Iniciar Servicio MongoDB
```bash
cd /Users/angietatianapena/Perxia-Suite/TWAI-PERXIA-EVAL-FRONTEND
npm run server
```

Espera ver: `✅ Conectado a MongoDB exitosamente`

### Paso 2: Iniciar Dashboard Web
**En otra terminal:**
```bash
cd /Users/angietatianapena/Perxia-Suite/TWAI-PERXIA-EVAL-FRONTEND
npm run dev
```

**Abre:** http://localhost:5173

---

## ⚡ Método Aún Más Rápido

```bash
./start.sh
```

Este script inicia todo automáticamente.

---

## 📁 Documentación Disponible

1. **`QUICKSTART.md`** ← Empieza aquí si eres nuevo
2. **`CAMBIOS_REALIZADOS.md`** ← Lee los cambios vs versión anterior
3. **`ARQUITECTURA.md`** ← Cómo funciona técnicamente
4. **`INSTRUCCIONES.md`** ← Guía completa de uso
5. **`README.md`** ← Documentación técnica completa

---

## 🔌 Conexión a MongoDB

El servicio lee la configuración automáticamente desde:

1. **`../TWAI-PERXIA-EVAL-BACKEND/.env.perxia-eval`** (prioritario)
2. **`../TWAI-PERXIA-EVAL-BACKEND/.env`** (alternativa)  
3. **`./.env`** (local, si existe)

**No necesitas configurar nada** si ya tienes el backend configurado.

---

## 🎨 ¿Qué Verás?

### Dashboard Principal
- 🔴 Header rojo con título dorado
- 4 tarjetas de estadísticas (Total, Aprobadas, Rechazadas, Score Promedio)
- Panel de filtros amarillo
- Lista de evaluaciones con bordes de color
- Paginación

### Cada Evaluación Muestra
- Estado (✅ Aprobada / ❌ Rechazada)
- Score final (0-100) con colores degradados
- Fecha y hora
- Rama de git
- Número de archivos y commits
- 4 métricas principales

### Click en Evaluación
- Modal con detalles completos
- Métricas detalladas
- Recomendaciones de mejora
- Lista de archivos analizados

---

## 📊 Si No Ves Evaluaciones

La base de datos está vacía. Ejecuta evaluaciones desde el backend:

```bash
cd /Users/angietatianapena/Perxia-Suite/TWAI-PERXIA-EVAL-BACKEND
npm run eval
```

Luego refresca el dashboard (F5).

---

## 🔧 Verificación

### 1. Verificar Servicio MongoDB
```bash
curl http://localhost:3001/api/health
```

Deberías ver: `"connected": true`

### 2. Verificar Estadísticas
```bash
curl http://localhost:3001/api/stats
```

Deberías ver: `"total": X` (número de evaluaciones)

### 3. Verificar Dashboard
Abre: http://localhost:5173

Deberías ver el dashboard con tema rojo y amarillo.

---

## ❓ Solución Rápida de Problemas

### Error: Cannot connect to MongoDB
```bash
# macOS - Iniciar MongoDB
brew services start mongodb-community

# Verificar que esté corriendo
brew services list | grep mongodb
```

### Error: Puerto en uso
```bash
# Liberar puertos
lsof -ti:3001 | xargs kill -9  # Servicio MongoDB
lsof -ti:5173 | xargs kill -9  # Dashboard web
```

### Error: No aparece nada en el dashboard
1. Verifica que el servicio MongoDB esté corriendo
2. Ejecuta evaluaciones desde el backend
3. Refresca el navegador (F5)

---

## 📞 Resumen Técnico

```
ESTRUCTURA:
┌─────────────────────────────────────┐
│  React Dashboard (puerto 5173)      │
│  ↓ HTTP                             │
│  Servicio MongoDB (puerto 3001)     │
│  ↓ MongoDB Driver                   │
│  MongoDB (Local o Atlas)            │
└─────────────────────────────────────┘

ARCHIVOS CLAVE:
- src/App.jsx          → Interfaz React
- server/mongodb-service.js  → Servicio MongoDB
- start.sh             → Script de inicio

ENDPOINTS:
- GET /api/health      → Verificar conexión
- GET /api/stats       → Estadísticas
- GET /api/evaluations → Lista de evaluaciones
```

---

## ✅ Estado Actual

- ✅ Frontend funcionando
- ✅ Servicio MongoDB conectado
- ✅ Tema rojo y amarillo implementado
- ✅ Conexión directa a MongoDB
- ✅ Documentación completa
- ✅ Scripts de inicio listos

---

## 🎯 Siguiente Paso

**¡Abre el dashboard y explora!**

```bash
./start.sh
```

Luego abre: http://localhost:5173

---

**¿Preguntas?** Lee la documentación en:
- `QUICKSTART.md` - Guía de 2 minutos
- `CAMBIOS_REALIZADOS.md` - Qué cambió
- `ARQUITECTURA.md` - Cómo funciona

🔥 ¡Disfruta del dashboard!
