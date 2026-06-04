#!/bin/bash
# Build complet du projet (backend + mobile)
set -euo pipefail

echo "=== Build NG-Fields ==="

# Backend
echo "🔨 Build backend..."
cd apps/ng-fields-api
./mvnw clean verify -DskipTests=false
echo "✅ Backend build OK"

# Mobile (si le dossier existe)
if [ -d "../mobile" ]; then
    echo "🔨 Build mobile..."
    cd ../mobile
    flutter pub get
    flutter analyze
    flutter test
    echo "✅ Mobile build OK"
else
    echo "⚠ App mobile pas encore créée"
fi

echo ""
echo "=== Build terminé ==="
