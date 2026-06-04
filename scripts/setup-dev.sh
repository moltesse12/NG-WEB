#!/bin/bash
# Setup environnement de développement NG-Fields
set -euo pipefail

echo "=== Setup NG-Fields Dev Environment ==="

# 1. Vérifier les prérequis
command -v docker >/dev/null 2>&1 || { echo "Docker est requis"; exit 1; }
command -v java >/dev/null 2>&1 || { echo "Java 17+ est requis"; exit 1; }
command -v flutter >/dev/null 2>&1 || echo "⚠ Flutter non trouvé (optionnel pour le backend)"
command -v mvn >/dev/null 2>&1 || echo "⚠ Maven non trouvé (le wrapper est fourni)"

# 2. Copier .env si pas présent
if [ ! -f ../.env ]; then
    cp ../.env.example ../.env
    echo "✅ .env créé depuis .env.example (à personnaliser)"
fi

# 3. Démarrer les services infra
echo "🚀 Démarrage des services (PostgreSQL + Redis + Keycloak)..."
cd ../infra
docker compose up -d
echo "⏳ Attente que Keycloak soit prêt..."
sleep 10

# 4. Appliquer le schéma Supabase (si Supabase est utilisé)
if [ -n "${SUPABASE_URL:-}" ]; then
    echo "📦 Connexion Supabase détectée"
else
    echo "📦 Mode dev local — PostgreSQL via Docker"
fi

# 5. Lancer le backend
echo "🚀 Démarrage du backend Spring Boot..."
cd ../apps/ng-fields-api
./mvnw spring-boot:run &
BACKEND_PID=$!
echo "Backend PID: $BACKEND_PID"

echo ""
echo "=== Setup terminé ==="
echo "Backend: http://localhost:8081"
echo "Swagger: http://localhost:8081/swagger-ui.html"
echo "Keycloak: http://localhost:8080"
echo ""
echo "Pour lancer le mobile: cd apps/mobile && flutter run"
