#!/bin/bash
# Initialiser la base de données (schéma + seed data)
set -euo pipefail

DB_HOST="${DB_HOST:-localhost}"
DB_PORT="${DB_PORT:-5432}"
DB_NAME="${DB_NAME:-ngfields}"
DB_USER="${DB_USER:-ngfields}"

echo "=== Seed Database: $DB_NAME @ $DB_HOST:$DB_PORT ==="

# Appliquer le schéma
echo "📦 Application du schéma..."
PGPASSWORD="${DB_PASSWORD}" psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" \
    -f "../infra/supabase/schema.sql"

# Appliquer les données de test
echo "🌱 Insertion des données de test..."
PGPASSWORD="${DB_PASSWORD}" psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" \
    -f "../infra/supabase/seed.sql"

echo "✅ Base initialisée"
