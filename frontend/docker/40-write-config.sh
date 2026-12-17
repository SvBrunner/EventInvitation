#!/bin/sh
# Generiert config.js beim Containerstart aus API_BASE_URL.
set -eu

API_BASE_URL="${API_BASE_URL:-http://localhost:5162}"

cat > /usr/share/nginx/html/scripts/config.js <<EOF
window.APP_CONFIG = {
    apiBaseUrl: "${API_BASE_URL}"
};
EOF
