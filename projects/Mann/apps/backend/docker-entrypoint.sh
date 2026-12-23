#!/bin/sh
set -e

echo "Syncing MongoDB schema..."
npx prisma db push

echo "Starting Mann backend..."
exec "$@"
