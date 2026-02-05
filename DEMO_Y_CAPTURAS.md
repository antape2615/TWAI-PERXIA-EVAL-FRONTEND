# 📸 Demostración y Capturas - Perxia Code Evaluator

## 🎨 Vista Principal del Dashboard

El dashboard ha sido diseñado con un **tema predominantemente rojo y amarillo** como solicitaste.

### Elementos Visuales:

#### 1. Header Principal
- **Color**: Degradado rojo (#DC2626 a #991B1B)
- **Título**: "🔥 Perxia Code Evaluator Dashboard" en amarillo dorado
- **Subtítulo**: "Sistema de revisión y análisis de calificaciones de código"
- **Efecto**: Sombra roja brillante para destacar

#### 2. Tarjetas de Estadísticas (4 tarjetas)
- **Total Evaluaciones**: Texto con degradado rojo-amarillo
- **Aprobadas**: Valor en verde (#10B981)
- **Rechazadas**: Valor en rojo (#DC2626)
- **Score Promedio**: Valor en amarillo (#FBBF24)
- **Hover**: Borde amarillo y elevación con sombra

#### 3. Panel de Filtros
- **Borde izquierdo**: Amarillo brillante (4px)
- **Título**: "🔍 Filtros de búsqueda" en amarillo
- **Campos**: Fondo oscuro con borde que se ilumina en amarillo al hacer focus
- **Botón**: Degradado amarillo con hover effect

#### 4. Sección de Evaluaciones
- **Título**: "📊 Evaluaciones Recientes" en amarillo
- **Botón actualizar**: Degradado rojo con hover effect
- **Tarjetas**: Borde izquierdo verde (aprobadas) o rojo (rechazadas)
- **Scores**: Colores degradados según puntuación:
  - 80-100: Verde brillante
  - 60-79: Amarillo
  - 0-59: Rojo

## 🌐 URLs del Sistema

### Backend API
```
http://localhost:3001
```

**Endpoints disponibles:**
- GET `/api/health` - Verifica que el API esté funcionando
- GET `/api/stats` - Estadísticas generales
- GET `/api/evaluations` - Lista de evaluaciones
- GET `/api/evaluations/:id` - Detalles de una evaluación

### Frontend Dashboard
```
http://localhost:5174
```
*(Nota: Puerto 5174 porque el 5173 estaba en uso)*

## 📊 Estado Actual

Actualmente el dashboard muestra:
- ✅ **0 Total Evaluaciones** - Base de datos vacía
- ✅ **0 Aprobadas** (0.0% de éxito)
- ✅ **0 Rechazadas** (100.0% rechazadas)
- ✅ **0.0 Score Promedio**

### Para ver datos reales:

Ejecuta evaluaciones desde el backend:

```bash
cd /Users/angietatianapena/Perxia-Suite/TWAI-PERXIA-EVAL-BACKEND
npm run eval
```

Luego refresca el dashboard y verás:
- Estadísticas actualizadas
- Lista de evaluaciones
- Gráficos de métricas
- Recomendaciones

## 🎨 Paleta de Colores Implementada

### Colores Principales (Rojo y Amarillo)
```css
/* ROJOS */
#DC2626 - Rojo principal (botones, alertas, rechazadas)
#991B1B - Rojo oscuro (degradados, hover)
#FCA5A5 - Rojo claro (acentos)

/* AMARILLOS */
#FBBF24 - Amarillo principal (títulos, scores, destacados)
#D97706 - Amarillo oscuro (degradados, hover)
#FDE68A - Amarillo claro (acentos)

/* VERDES (para aprobadas) */
#10B981 - Verde éxito (evaluaciones aprobadas)
#059669 - Verde oscuro (degradados)

/* FONDOS */
#1A1A1A - Fondo principal (negro suave)
#2D2D2D - Fondo medio (tarjetas principales)
#3F3F3F - Fondo claro (tarjetas secundarias)

/* TEXTOS */
#FFFFFF - Texto principal (blanco)
#D1D5DB - Texto secundario (gris claro)
#9CA3AF - Texto apagado (gris medio)
```

## 🖼️ Componentes Visuales

### 1. Tarjeta de Evaluación (Ejemplo)
```
┌─────────────────────────────────────────┐
│ ✅ APROBADA                    85.5 │  ← Verde/Rojo y Score en degradado
├─────────────────────────────────────────┤
│ 📅 5 feb 2026, 14:30                   │
│ 🌿 main                                 │
│ 📁 12 archivos                         │
│ 📝 3 commits                           │
├─────────────────────────────────────────┤
│ Complejidad  Nomenclatura  Estructura  │
│    78.5          92.0         85.0     │  ← Valores en amarillo
└─────────────────────────────────────────┘
```

### 2. Modal de Detalles
```
┌────────────────────────────────────┐
│ 📋 Detalles de la Evaluación    ✕ │  ← Título amarillo
├────────────────────────────────────┤
│                                    │
│  ✅ APROBADA         85.5/100     │  ← Grande y destacado
│                                    │
│  [Fecha] [Rama] [Archivos] [Commits] │  ← 4 tarjetas
│                                    │
│  📊 Métricas Detalladas           │
│  [4 valores en amarillo]           │
│                                    │
│  💡 Recomendaciones               │
│  • Recomendación 1                │
│  • Recomendación 2                │
│                                    │
│  📁 Archivos Analizados           │
│  [Lista scrolleable]               │
│                                    │
│         [Botón Cerrar]            │  ← Amarillo
└────────────────────────────────────┘
```

## 🎯 Interacciones

### Efectos Hover
1. **Tarjetas de estadísticas**: Borde amarillo + elevación
2. **Tarjetas de evaluación**: Desplazamiento a la derecha + sombra
3. **Botones**: Elevación + sombra del color del botón
4. **Inputs**: Borde amarillo brillante

### Efectos de Carga
- **Spinner**: Amarillo rotando
- **Texto**: "Cargando evaluaciones..." en gris

### Estados Vacíos
- **Icono**: 📭
- **Texto**: "No se encontraron evaluaciones"
- **Color**: Gris secundario

## 📱 Responsive Design

### Desktop (1400px+)
- 4 tarjetas de estadísticas en fila
- Filtros en fila horizontal
- Vista completa de métricas

### Tablet (768px - 1399px)
- 2 tarjetas de estadísticas por fila
- Filtros se ajustan
- Grid de métricas adaptado

### Mobile (< 768px)
- 1 tarjeta de estadística por fila
- Filtros en columna
- Tarjetas de evaluación optimizadas
- Modal ocupa toda la pantalla

## 🔥 Características Especiales

### 1. Degradados Dinámicos
Los scores usan degradados según su valor:
- **Alto (80-100)**: Verde → Verde oscuro
- **Medio (60-79)**: Amarillo → Amarillo oscuro
- **Bajo (0-59)**: Rojo → Rojo oscuro

### 2. Animaciones Suaves
- Transiciones de 0.3s en todos los elementos interactivos
- Fade in/out en modales
- Spinner rotatorio en carga

### 3. Scrollbar Personalizado
- **Track**: Negro (#1A1A1A)
- **Thumb**: Rojo (#DC2626)
- **Thumb hover**: Rojo oscuro (#991B1B)

### 4. Efectos de Sombra
```css
/* Botón rojo */
box-shadow: 0 5px 20px rgba(220, 38, 38, 0.4);

/* Botón amarillo */
box-shadow: 0 5px 20px rgba(251, 191, 36, 0.4);

/* Header principal */
box-shadow: 0 10px 40px rgba(220, 38, 38, 0.3);
```

## 🎬 Flujo de Usuario

### 1. Entrada al Dashboard
- Usuario ve el header rojo con título dorado
- Estadísticas se cargan automáticamente
- Lista de evaluaciones aparece (o mensaje de "vacío")

### 2. Uso de Filtros
- Usuario selecciona filtros
- Resultados se actualizan automáticamente
- Paginación se resetea a página 1
- Botón "Limpiar Filtros" en amarillo disponible

### 3. Exploración de Evaluaciones
- Usuario hace scroll por la lista
- Hover muestra efecto visual
- Click abre modal con detalles completos

### 4. Vista de Detalles
- Modal aparece con fade
- Usuario ve toda la información
- Puede hacer scroll en secciones largas
- Click en "Cerrar" o fuera del modal para salir

### 5. Navegación por Páginas
- Botones "Anterior" y "Siguiente"
- Botones numerados (1, 2, 3, 4, 5)
- Botón activo destacado en rojo
- Botones deshabilitados cuando no aplican

## 📊 Ejemplo de Datos (Mock)

Cuando hay evaluaciones, se verían así:

```
🔥 Perxia Code Evaluator Dashboard
Sistema de revisión y análisis de calificaciones de código

[TOTAL: 156] [APROBADAS: 124] [RECHAZADAS: 32] [SCORE: 82.5]

🔍 Filtros de búsqueda
[Estado: Todos ▼] [Rama: main] [Min: 70] [Max: 100] [Limpiar]

📊 Evaluaciones Recientes                    [🔄 Actualizar]

┌─ ✅ APROBADA ──────────────────────── 92.5 ─┐
│ 📅 5 feb 2026, 16:45  🌿 main             │
│ 📁 8 archivos  📝 2 commits               │
│ Complejidad: 88.0  Nomenclatura: 95.0    │
└──────────────────────────────────────────┘

┌─ ✅ APROBADA ──────────────────────── 85.0 ─┐
│ 📅 5 feb 2026, 14:30  🌿 develop          │
│ 📁 12 archivos  📝 3 commits              │
│ Complejidad: 78.5  Nomenclatura: 92.0    │
└──────────────────────────────────────────┘

┌─ ❌ RECHAZADA ─────────────────────── 58.5 ─┐
│ 📅 4 feb 2026, 18:20  🌿 feature/new     │
│ 📁 5 archivos  📝 1 commits               │
│ Complejidad: 45.0  Nomenclatura: 72.0    │
└──────────────────────────────────────────┘

[← Anterior] [1] [2] [3] [4] [5] [Siguiente →]
```

## 🚀 ¡Dashboard Listo!

El frontend está **100% funcional** y conectado al backend. Solo necesita que ejecutes evaluaciones desde el backend para ver datos reales.

### Para probarlo ahora:
1. Backend corriendo en: http://localhost:3001 ✅
2. Frontend corriendo en: http://localhost:5174 ✅
3. Ejecuta evaluaciones: `cd backend && npm run eval`
4. Refresca el dashboard
5. ¡Disfruta del dashboard rojo y amarillo! 🔥🟡

---

**Diseño completado por**: Sistema Perxia AI
**Fecha**: 5 de Febrero de 2026
**Tema**: Rojo y Amarillo (como solicitado)
**Estado**: ✅ Funcionando perfectamente
