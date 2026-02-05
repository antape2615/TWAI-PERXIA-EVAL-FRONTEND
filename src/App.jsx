import { useState, useEffect } from 'react';
import './App.css';
import terpelLogo from './assets/logo-blanco-terpel.png';

// En producción, la API está en el mismo servidor
// En desarrollo, usar localhost:3001
const API_URL = import.meta.env.VITE_API_URL || 
  (import.meta.env.MODE === 'production' ? '/api' : 'http://localhost:3001/api');

function App() {
  const [stats, setStats] = useState(null);
  const [evaluations, setEvaluations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedEvaluation, setSelectedEvaluation] = useState(null);
  
  // Filtros
  const [filters, setFilters] = useState({
    passed: '',
    branch: '',
    user: '',
    minScore: '',
    maxScore: ''
  });

  // Cargar estadísticas
  useEffect(() => {
    fetchStats();
  }, []);

  // Cargar evaluaciones
  useEffect(() => {
    fetchEvaluations();
  }, [page, filters]);

  const fetchStats = async () => {
    try {
      const response = await fetch(`${API_URL}/stats`);
      const data = await response.json();
      if (data.success) {
        setStats(data.data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const fetchEvaluations = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '10',
        ...Object.fromEntries(
          Object.entries(filters).filter(([_, v]) => v !== '')
        )
      });

      const response = await fetch(`${API_URL}/evaluations?${params}`);
      const data = await response.json();
      
      if (data.success) {
        setEvaluations(data.data);
        setTotalPages(data.pagination.pages);
      }
    } catch (error) {
      console.error('Error fetching evaluations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const resetFilters = () => {
    setFilters({
      passed: '',
      branch: '',
      user: '',
      minScore: '',
      maxScore: ''
    });
    setPage(1);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getScoreClass = (score) => {
    if (score >= 80) return 'high';
    if (score >= 60) return 'medium';
    return 'low';
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>
          <img src={terpelLogo} alt="Terpel" className="header-logo" />
          Perxia Code Evaluator Dashboard
        </h1>
        <p>Sistema de revisión y análisis de calificaciones de código</p>
      </header>

      {/* Estadísticas */}
      {stats && (
        <div className="stats-grid">
          <div className="stat-card primary">
            <h3>Total Evaluaciones</h3>
            <div className="stat-value">{stats.total}</div>
            <div className="stat-subtitle">Todas las evaluaciones</div>
          </div>

          <div className="stat-card success">
            <h3>Aprobadas</h3>
            <div className="stat-value">{stats.passed}</div>
            <div className="stat-subtitle">{stats.passRate.toFixed(1)}% de éxito</div>
          </div>

          <div className="stat-card danger">
            <h3>Rechazadas</h3>
            <div className="stat-value">{stats.failed}</div>
            <div className="stat-subtitle">{(100 - stats.passRate).toFixed(1)}% rechazadas</div>
          </div>

          <div className="stat-card warning">
            <h3>Score Promedio</h3>
            <div className="stat-value">{stats.avgScore.toFixed(1)}</div>
            <div className="stat-subtitle">De 100 puntos</div>
          </div>
        </div>
      )}

      {/* Filtros */}
      <div className="filters">
        <h3>🔍 Filtros de búsqueda</h3>
        <div className="filter-group">
          <div className="filter-item">
            <label>Estado</label>
            <select
              value={filters.passed}
              onChange={(e) => handleFilterChange('passed', e.target.value)}
            >
              <option value="">Todos</option>
              <option value="true">✅ Aprobadas</option>
              <option value="false">❌ Rechazadas</option>
            </select>
          </div>

          <div className="filter-item">
            <label>Rama (Branch)</label>
            <input
              type="text"
              placeholder="ej: main, develop..."
              value={filters.branch}
              onChange={(e) => handleFilterChange('branch', e.target.value)}
            />
          </div>

          <div className="filter-item">
            <label>Usuario</label>
            <input
              type="text"
              placeholder="Nombre o email..."
              value={filters.user}
              onChange={(e) => handleFilterChange('user', e.target.value)}
            />
          </div>

          <div className="filter-item">
            <label>Score Mínimo</label>
            <input
              type="number"
              min="0"
              max="100"
              placeholder="0-100"
              value={filters.minScore}
              onChange={(e) => handleFilterChange('minScore', e.target.value)}
            />
          </div>

          <div className="filter-item">
            <label>Score Máximo</label>
            <input
              type="number"
              min="0"
              max="100"
              placeholder="0-100"
              value={filters.maxScore}
              onChange={(e) => handleFilterChange('maxScore', e.target.value)}
            />
          </div>

          <button className="btn btn-secondary" onClick={resetFilters}>
            Limpiar Filtros
          </button>
        </div>
      </div>

      {/* Lista de Evaluaciones */}
      <div className="evaluations-container">
        <div className="evaluations-header">
          <h2>📊 Evaluaciones Recientes</h2>
          <button className="btn btn-primary" onClick={fetchEvaluations}>
            🔄 Actualizar
          </button>
        </div>

        {loading ? (
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>Cargando evaluaciones...</p>
          </div>
        ) : evaluations.length === 0 ? (
          <div className="empty-state">
            <p>📭 No se encontraron evaluaciones</p>
          </div>
        ) : (
          <>
            {evaluations.map((evaluation) => (
              <div
                key={evaluation._id}
                className={`evaluation-card ${evaluation.passed ? 'passed' : 'failed'}`}
                onClick={() => setSelectedEvaluation(evaluation)}
              >
                <div className="evaluation-header">
                  <div className={`evaluation-status ${evaluation.passed ? 'passed' : 'failed'}`}>
                    <span>{evaluation.passed ? '✅' : '❌'}</span>
                    <span>{evaluation.passed ? 'APROBADA' : 'RECHAZADA'}</span>
                  </div>
                  <div className={`evaluation-score ${getScoreClass(evaluation.finalScore)}`}>
                    {evaluation.finalScore.toFixed(1)}
                  </div>
                </div>

                {evaluation.analysis?.user && (
                  <div className="evaluation-user">
                    <div className="user-avatar">
                      {evaluation.analysis.user.name?.charAt(0).toUpperCase() || '👤'}
                    </div>
                    <div className="user-info">
                      <div className="user-name">{evaluation.analysis.user.name || 'Usuario desconocido'}</div>
                      <div className="user-email">{evaluation.analysis.user.email || ''}</div>
                    </div>
                  </div>
                )}

                <div className="evaluation-info">
                  <div className="info-item">
                    <span className="label">📅 Fecha:</span>
                    <span className="value">{formatDate(evaluation.createdAt)}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">🌿 Rama:</span>
                    <span className="value">{evaluation.analysis?.branch || 'N/A'}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">📁 Archivos:</span>
                    <span className="value">{evaluation.analysis?.filesChanged || 0}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">📝 Commits:</span>
                    <span className="value">{evaluation.analysis?.commits || 0}</span>
                  </div>
                </div>

                {evaluation.metrics && (
                  <div className="evaluation-metrics">
                    <div className="metric-item">
                      <div className="metric-label">Complejidad</div>
                      <div className="metric-value">
                        {evaluation.metrics.complexity?.toFixed(1) || 'N/A'}
                      </div>
                    </div>
                    <div className="metric-item">
                      <div className="metric-label">Nomenclatura</div>
                      <div className="metric-value">
                        {evaluation.metrics.namingScore?.toFixed(1) || 'N/A'}
                      </div>
                    </div>
                    <div className="metric-item">
                      <div className="metric-label">Estructura</div>
                      <div className="metric-value">
                        {evaluation.metrics.structureScore?.toFixed(1) || 'N/A'}
                      </div>
                    </div>
                    <div className="metric-item">
                      <div className="metric-label">Documentación</div>
                      <div className="metric-value">
                        {evaluation.metrics.documentationScore?.toFixed(1) || 'N/A'}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Paginación */}
            <div className="pagination">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                ← Anterior
              </button>
              
              {[...Array(Math.min(5, totalPages))].map((_, i) => {
                const pageNum = i + 1;
                return (
                  <button
                    key={pageNum}
                    onClick={() => setPage(pageNum)}
                    className={page === pageNum ? 'active' : ''}
                  >
                    {pageNum}
                  </button>
                );
              })}
              
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
              >
                Siguiente →
              </button>
            </div>
          </>
        )}
      </div>

      {/* Modal de Detalles */}
      {selectedEvaluation && (
        <EvaluationModal
          evaluation={selectedEvaluation}
          onClose={() => setSelectedEvaluation(null)}
        />
      )}
    </div>
  );
}

function EvaluationModal({ evaluation, onClose }) {
  // Si hay htmlReport, renderizarlo directamente
  if (evaluation.htmlReport) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content html-report" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '1200px', padding: 0 }}>
          <div className="modal-header" style={{ position: 'sticky', top: 0, zIndex: 10, background: 'var(--bg-medium)', borderRadius: '1rem 1rem 0 0' }}>
            <h2>📋 Reporte de Evaluación</h2>
            <button className="modal-close" onClick={onClose}>✕</button>
          </div>
          
          <div 
            dangerouslySetInnerHTML={{ __html: evaluation.htmlReport }}
            style={{ 
              background: 'white',
              borderRadius: '0 0 1rem 1rem',
              overflow: 'auto'
            }}
          />
        </div>
      </div>
    );
  }

  // Fallback al modal original si no hay htmlReport
  const formatDate = (date) => {
    return new Date(date).toLocaleString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>📋 Detalles de la Evaluación</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="evaluation-detail">
          <div className="stat-card" style={{ marginBottom: '1rem' }}>
            <h3>Estado de la Evaluación</h3>
            <div className={`evaluation-status ${evaluation.passed ? 'passed' : 'failed'}`} 
                 style={{ fontSize: '1.5rem', marginTop: '0.5rem' }}>
              <span>{evaluation.passed ? '✅' : '❌'}</span>
              <span>{evaluation.passed ? 'APROBADA' : 'RECHAZADA'}</span>
              <span style={{ marginLeft: '1rem', fontSize: '2rem' }}>
                {evaluation.finalScore.toFixed(1)}/100
              </span>
            </div>
          </div>

          <div className="stats-grid" style={{ marginBottom: '1rem' }}>
            <div className="stat-card">
              <h3>Fecha</h3>
              <div className="stat-value" style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>
                {formatDate(evaluation.createdAt)}
              </div>
            </div>
            <div className="stat-card">
              <h3>Rama</h3>
              <div className="stat-value" style={{ fontSize: '1rem', color: 'var(--primary-yellow)' }}>
                {evaluation.analysis?.branch || 'N/A'}
              </div>
            </div>
            <div className="stat-card">
              <h3>Archivos Modificados</h3>
              <div className="stat-value" style={{ fontSize: '1.5rem' }}>
                {evaluation.analysis?.filesChanged || 0}
              </div>
            </div>
            <div className="stat-card">
              <h3>Commits</h3>
              <div className="stat-value" style={{ fontSize: '1.5rem' }}>
                {evaluation.analysis?.commits || 0}
              </div>
            </div>
          </div>

          {evaluation.metrics && (
            <div className="stat-card" style={{ marginBottom: '1rem' }}>
              <h3>📊 Métricas Detalladas</h3>
              <div className="evaluation-metrics" style={{ marginTop: '1rem' }}>
                <div className="metric-item">
                  <div className="metric-label">Complejidad Ciclomática</div>
                  <div className="metric-value" style={{ fontSize: '1.5rem' }}>
                    {evaluation.metrics.complexity?.toFixed(1) || 'N/A'}
                  </div>
                </div>
                <div className="metric-item">
                  <div className="metric-label">Score de Nomenclatura</div>
                  <div className="metric-value" style={{ fontSize: '1.5rem' }}>
                    {evaluation.metrics.namingScore?.toFixed(1) || 'N/A'}
                  </div>
                </div>
                <div className="metric-item">
                  <div className="metric-label">Score de Estructura</div>
                  <div className="metric-value" style={{ fontSize: '1.5rem' }}>
                    {evaluation.metrics.structureScore?.toFixed(1) || 'N/A'}
                  </div>
                </div>
                <div className="metric-item">
                  <div className="metric-label">Score de Documentación</div>
                  <div className="metric-value" style={{ fontSize: '1.5rem' }}>
                    {evaluation.metrics.documentationScore?.toFixed(1) || 'N/A'}
                  </div>
                </div>
              </div>
            </div>
          )}

          {evaluation.recommendations && evaluation.recommendations.length > 0 && (
            <div className="stat-card">
              <h3>💡 Recomendaciones</h3>
              <ul style={{ marginTop: '1rem', paddingLeft: '1.5rem', color: 'var(--text-secondary)' }}>
                {evaluation.recommendations.map((rec, idx) => (
                  <li key={idx} style={{ marginBottom: '0.5rem' }}>{rec}</li>
                ))}
              </ul>
            </div>
          )}

          {evaluation.analysis?.filesAnalysis && evaluation.analysis.filesAnalysis.length > 0 && (
            <div className="stat-card" style={{ marginTop: '1rem' }}>
              <h3>📁 Archivos Analizados</h3>
              <div style={{ marginTop: '1rem', maxHeight: '200px', overflowY: 'auto' }}>
                {evaluation.analysis.filesAnalysis.map((file, idx) => (
                  <div key={idx} style={{ 
                    padding: '0.5rem',
                    background: 'var(--bg-dark)',
                    marginBottom: '0.5rem',
                    borderRadius: '0.5rem',
                    fontSize: '0.9rem'
                  }}>
                    <div style={{ color: 'var(--primary-yellow)', fontWeight: '600' }}>
                      {file.file}
                    </div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                      +{file.additions || 0} -{file.deletions || 0} líneas
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
          <button className="btn btn-secondary" onClick={onClose}>
            Cerrar
        </button>
        </div>
      </div>
    </div>
  );
}

export default App;
