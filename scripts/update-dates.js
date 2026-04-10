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

// Cargar variables de entorno desde el backend (misma lógica que mongodb-service.js)
const backendEnvPath = path.join(__dirname, '../../TWAI-PERXIA-EVAL-BACKEND/.env.perxia-eval');
const backendEnvPathAlt = path.join(__dirname, '../../TWAI-PERXIA-EVAL-BACKEND/.env');

// Intentar cargar desde el backend
if (await fs.access(backendEnvPath).then(() => true).catch(() => false)) {
  dotenv.config({ path: backendEnvPath });
  console.log('📁 Usando .env.perxia-eval del backend');
} else if (await fs.access(backendEnvPathAlt).then(() => true).catch(() => false)) {
  dotenv.config({ path: backendEnvPathAlt });
  console.log('📁 Usando .env del backend');
} else {
  dotenv.config();
  console.log('⚠️  Usando variables de entorno del sistema');
}

// Si no hay MONGODB_URI en .env, usar la URI de MongoDB Atlas
let uri = process.env.MONGODB_URI;
if (!uri || uri.includes('localhost')) {
  // Usar la URI de MongoDB Atlas (la misma que usa el servicio)
  uri = 'mongodb+srv://Evalia:Evalia2024*@evalia.pjj2kzb.mongodb.net/?retryWrites=true&w=majority&appName=EVALIA';
  console.log('📡 Usando MongoDB Atlas (URI hardcodeada)');
}

const dbName = 'perxia-eval';  // Database correcta basada en el log
const collectionName = 'push-evaluations-terpel-demo';

async function updateDatesToJanuary2026() {
  const client = new MongoClient(uri);

  try {
    console.log('🔌 Conectando a MongoDB...');
    await client.connect();
    console.log('✅ Conectado exitosamente');

    const db = client.db(dbName);
    const collection = db.collection(collectionName);

    // Obtener todas las evaluaciones
    console.log('\n📊 Obteniendo evaluaciones...');
    const evaluations = await collection.find({}).toArray();
    console.log(`📦 Total de evaluaciones encontradas: ${evaluations.length}`);

    if (evaluations.length === 0) {
      console.log('⚠️  No hay evaluaciones para actualizar');
      return;
    }

    console.log('\n🔄 Actualizando fechas a enero 2026...\n');

    let updated = 0;
    let errors = 0;

    for (const evaluation of evaluations) {
      try {
        const oldDate = new Date(evaluation.createdAt);
        const day = oldDate.getDate(); // Mantener el día original
        
        // Crear nueva fecha: año 2026, mes 0 (enero), día original
        const newDate = new Date(2026, 0, day, oldDate.getHours(), oldDate.getMinutes(), oldDate.getSeconds(), oldDate.getMilliseconds());

        // Actualizar en la base de datos
        await collection.updateOne(
          { _id: evaluation._id },
          { 
            $set: { 
              createdAt: newDate,
              // También actualizar el timestamp en analysis si existe
              ...(evaluation.analysis?.timestamp && {
                'analysis.timestamp': newDate.toISOString()
              })
            } 
          }
        );

        console.log(`✅ ${evaluation._id}: ${oldDate.toLocaleDateString('es-ES')} → ${newDate.toLocaleDateString('es-ES')}`);
        updated++;

      } catch (error) {
        console.error(`❌ Error actualizando ${evaluation._id}:`, error.message);
        errors++;
      }
    }

    console.log('\n' + '='.repeat(60));
    console.log('📊 RESUMEN DE ACTUALIZACIÓN');
    console.log('='.repeat(60));
    console.log(`✅ Actualizadas correctamente: ${updated}`);
    console.log(`❌ Errores: ${errors}`);
    console.log(`📦 Total procesadas: ${evaluations.length}`);
    console.log('='.repeat(60));

    // Verificar algunas fechas actualizadas
    console.log('\n🔍 Verificando fechas actualizadas...');
    const verifyDocs = await collection.find({}).limit(5).toArray();
    verifyDocs.forEach((doc, idx) => {
      const date = new Date(doc.createdAt);
      console.log(`  ${idx + 1}. ${doc._id}: ${date.toLocaleDateString('es-ES', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })}`);
    });

    console.log('\n✅ ¡Actualización completada exitosamente!');

  } catch (error) {
    console.error('\n❌ Error general:', error);
    throw error;
  } finally {
    await client.close();
    console.log('\n🔌 Conexión cerrada');
  }
}

// Ejecutar el script
console.log('🚀 Iniciando actualización de fechas a enero 2026...');
console.log('📍 URI:', uri.replace(/\/\/([^:]+):([^@]+)@/, '//$1:****@'));
console.log('📊 Database:', dbName);
console.log('📦 Collection:', collectionName);
console.log('');

updateDatesToJanuary2026()
  .then(() => {
    console.log('\n✨ Script finalizado exitosamente');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 Script falló:', error);
    process.exit(1);
  });
