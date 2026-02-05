# 🚀 Inicio Rápido

## 🎯 Este frontend se conecta DIRECTAMENTE a MongoDB

No necesitas el backend API. Solo MongoDB.

## ⚡ En 2 Pasos

### 1️⃣ Iniciar Servicio MongoDB del Frontend

**Terminal 1:**
```bash
cd /Users/angietatianapena/Perxia-Suite/TWAI-PERXIA-EVAL-FRONTEND
npm run server
```

Espera hasta ver:
```
🚀 Servidor corriendo en: http://localhost:3001
✅ Conectado a MongoDB exitosamente
```

### 2️⃣ Iniciar Interfaz Web

**Terminal 2:**
```bash
cd /Users/angietatianapena/Perxia-Suite/TWAI-PERXIA-EVAL-FRONTEND
npm run dev
```

Espera hasta ver:
```
  ➜  Local:   http://localhost:5173/
```

## 🎉 ¡Listo!

Abre tu navegador en: **http://localhost:5173**

---

## 🔥 Método Más Rápido

Usa el script que inicia todo automáticamente:

```bash
./start.sh
```

Este script inicia:
1. Servicio MongoDB (puerto 3001)
2. Interfaz React (puerto 5173)

¡Todo con un solo comando!

---

## 🔌 Conexión a MongoDB

El servicio lee la configuración automáticamente desde:
1. **Backend** → `../TWAI-PERXIA-EVAL-BACKEND/.env.perxia-eval`
2. **Backend** → `../TWAI-PERXIA-EVAL-BACKEND/.env`
3. **Local** → `./.env` (si existe)

No necesitas configurar nada si ya tienes el backend configurado.

---

## ❓ ¿Problemas?

### No veo evaluaciones
La base de datos está vacía. Ejecuta evaluaciones desde el backend:
```bash
cd /Users/angietatianapena/Perxia-Suite/TWAI-PERXIA-EVAL-BACKEND
npm run eval
```

Luego refresca el dashboard.

### Error de conexión a MongoDB
Verifica que MongoDB esté corriendo:
```bash
# macOS
brew services list | grep mongodb

# Si no está corriendo:
brew services start mongodb-community

# Verificar health check
curl http://localhost:3001/api/health
```

### Puerto en uso
Si el puerto 3001 o 5173 ya está en uso:
```bash
# Mata el proceso usando el puerto
lsof -ti:3001 | xargs kill -9
lsof -ti:5173 | xargs kill -9
```

---

## 📚 Más Información

- Ver `INSTRUCCIONES.md` para guía completa
- Ver `README.md` para documentación técnica
