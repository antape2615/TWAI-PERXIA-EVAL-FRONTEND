#!/bin/bash

# Script de build para Render
echo "🚀 Iniciando build para Render..."

# Instalar dependencias
echo "📦 Instalando dependencias..."
npm install

# Build del frontend
echo "🔨 Compilando frontend..."
npm run build

echo "✅ Build completado!"
