#!/usr/bin/env node

/**
 * Servicio de MongoDB integrado en el frontend
 * Este servidor se conecta directamente a MongoDB y expone los datos al frontend
 */

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { MongoClient, ObjectId } from 'mongodb';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Cargar variables de entorno desde el backend
const backendEnvPath = path.join(__dirname, '../../TWAI-PERXIA-EVAL-BACKEND/.env.perxia-eval');
const backendEnvPathAlt = path.join(__dirname, '../../TWAI-PERXIA-EVAL-BACKEND/.env');
const localEnvPath = path.join(__dirname, '../.env');

// Intentar cargar desde el backend primero
if (await import('fs').then(fs => fs.promises.access(backendEnvPath).then(() => true).catch(() => false))) {
  dotenv.config({ path: backendEnvPath });
  console.log('📁 Usando .env.perxia-eval del backend');
} else if (await import('fs').then(fs => fs.promises.access(backendEnvPathAlt).then(() => true).catch(() => false))) {
  dotenv.config({ path: backendEnvPathAlt });
  console.log('📁 Usando .env del backend');
} else if (await import('fs').then(fs => fs.promises.access(localEnvPath).then(() => true).catch(() => false))) {
  dotenv.config({ path: localEnvPath });
  console.log('📁 Usando .env local');
} else {
  dotenv.config();
  console.log('⚠️  Usando variables de entorno del sistema');
}

const app = express();
const PORT = process.env.PORT || process.env.FRONTEND_PORT || 3001;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Configuración de MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/perxia-eval';
const MONGODB_DATABASE = process.env.MONGODB_DATABASE || 'EVALIA';
const MONGODB_COLLECTION = process.env.MONGODB_COLLECTION || 'push-evaluations-terpel-demo';

let client = null;
let db = null;
let collection = null;

// Middleware
app.use(cors());
app.use(express.json());

// Servir archivos estáticos del frontend en producción
if (NODE_ENV === 'production') {
  const distPath = path.join(__dirname, '../dist');
  app.use(express.static(distPath));
  console.log(`📁 Sirviendo archivos estáticos desde: ${distPath}`);
}

/**
 * Conecta a MongoDB
 */
async function connectToMongoDB() {
  if (db && collection) {
    return { db, collection };
  }

  try {
    console.log('🔌 Conectando a MongoDB...');
    console.log(`📍 URI: ${MONGODB_URI.replace(/\/\/([^:]+):([^@]+)@/, '//$1:****@')}`);
    
    client = new MongoClient(MONGODB_URI);
    await client.connect();
    
    db = client.db(MONGODB_DATABASE);
    collection = db.collection(MONGODB_COLLECTION);
    
    console.log('✅ Conectado a MongoDB exitosamente');
    console.log(`📊 Database: ${MONGODB_DATABASE}`);
    console.log(`📦 Collection: ${MONGODB_COLLECTION}`);
    
    return { db, collection };
  } catch (error) {
    console.error('❌ Error conectando a MongoDB:', error.message);
    throw error;
  }
}

/**
 * GET /api/health
 * Health check endpoint
 */
app.get('/api/health', async (req, res) => {
  try {
    const { collection } = await connectToMongoDB();
    const count = await collection.countDocuments();
    
    res.json({
      success: true,
      message: 'Servicio MongoDB activo',
      mongodb: {
        connected: true,
        database: MONGODB_DATABASE,
        collection: MONGODB_COLLECTION,
        documents: count
      },
      timestamp: new Date()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
      mongodb: {
        connected: false
      }
    });
  }
});

/**
 * GET /api/stats
 * Obtiene estadísticas generales
 */
app.get('/api/stats', async (req, res) => {
  try {
    const { collection } = await connectToMongoDB();
    
    const total = await collection.countDocuments();
    const passed = await collection.countDocuments({ passed: true });
    const failed = await collection.countDocuments({ passed: false });
    
    // Calcular score promedio
    const evaluations = await collection.find().toArray();
    const avgScore = evaluations.length > 0
      ? evaluations.reduce((sum, e) => sum + e.finalScore, 0) / evaluations.length
      : 0;
    
    // Obtener últimas evaluaciones
    const recentEvaluations = await collection
      .find()
      .sort({ createdAt: -1 })
      .limit(5)
      .toArray();
    
    // Estadísticas por rama
    const branchStats = {};
    evaluations.forEach(e => {
      const branch = e.analysis?.branch || 'unknown';
      if (!branchStats[branch]) {
        branchStats[branch] = { total: 0, passed: 0, avgScore: 0, scores: [] };
      }
      branchStats[branch].total++;
      if (e.passed) branchStats[branch].passed++;
      branchStats[branch].scores.push(e.finalScore);
    });
    
    // Calcular promedios por rama
    Object.keys(branchStats).forEach(branch => {
      const scores = branchStats[branch].scores;
      branchStats[branch].avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;
      delete branchStats[branch].scores;
    });
    
    res.json({
      success: true,
      data: {
        total,
        passed,
        failed,
        passRate: total > 0 ? (passed / total * 100) : 0,
        avgScore,
        recentEvaluations,
        branchStats
      }
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * GET /api/evaluations
 * Obtiene todas las evaluaciones con paginación y filtros
 */
app.get('/api/evaluations', async (req, res) => {
  try {
    const { collection } = await connectToMongoDB();
    
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;
    
    // Filtros opcionales
    const filter = {};
    if (req.query.passed !== undefined) {
      filter.passed = req.query.passed === 'true';
    }
    if (req.query.branch) {
      filter['analysis.branch'] = new RegExp(req.query.branch, 'i');
    }
    if (req.query.user) {
      // Buscar por nombre o email del usuario
      filter.$or = [
        { 'analysis.user.name': new RegExp(req.query.user, 'i') },
        { 'analysis.user.email': new RegExp(req.query.user, 'i') }
      ];
    }
    if (req.query.minScore) {
      filter.finalScore = { $gte: parseFloat(req.query.minScore) };
    }
    if (req.query.maxScore) {
      filter.finalScore = { ...filter.finalScore, $lte: parseFloat(req.query.maxScore) };
    }
    
    const evaluations = await collection
      .find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .toArray();
    
    const total = await collection.countDocuments(filter);
    
    res.json({
      success: true,
      data: evaluations,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching evaluations:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * GET /api/evaluations/:id
 * Obtiene una evaluación específica por ID
 */
app.get('/api/evaluations/:id', async (req, res) => {
  try {
    const { collection } = await connectToMongoDB();
    
    const evaluation = await collection.findOne({
      _id: new ObjectId(req.params.id)
    });
    
    if (!evaluation) {
      return res.status(404).json({
        success: false,
        error: 'Evaluación no encontrada'
      });
    }
    
    res.json({
      success: true,
      data: evaluation
    });
  } catch (error) {
    console.error('Error fetching evaluation:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * DELETE /api/evaluations/:id
 * Elimina una evaluación específica
 */
app.delete('/api/evaluations/:id', async (req, res) => {
  try {
    const { collection } = await connectToMongoDB();
    
    const result = await collection.deleteOne({
      _id: new ObjectId(req.params.id)
    });
    
    if (result.deletedCount === 0) {
      return res.status(404).json({
        success: false,
        error: 'Evaluación no encontrada'
      });
    }
    
    res.json({
      success: true,
      message: 'Evaluación eliminada exitosamente'
    });
  } catch (error) {
    console.error('Error deleting evaluation:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Ruta catch-all para SPA (debe ir al final, después de todas las rutas API)
// En Express 5.x, usar un middleware en lugar de una ruta con patrón
if (NODE_ENV === 'production') {
  app.use((req, res, next) => {
    // Si la ruta no comienza con /api, servir el frontend
    if (!req.path.startsWith('/api')) {
      res.sendFile(path.join(__dirname, '../dist/index.html'));
    } else {
      next();
    }
  });
}

// Iniciar servidor
app.listen(PORT, () => {
  console.log('\n' + '='.repeat(60));
  console.log('🔥 Perxia Code Evaluator - Servicio MongoDB');
  console.log('='.repeat(60));
  console.log(`🚀 Servidor corriendo en: http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`📈 Stats: http://localhost:${PORT}/api/stats`);
  console.log(`📋 Evaluations: http://localhost:${PORT}/api/evaluations`);
  console.log('='.repeat(60) + '\n');
  
  // Conectar a MongoDB al iniciar
  connectToMongoDB().catch(err => {
    console.error('❌ Error inicial de conexión a MongoDB:', err.message);
    console.log('⚠️  El servidor seguirá corriendo, intentará conectar con cada request\n');
  });
});

// Cerrar la conexión a MongoDB cuando el proceso termine
process.on('SIGINT', async () => {
  console.log('\n⏳ Cerrando conexión a MongoDB...');
  if (client) {
    await client.close();
    console.log('🔌 Conexión cerrada');
  }
  process.exit(0);
});

process.on('SIGTERM', async () => {
  if (client) {
    await client.close();
  }
  process.exit(0);
});
