# 🔍 Filtro de Búsqueda por Usuario

## ✅ Nueva Funcionalidad Implementada

Se ha añadido un **filtro de búsqueda por usuario** que permite buscar evaluaciones por el nombre o email del desarrollador.

---

## 🎯 Cómo Funciona

### Búsqueda Inteligente

El filtro busca en **dos campos simultáneamente**:
1. **Nombre del usuario** (`analysis.user.name`)
2. **Email del usuario** (`analysis.user.email`)

Si escribes cualquier texto, buscará coincidencias en ambos campos.

### Ejemplos de Búsqueda

```
"antape2615"           → Busca por nombre
"angietatianap26"      → Busca por parte del email
"@gmail.com"           → Busca todos los emails de Gmail
"angie"                → Busca por parte del nombre o email
```

---

## 🖥️ En el Dashboard

### Ubicación del Filtro

En el panel de **"🔍 Filtros de búsqueda"**, encontrarás:

```
┌─────────────────────────────────────┐
│ 🔍 Filtros de búsqueda              │
├─────────────────────────────────────┤
│ [Estado ▼]  [Rama: ______]          │
│ [Usuario: ______]  [Score Min: __]  │
│ [Score Max: __]  [Limpiar Filtros]  │
└─────────────────────────────────────┘
```

### Campo de Usuario

```
┌──────────────────────────────┐
│ Usuario                      │
│ ┌──────────────────────────┐ │
│ │ Nombre o email...        │ │
│ └──────────────────────────┘ │
└──────────────────────────────┘
```

---

## 🔧 Implementación Técnica

### Backend - API Endpoint

**Archivo**: `server/mongodb-service.js`

```javascript
// Filtro por usuario (nombre o email)
if (req.query.user) {
  filter.$or = [
    { 'analysis.user.name': new RegExp(req.query.user, 'i') },
    { 'analysis.user.email': new RegExp(req.query.user, 'i') }
  ];
}
```

**Características**:
- ✅ Búsqueda case-insensitive (mayúsculas/minúsculas no importan)
- ✅ Búsqueda parcial (coincidencias en cualquier parte)
- ✅ Operador `$or` para buscar en ambos campos

### Frontend - Filtros

**Archivo**: `src/App.jsx`

```javascript
// Estado de filtros incluye usuario
const [filters, setFilters] = useState({
  passed: '',
  branch: '',
  user: '',      // ← NUEVO
  minScore: '',
  maxScore: ''
});

// Campo de entrada
<div className="filter-item">
  <label>Usuario</label>
  <input
    type="text"
    placeholder="Nombre o email..."
    value={filters.user}
    onChange={(e) => handleFilterChange('user', e.target.value)}
  />
</div>
```

---

## 📊 Ejemplos de Uso

### Ejemplo 1: Buscar por Nombre

**Dashboard**: Escribe "antape2615" en el campo Usuario

**API Request**:
```
GET /api/evaluations?user=antape2615
```

**Resultado**: Todas las evaluaciones del usuario "antape2615"

### Ejemplo 2: Buscar por Email

**Dashboard**: Escribe "angietatianap26@gmail.com"

**API Request**:
```
GET /api/evaluations?user=angietatianap26@gmail.com
```

**Resultado**: Todas las evaluaciones de ese email

### Ejemplo 3: Búsqueda Parcial

**Dashboard**: Escribe "angie"

**API Request**:
```
GET /api/evaluations?user=angie
```

**Resultado**: Evaluaciones que contengan "angie" en nombre o email

### Ejemplo 4: Combinar Filtros

**Dashboard**: 
- Usuario: "antape2615"
- Rama: "main"
- Score Mínimo: 90

**API Request**:
```
GET /api/evaluations?user=antape2615&branch=main&minScore=90
```

**Resultado**: Evaluaciones de ese usuario, en rama main, con score ≥ 90

---

## 🎨 Diseño del Campo

El campo de usuario sigue el mismo diseño que los demás filtros:

- **Fondo oscuro**: `var(--bg-dark)`
- **Borde inicial**: Gris (`var(--bg-light)`)
- **Borde al focus**: Amarillo (`var(--primary-yellow)`)
- **Placeholder**: "Nombre o email..." en gris
- **Texto**: Blanco (`var(--text-primary)`)

---

## 🔄 Flujo de Usuario

1. **Usuario abre el dashboard** → Ve la lista de evaluaciones
2. **Escribe en el campo "Usuario"** → Ej: "antape2615"
3. **El sistema busca automáticamente** → Filtro se aplica instantáneamente
4. **Lista se actualiza** → Solo muestra evaluaciones de ese usuario
5. **Puede combinar con otros filtros** → Estado, Rama, Score
6. **Click en "Limpiar Filtros"** → Resetea todos los filtros

---

## 📋 Query Parameters del API

### GET `/api/evaluations`

**Parámetros disponibles**:

| Parámetro | Tipo | Descripción | Ejemplo |
|-----------|------|-------------|---------|
| `page` | number | Número de página | `page=1` |
| `limit` | number | Elementos por página | `limit=10` |
| `passed` | boolean | Estado aprobado/rechazado | `passed=true` |
| `branch` | string | Rama de git | `branch=main` |
| **`user`** | **string** | **Nombre o email** | **`user=antape2615`** |
| `minScore` | number | Score mínimo | `minScore=70` |
| `maxScore` | number | Score máximo | `maxScore=100` |

---

## 🧪 Pruebas

### Probar desde el Dashboard

1. Abre: http://localhost:5173
2. En el panel de filtros, busca el campo **"Usuario"**
3. Escribe un nombre o email
4. Verifica que la lista se filtre correctamente

### Probar desde la API

```bash
# Buscar por nombre
curl "http://localhost:3001/api/evaluations?user=antape2615"

# Buscar por email
curl "http://localhost:3001/api/evaluations?user=angietatianap26@gmail.com"

# Búsqueda parcial
curl "http://localhost:3001/api/evaluations?user=angie"

# Combinar filtros
curl "http://localhost:3001/api/evaluations?user=antape2615&branch=main&minScore=90"
```

### Verificar Resultados

Cada resultado debe incluir:
```json
{
  "_id": "...",
  "analysis": {
    "user": {
      "name": "antape2615",
      "email": "angietatianap26@gmail.com"
    },
    "branch": "main",
    ...
  },
  "finalScore": 97.75,
  ...
}
```

---

## 🎯 Casos de Uso

### 1. Revisar trabajo de un desarrollador específico
**Escenario**: Quieres ver todas las evaluaciones de "antape2615"
**Acción**: Filtrar por usuario "antape2615"

### 2. Buscar evaluaciones por email corporativo
**Escenario**: Ver evaluaciones de todos los usuarios con email "@empresa.com"
**Acción**: Filtrar por usuario "@empresa.com"

### 3. Analizar calidad por desarrollador
**Escenario**: Ver solo evaluaciones aprobadas de un usuario
**Acción**: Filtrar por usuario + Estado: Aprobadas

### 4. Comparar scores entre usuarios
**Escenario**: Ver evaluaciones de alto score de diferentes usuarios
**Acción**: Buscar cada usuario + Score Mínimo: 90

---

## 💡 Tips de Búsqueda

### Búsquedas Eficientes

✅ **Funciona bien**:
- "antape2615" → Coincidencia exacta
- "angie" → Coincidencia parcial
- "@gmail.com" → Dominio de email
- "antape" → Parte del nombre

❌ **No necesario**:
- "ANTAPE2615" → No distingue mayúsculas (funciona igual)
- Wildcards (*) → Ya busca parcialmente por defecto

### Combinar Filtros

**Mejor práctica**: Combinar filtros para búsquedas precisas

```
Usuario: antape2615
Estado: Aprobadas
Rama: main
Score Mínimo: 80

= Evaluaciones aprobadas de antape2615 en main con score ≥ 80
```

---

## 🔒 Seguridad y Performance

### Búsqueda Case-Insensitive

```javascript
new RegExp(req.query.user, 'i')
```

La flag `'i'` hace que la búsqueda no distinga mayúsculas de minúsculas.

### Índices MongoDB (Recomendación)

Para mejorar performance en bases de datos grandes:

```javascript
// Crear índices en MongoDB
db.push-evaluations.createIndex({ "analysis.user.name": "text" })
db.push-evaluations.createIndex({ "analysis.user.email": "text" })
```

### Límite de Resultados

La API siempre usa paginación:
- Default: 20 resultados por página
- Máximo recomendado: 100 resultados por página

---

## 📊 Estadísticas por Usuario

### Obtener Estadísticas

El endpoint `/api/stats` incluye estadísticas por rama, pero no por usuario. Para estadísticas por usuario, puedes:

1. Filtrar evaluaciones por usuario
2. Contar resultados manualmente
3. O extender el endpoint `/api/stats` para incluir stats por usuario

---

## 🚀 Mejoras Futuras Opcionales

### Posibles Extensiones

1. **Autocompletado**: Mostrar sugerencias de usuarios mientras escribes
2. **Dropdown de usuarios**: Lista de todos los usuarios disponibles
3. **Stats por usuario**: Tabla con métricas agregadas por usuario
4. **Top usuarios**: Ranking de usuarios por score promedio
5. **Gráfico de tendencias**: Evolución del score de un usuario en el tiempo

---

## 📝 Resumen

| Aspecto | Detalle |
|---------|---------|
| **Campo añadido** | Usuario |
| **Busca en** | Nombre y Email |
| **Tipo de búsqueda** | Parcial, case-insensitive |
| **Backend** | MongoDB `$or` query con RegExp |
| **Frontend** | Input text en panel de filtros |
| **Ubicación** | Entre "Rama" y "Score Mínimo" |
| **Combina con** | Todos los demás filtros |

---

## ✅ Estado Actual

- ✅ Backend soporta filtro por usuario
- ✅ Frontend muestra campo de búsqueda
- ✅ Búsqueda por nombre funciona
- ✅ Búsqueda por email funciona
- ✅ Búsqueda parcial funciona
- ✅ Case-insensitive activado
- ✅ Combina con otros filtros
- ✅ Botón "Limpiar Filtros" resetea usuario

---

**¡El filtro de búsqueda por usuario está listo y funcionando!** 🔍

Pruébalo en: **http://localhost:5173**
