#!/bin/bash

# Eliminar archivos de lock antiguos que puedan causar conflictos
rm -f package-lock.json yarn.lock pnpm-lock.yaml

# Instalar dependencias con npm
npm install --legacy-peer-deps

# Build del proyecto
npm run build