# 🔥 Instrucciones de Uso - Perxia Code Evaluator Frontend

## 📋 Requisitos Previos

Antes de iniciar, asegúrate de tener:

1. ✅ **Node.js** (v18 o superior) instalado
2. ✅ **MongoDB** con las evaluaciones del backend
3. ✅ El archivo `.env` o `.env.perxia-eval` configurado en el backend

## 🚀 Inicio Rápido

### Opción 1: Script Automático (Recomendado)

```bash
./start.sh
```

Este script te preguntará si deseas iniciar el backend API automáticamente.

### Opción 2: Manual

#### Paso 1: Iniciar el Backend API

En una terminal, ve al directorio del backend:

```bash
cd /Users/angietatianapena/Perxia-Suite/TWAI-PERXIA-EVAL-BACKEND
npm run api
```

Deberías ver:
```
🚀 API Server running on http://localhost:3001
📊 Health check: http://localhost:3001/api/health
📈 Stats endpoint: http://localhost:3001/api/stats
```

#### Paso 2: Iniciar el Frontend

En otra terminal, desde este directorio:

```bash
npm run dev
```

El frontend estará disponible en: **http://localhost:5173**

## 🎨 Características del Dashboard

### 1. **Estadísticas Generales**
- Total de evaluaciones
- Porcentaje de aprobadas/rechazadas
- Score promedio
- Tendencias generales

### 2. **Filtros de Búsqueda**
- **Estado**: Filtra por aprobadas o rechazadas
- **Rama (Branch)**: Busca evaluaciones de una rama específica
- **Score Mínimo/Máximo**: Filtra por rango de puntuación

### 3. **Lista de Evaluaciones**
Cada evaluación muestra:
- Estado (✅ Aprobada / ❌ Rechazada)
- Score final (0-100)
- Fecha y hora
- Rama de git
- Número de archivos modificados
- Número de commits
- Métricas detalladas (complejidad, nomenclatura, estructura, documentación)

### 4. **Vista Detallada**
Haz clic en cualquier evaluación para ver:
- Detalles completos de las métricas
- Recomendaciones de mejora
- Lista de archivos analizados
- Estadísticas de líneas añadidas/eliminadas

## 🎨 Tema de Colores

El dashboard utiliza un esquema de colores **rojo y amarillo**:

- 🔴 **Rojo** - Para evaluaciones rechazadas y elementos de alerta
- 🟡 **Amarillo** - Para evaluaciones en progreso y elementos destacados
- 🟢 **Verde** - Para evaluaciones aprobadas y éxito
- ⚫ **Fondo oscuro** - Para mejor contraste y legibilidad

## 📊 Endpoints del API

El frontend consume los siguientes endpoints del backend:

### GET `/api/health`
Verifica que el API esté funcionando

### GET `/api/stats`
Obtiene estadísticas generales del sistema

### GET `/api/evaluations`
Lista evaluaciones con paginación y filtros

Query params:
- `page` - Número de página (default: 1)
- `limit` - Elementos por página (default: 20)
- `passed` - true/false para filtrar por estado
- `branch` - Nombre de la rama
- `minScore` - Score mínimo
- `maxScore` - Score máximo

### GET `/api/evaluations/:id`
Obtiene una evaluación específica por ID

## 🔧 Troubleshooting

### Error: "No se pueden cargar las evaluaciones"

**Solución 1**: Verifica que el backend API esté corriendo
```bash
curl http://localhost:3001/api/health
```

Deberías ver:
```json
{"success":true,"message":"API is running","timestamp":"..."}
```

**Solución 2**: Verifica la conexión a MongoDB

En el backend, revisa el archivo `.env` o `.env.perxia-eval`:
```
MONGODB_URI=mongodb://localhost:27017/perxia-eval
MONGODB_DATABASE=perxia-eval
MONGODB_COLLECTION=push-evaluations
```

**Solución 3**: Asegúrate de que MongoDB está corriendo
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

### Error: "CORS policy error"

Esto indica que el backend no está permitiendo conexiones desde el frontend.

**Solución**: El archivo `api-server.js` ya incluye CORS habilitado:
```javascript
app.use(cors());
```

Si el problema persiste, reinicia el backend API.

### Error: "Cannot GET /api/..."

**Solución**: Asegúrate de que estás usando el puerto correcto (3001 para el backend, 5173 para el frontend)

## 📱 Navegación Responsive

El dashboard está optimizado para:
- 💻 **Desktop**: Vista completa con todas las métricas
- 📱 **Mobile**: Diseño adaptado para pantallas pequeñas

## 🔄 Actualizar Datos

Haz clic en el botón **"🔄 Actualizar"** en la lista de evaluaciones para recargar los datos desde MongoDB.

## 📝 Notas Importantes

1. **Primera vez**: Si no ves evaluaciones, ejecuta primero algunas evaluaciones desde el backend:
   ```bash
   cd /Users/angietatianapena/Perxia-Suite/TWAI-PERXIA-EVAL-BACKEND
   npm run eval
   ```

2. **Paginación**: La lista muestra 10 evaluaciones por página. Usa los controles de paginación para navegar.

3. **Filtros**: Los filtros se aplican automáticamente al cambiar los valores. Usa "Limpiar Filtros" para resetear.

4. **Performance**: El dashboard está optimizado para manejar miles de evaluaciones gracias a la paginación y filtros en el backend.

## 🆘 Soporte

Si encuentras problemas:

1. Revisa los logs del backend en la consola
2. Abre las DevTools del navegador (F12) y revisa la consola
3. Verifica que MongoDB esté corriendo y tenga datos
4. Asegúrate de que los puertos 3001 (backend) y 5173 (frontend) estén libres

## 🎯 Próximos Pasos

Una vez que el dashboard esté funcionando:

1. ✅ Explora las estadísticas generales
2. ✅ Usa los filtros para buscar evaluaciones específicas
3. ✅ Haz clic en evaluaciones para ver detalles completos
4. ✅ Analiza las tendencias de tu código
5. ✅ Identifica áreas de mejora basándote en las métricas

---

¡Disfruta usando el Perxia Code Evaluator Dashboard! 🔥
