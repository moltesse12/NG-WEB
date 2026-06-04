#!/bin/bash
# Déploiement NG-Fields
set -euo pipefail

ENV="${1:-staging}"
echo "=== Déploiement [$ENV] ==="

case "$ENV" in
  staging)
    echo "🚀 Déploiement staging..."
    # Build backend
    cd apps/ng-fields-api
    ./mvnw clean package -DskipTests
    # Déploiement (à adapter selon l'infra cible)
    echo "ℹ Commande de déploiement à configurer (Fly.io / Render / VPS)"
    ;;
  production)
    echo "🚀 Déploiement production..."
    echo "⚠ À implémenter"
    ;;
  *)
    echo "Usage: $0 {staging|production}"
    exit 1
    ;;
esac

echo "✅ Déploiement [$ENV] terminé"
