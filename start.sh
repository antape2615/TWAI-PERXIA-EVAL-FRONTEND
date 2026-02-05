#!/bin/bash

# Script para iniciar el sistema completo de Perxia Code Evaluator
# El frontend se conecta DIRECTAMENTE a MongoDB

echo "🔥 Iniciando Perxia Code Evaluator..."
echo ""

# Colores
RED='\033[0;31m'
YELLOW='\033[1;33m'
GREEN='\033[0;32m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Verificar si el backend está disponible para obtener configuración
BACKEND_DIR="../TWAI-PERXIA-EVAL-BACKEND"

if [ ! -d "$BACKEND_DIR" ]; then
    echo -e "${YELLOW}⚠️  Backend no encontrado en: $BACKEND_DIR${NC}"
    echo -e "${YELLOW}⚠️  Asegúrate de configurar MongoDB en .env${NC}"
else
    echo -e "${GREEN}✅ Backend encontrado (para leer configuración)${NC}"
fi

echo ""
echo -e "${CYAN}════════════════════════════════════════${NC}"
echo -e "${CYAN}   Conexión Directa a MongoDB${NC}"
echo -e "${CYAN}════════════════════════════════════════${NC}"
echo ""
echo -e "${YELLOW}Este sistema se conecta DIRECTAMENTE a MongoDB${NC}"
echo -e "${YELLOW}No requiere el backend API del proyecto${NC}"
echo ""

# Iniciar servidor MongoDB del frontend
echo -e "${GREEN}📡 Iniciando servidor MongoDB...${NC}"
echo "Puerto: 3001"
echo ""

# Iniciar servidor MongoDB en background
npm run server > mongodb-service.log 2>&1 &
MONGODB_PID=$!

echo "Servidor PID: $MONGODB_PID"
sleep 4

# Verificar si el servidor está corriendo
if ps -p $MONGODB_PID > /dev/null; then
    echo -e "${GREEN}✅ Servidor MongoDB iniciado correctamente${NC}"
    echo "Logs: mongodb-service.log"
    echo ""
    
    # Verificar conexión
    sleep 1
    if curl -s http://localhost:3001/api/health > /dev/null 2>&1; then
        echo -e "${GREEN}✅ Conexión a MongoDB verificada${NC}"
    else
        echo -e "${YELLOW}⚠️  Verifica la conexión a MongoDB${NC}"
    fi
else
    echo -e "${RED}❌ Error al iniciar el servidor${NC}"
    echo "Revisa el archivo mongodb-service.log para más detalles"
    exit 1
fi

echo ""
echo -e "${GREEN}🚀 Iniciando Frontend...${NC}"
echo "Puerto: 5173"
echo ""
echo -e "${CYAN}════════════════════════════════════════${NC}"
echo -e "${GREEN}✅ Sistema iniciado correctamente${NC}"
echo -e "${CYAN}════════════════════════════════════════${NC}"
echo -e "Frontend: ${GREEN}http://localhost:5173${NC}"
echo -e "API: ${GREEN}http://localhost:3001${NC}"
echo -e "${CYAN}════════════════════════════════════════${NC}"
echo ""
echo -e "${YELLOW}Presiona Ctrl+C para detener todos los servicios${NC}"
echo ""

npm run dev

# Limpiar al salir
if [ ! -z "$MONGODB_PID" ]; then
    echo ""
    echo -e "${YELLOW}Deteniendo servicios...${NC}"
    kill $MONGODB_PID 2>/dev/null
    echo -e "${GREEN}✅ Servicios detenidos${NC}"
fi
