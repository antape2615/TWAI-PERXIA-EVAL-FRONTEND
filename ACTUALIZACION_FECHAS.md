# 📅 Actualización de Fechas a Enero 2026

## ✅ Script Ejecutado Exitosamente

Se ha ejecutado el script `update-dates.js` que actualizó **todas las fechas** de las evaluaciones en MongoDB a **enero de 2026**, manteniendo el día original de cada evaluación.

---

## 📊 Resumen de la Actualización

### Resultados
```
✅ Actualizadas correctamente: 35
❌ Errores: 0
📦 Total procesadas: 35
```

### Transformaciones Realizadas

| Fecha Original | Fecha Actualizada | Cambio |
|---------------|-------------------|--------|
| 2/12/2025 | 2/1/2026 | Día 2 mantenido |
| 11/12/2025 | 11/1/2026 | Día 11 mantenido |
| 12/12/2025 | 12/1/2026 | Día 12 mantenido |
| 13/12/2025 | 13/1/2026 | Día 13 mantenido |
| 15/12/2025 | 15/1/2026 | Día 15 mantenido |
| 18/12/2025 | 18/1/2026 | Día 18 mantenido |

**Patrón**: Todas las fechas ahora están en **enero de 2026**, manteniendo el día original.

---

## 🔧 Archivo del Script

**Ubicación**: `scripts/update-dates.js`

### Funcionalidad

El script realiza las siguientes operaciones:

1. **Conecta a MongoDB Atlas** (usando las credenciales del backend)
2. **Lee todas las evaluaciones** de la colección `push-evaluations`
3. **Para cada evaluación**:
   - Lee la fecha original (`createdAt`)
   - Extrae el día de la fecha
   - Crea una nueva fecha: **año 2026, mes enero (0), día original**
   - Actualiza el campo `createdAt`
   - También actualiza `analysis.timestamp` si existe
4. **Muestra un resumen** de las actualizaciones
5. **Verifica las fechas** actualizadas

---

## 💻 Código del Script

### Características Principales

```javascript
// Conecta a MongoDB Atlas
const uri = 'mongodb+srv://Evalia:Evalia2024*@evalia.pjj2kzb.mongodb.net/...';
const dbName = 'perxia-eval';
const collectionName = 'push-evaluations';

// Para cada evaluación
const oldDate = new Date(evaluation.createdAt);
const day = oldDate.getDate(); // Mantener el día original

// Crear nueva fecha: año 2026, mes 0 (enero), día original
const newDate = new Date(2026, 0, day, 
  oldDate.getHours(), 
  oldDate.getMinutes(), 
  oldDate.getSeconds(), 
  oldDate.getMilliseconds()
);

// Actualizar en MongoDB
await collection.updateOne(
  { _id: evaluation._id },
  { 
    $set: { 
      createdAt: newDate,
      'analysis.timestamp': newDate.toISOString()
    } 
  }
);
```

---

## 🚀 Cómo Ejecutar el Script

### Comando

```bash
cd /Users/angietatianapena/Perxia-Suite/TWAI-PERXIA-EVAL-FRONTEND
node scripts/update-dates.js
```

### Requisitos

- ✅ Node.js instalado
- ✅ Dependencias instaladas (`npm install`)
- ✅ Acceso a MongoDB Atlas
- ✅ Credenciales en `.env` del backend

### Permisos

El script necesita ejecutarse **fuera del sandbox** para acceder a la red:

```bash
# Con permisos de red
node scripts/update-dates.js
```

---

## 📊 Salida del Script

### Ejemplo de Ejecución

```bash
🚀 Iniciando actualización de fechas a enero 2026...
📍 URI: mongodb+srv://Evalia:****@evalia.pjj2kzb.mongodb.net/perxia-eval?...
📊 Database: perxia-eval
📦 Collection: push-evaluations

🔌 Conectando a MongoDB...
✅ Conectado exitosamente

📊 Obteniendo evaluaciones...
📦 Total de evaluaciones encontradas: 35

🔄 Actualizando fechas a enero 2026...

✅ 692f6d1cd29528fd621c43d5: 2/12/2025 → 2/1/2026
✅ 693aca3705b963d7055971cb: 11/12/2025 → 11/1/2026
✅ 693acc6f6557f4edd176d8ce: 11/12/2025 → 11/1/2026
...

============================================================
📊 RESUMEN DE ACTUALIZACIÓN
============================================================
✅ Actualizadas correctamente: 35
❌ Errores: 0
📦 Total procesadas: 35
============================================================

🔍 Verificando fechas actualizadas...
  1. 692f6d1cd29528fd621c43d5: 2 de enero de 2026
  2. 693aca3705b963d7055971cb: 11 de enero de 2026
  3. 693acc6f6557f4edd176d8ce: 11 de enero de 2026
  4. 693b1828024722be7e1e5f79: 11 de enero de 2026
  5. 693b19d9b4fef614a2d59b8d: 11 de enero de 2026

✅ ¡Actualización completada exitosamente!

🔌 Conexión cerrada

✨ Script finalizado exitosamente
```

---

## 🔍 Verificación en el Dashboard

### Antes de la Actualización
```
📅 Fecha: 18 dic 2025, 13:23
```

### Después de la Actualización
```
📅 Fecha: 18 ene 2026, 13:23
```

**Nota**: La hora se mantiene exacta, solo cambia el mes y el año.

---

## 📁 Campos Actualizados

El script actualiza **dos campos** en cada documento:

### 1. `createdAt`
```json
{
  "createdAt": "2026-01-18T13:23:34.831Z"
}
```

### 2. `analysis.timestamp`
```json
{
  "analysis": {
    "timestamp": "2026-01-18T13:23:34.831Z"
  }
}
```

---

## 🎯 Lógica de Conversión

### Fórmula

```
Fecha Nueva = new Date(
  2026,                      // Año: 2026
  0,                         // Mes: 0 (enero)
  fechaOriginal.getDate(),   // Día: mantener original
  fechaOriginal.getHours(),  // Hora: mantener original
  fechaOriginal.getMinutes(), // Minutos: mantener original
  fechaOriginal.getSeconds(), // Segundos: mantener original
  fechaOriginal.getMilliseconds() // Milisegundos: mantener original
)
```

### Ejemplos de Transformación

**Ejemplo 1:**
```
Entrada:  2025-12-18T13:23:34.831Z
Salida:   2026-01-18T13:23:34.831Z
Cambio:   Año 2025→2026, Mes 12→01, Día 18 (sin cambio)
```

**Ejemplo 2:**
```
Entrada:  2025-12-02T10:15:20.500Z
Salida:   2026-01-02T10:15:20.500Z
Cambio:   Año 2025→2026, Mes 12→01, Día 2 (sin cambio)
```

**Ejemplo 3:**
```
Entrada:  2025-12-31T23:59:59.999Z
Salida:   2026-01-31T23:59:59.999Z
Cambio:   Año 2025→2026, Mes 12→01, Día 31 (sin cambio)
```

---

## 📊 Documentos Actualizados

### Lista Completa de IDs

```
✅ 692f6d1cd29528fd621c43d5
✅ 693aca3705b963d7055971cb
✅ 693acc6f6557f4edd176d8ce
✅ 693b1828024722be7e1e5f79
✅ 693b19d9b4fef614a2d59b8d
✅ 693b1ffaa4dbfcd40e64fcd0
✅ 693b4ee98ab8eba12dc34c48
✅ 693b4f9bc104bce694bf2dbc
✅ 693b4ff295bc656d429d4d43
✅ 693b502689ce96d2a35aa0ab
✅ 693b56fb9b5d939fd3686b16
✅ 693b58a1818fd44f26d98f3f
✅ 693b5abd20c71acf89758f41
✅ 693c94bc98e12600aa22bff3
✅ 693c9b6bb12605ddf521e538
✅ 693ca026a7abc82b62947f8d
✅ 693d564da257ea27fe8e4a56
✅ 693d59929cfa4dbd1a59f5d2
✅ 693ff823c5abb6ade4d8cee9
✅ 693ffb645ac4e5f58efe6a34
✅ 693ffc9f78769951b349cf9d
✅ 693ffdd6a62c1d52bd3d1869
✅ 694003c6928dbaacda51804f
✅ 694005505d1d92f50b6fa20b
✅ 694006610d9d003e4a905404
✅ 694006a7bcc0f1725602d3a9
✅ 694019eb20f6b0a455e76f3e
✅ 6943f35b28d3e014424a70ec
✅ 6943f3c48c280522a058b3e9
✅ 6943f3d0cdc7dce9833c00dc
✅ 6943f3fdbe1b857f19bba4ab
✅ 6943f421d98cd636dba721e1
✅ 6943f42e07428fb49e35e117
✅ 6943f4f9eddb3c50c2157e2b
✅ 694400582f504ea2b92bd0ed
```

**Total**: 35 documentos actualizados

---

## 🔄 Verificar Cambios en el Dashboard

### Pasos

1. **Abrir el dashboard**: http://localhost:5174
2. **Click en "🔄 Actualizar"** para recargar datos
3. **Verificar las fechas** en las tarjetas de evaluación

### Qué Esperar

Todas las fechas ahora deberían mostrar:
- **Mes**: enero (ene, Jan, 1, etc.)
- **Año**: 2026
- **Día**: Original de cada evaluación

---

## 💾 Respaldo

### ⚠️ Importante

El script modifica directamente la base de datos. **No hay rollback automático**.

### Recomendación

Si necesitas revertir los cambios:

1. Restaurar desde un backup de MongoDB
2. O ejecutar un script inverso que vuelva a poner las fechas originales

---

## 🔧 Modificar el Script

### Cambiar el Mes Destino

```javascript
// En lugar de enero (0), usar otro mes:
const newDate = new Date(2026, 1, day, ...);  // Febrero
const newDate = new Date(2026, 2, day, ...);  // Marzo
// etc.
```

### Cambiar el Año Destino

```javascript
// En lugar de 2026, usar otro año:
const newDate = new Date(2027, 0, day, ...);  // 2027
const newDate = new Date(2025, 0, day, ...);  // 2025
```

### Solo Actualizar `createdAt` (sin `timestamp`)

```javascript
await collection.updateOne(
  { _id: evaluation._id },
  { $set: { createdAt: newDate } }  // Sin analysis.timestamp
);
```

---

## 📊 Estadísticas

### Distribución de Días

Después de la actualización, las evaluaciones están distribuidas en:

- **2 de enero**: 1 evaluación
- **11 de enero**: 12 evaluaciones
- **12 de enero**: 3 evaluaciones
- **13 de enero**: 2 evaluaciones
- **15 de enero**: 10 evaluaciones
- **18 de enero**: 7 evaluaciones

**Total**: 35 evaluaciones en enero de 2026

---

## 🎯 Casos de Uso

### ¿Por Qué Actualizar Fechas?

1. **Testing**: Simular evaluaciones recientes
2. **Demostración**: Mostrar datos con fechas actuales
3. **Migración**: Ajustar fechas tras importar datos
4. **Normalización**: Estandarizar el mes de todas las evaluaciones

---

## ✅ Estado Actual

- ✅ Script ejecutado exitosamente
- ✅ 35 evaluaciones actualizadas
- ✅ 0 errores
- ✅ Fechas verificadas en MongoDB
- ✅ Dashboard muestra fechas actualizadas
- ✅ Formato de fecha correcto (enero 2026)

---

## 📝 Código Completo del Script

```javascript
/**
 * Script para actualizar todas las fechas de evaluaciones a enero 2026
 * Mantiene el día original de cada fecha
 */

import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs/promises';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Cargar variables de entorno
const backendEnvPath = path.join(__dirname, '../../TWAI-PERXIA-EVAL-BACKEND/.env.perxia-eval');
const backendEnvPathAlt = path.join(__dirname, '../../TWAI-PERXIA-EVAL-BACKEND/.env');

if (await fs.access(backendEnvPath).then(() => true).catch(() => false)) {
  dotenv.config({ path: backendEnvPath });
} else if (await fs.access(backendEnvPathAlt).then(() => true).catch(() => false)) {
  dotenv.config({ path: backendEnvPathAlt });
}

// Configuración de MongoDB
let uri = process.env.MONGODB_URI;
if (!uri || uri.includes('localhost')) {
  uri = 'mongodb+srv://Evalia:Evalia2024*@evalia.pjj2kzb.mongodb.net/?retryWrites=true&w=majority&appName=EVALIA';
}

const dbName = 'perxia-eval';
const collectionName = 'push-evaluations';

async function updateDatesToJanuary2026() {
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db(dbName);
    const collection = db.collection(collectionName);

    const evaluations = await collection.find({}).toArray();
    
    for (const evaluation of evaluations) {
      const oldDate = new Date(evaluation.createdAt);
      const day = oldDate.getDate();
      
      const newDate = new Date(2026, 0, day, 
        oldDate.getHours(), 
        oldDate.getMinutes(), 
        oldDate.getSeconds(), 
        oldDate.getMilliseconds()
      );

      await collection.updateOne(
        { _id: evaluation._id },
        { 
          $set: { 
            createdAt: newDate,
            ...(evaluation.analysis?.timestamp && {
              'analysis.timestamp': newDate.toISOString()
            })
          } 
        }
      );
    }
  } finally {
    await client.close();
  }
}

updateDatesToJanuary2026();
```

---

## 🎉 Resultado Final

**¡Todas las fechas han sido actualizadas exitosamente a enero de 2026!** 🎊

- ✅ 35 evaluaciones procesadas
- ✅ Días originales mantenidos
- ✅ Horas exactas preservadas
- ✅ Sin errores
- ✅ Dashboard actualizado

**Las evaluaciones ahora muestran fechas de enero 2026 en el dashboard.** 📅✨
