# 🔥 Perxia Code Evaluator - Frontend

Dashboard web para revisar las calificaciones de código almacenadas en MongoDB por el sistema Perxia Code Evaluator.

## 🎯 Conexión Directa a MongoDB

Este frontend se conecta **DIRECTAMENTE a MongoDB** para extraer las calificaciones. No requiere el backend API del proyecto principal.

## ✨ Características

- 📊 **Dashboard con estadísticas** - Visualización de métricas generales
- 🔍 **Filtros avanzados** - Busca por estado, rama, score, etc.
- 📋 **Lista de evaluaciones** - Vista detallada de todas las evaluaciones
- 🎨 **Diseño moderno** - Tema rojo y amarillo con UI intuitiva
- 📱 **Responsive** - Funciona en dispositivos móviles y escritorio
- ⚡ **Tiempo real** - Actualización instantánea de datos
- 🔌 **Conexión directa** - Se conecta directamente a MongoDB sin intermediarios

## 🚀 Inicio Rápido

### Prerrequisitos

- Node.js v18 o superior
- MongoDB con las evaluaciones (local o Atlas)
- Configuración de MongoDB en el backend o archivo `.env` local

### Instalación y Configuración

```bash
# Instalar dependencias
npm install

# Configurar MongoDB (se usa la config del backend automáticamente)
# O crear archivo .env con:
# MONGODB_URI=mongodb://localhost:27017/perxia-eval
# MONGODB_DATABASE=perxia-eval
# MONGODB_COLLECTION=push-evaluations
```

### Inicio Rápido

**Opción 1: Script automático (Recomendado)**
```bash
./start.sh
```

**Opción 2: Manual**
```bash
# Terminal 1: Iniciar servidor MongoDB del frontend
npm run server

# Terminal 2: Iniciar interfaz web
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 🔧 Configuración

### Conexión a MongoDB

El frontend incluye su propio servidor que se conecta directamente a MongoDB. Este servidor:

1. **Lee la configuración del backend** automáticamente si está disponible
2. **O usa variables de entorno locales** si creas un archivo `.env`
3. **Se conecta directamente a MongoDB** sin necesidad del backend API

El servicio MongoDB se inicia con:
```bash
npm run server  # Puerto 3001
```

El frontend consume este servicio local para obtener los datos

### Variables de Entorno

Si necesitas cambiar la URL del API, modifica `src/App.jsx`:

```javascript
const API_URL = 'http://localhost:3001/api';
```

## 📦 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la build de producción
- `npm run lint` - Ejecuta el linter

## 🎨 Tema de Colores

El dashboard utiliza una paleta de colores rojo y amarillo:

- **Rojo Principal**: `#DC2626`
- **Amarillo Principal**: `#FBBF24`
- **Fondo Oscuro**: `#1A1A1A`

## 📊 Estructura de Datos

El frontend consume los siguientes endpoints:

### GET `/api/stats`
Obtiene estadísticas generales:
- Total de evaluaciones
- Evaluaciones aprobadas/rechazadas
- Score promedio
- Estadísticas por rama

### GET `/api/evaluations`
Lista todas las evaluaciones con:
- Paginación
- Filtros opcionales (passed, branch, minScore, maxScore)

### GET `/api/evaluations/:id`
Obtiene detalles de una evaluación específica

## 🔍 Filtros Disponibles

- **Estado**: Todas, Aprobadas, Rechazadas
- **Rama (Branch)**: Busca por nombre de rama
- **Score Mínimo**: Filtro de puntuación mínima (0-100)
- **Score Máximo**: Filtro de puntuación máxima (0-100)

## 📱 Características Responsive

El dashboard está optimizado para:
- 💻 Desktop (1400px+)
- 💻 Laptop (1024px+)
- 📱 Tablet (768px+)
- 📱 Mobile (< 768px)

## 🤝 Contribuir

Este proyecto es parte del sistema Perxia Code Evaluator. Para contribuir:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

MIT License

## 🔗 Enlaces

- Backend: `/Users/angietatianapena/Perxia-Suite/TWAI-PERXIA-EVAL-BACKEND`
- Documentación del Backend: Ver README en el directorio del backend
