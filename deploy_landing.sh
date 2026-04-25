#!/usr/bin/env bash
set -euo pipefail

APP_DIR="/opt/DecorMiniAppBot"
LANDINGS_ROOT="/srv/landings"
DOMAIN_BASE="radzhabov-dev.ru"
SITE=""
SOURCE_DIR=""
FQDN=""
SERVER_IP=""
SPA_MODE="false"
SKIP_DNS_CHECK="false"

usage() {
  cat <<'EOF'
Usage:
  deploy_landing.sh --site <name> --source <dir> [options]

Required:
  --site <name>        Subdomain prefix (example: barber)
  --source <dir>       Local directory on the server with site files

Options:
  --domain-base <d>    Base domain (default: radzhabov-dev.ru)
  --fqdn <host>        Full host override (example: promo.example.com)
  --app-dir <path>     Deploy app dir with compose/Caddyfile (default: /opt/DecorMiniAppBot)
  --landings-root <p>  Root for static sites (default: /srv/landings)
  --server-ip <ip>     Expected server IP for DNS check (optional)
  --spa                Enable SPA fallback: try_files {path} /index.html
  --skip-dns-check     Skip public DNS check
  -h, --help           Show help

Examples:
  ./scripts/deploy_landing.sh --site barber --source ~/barber-upload --server-ip 82.26.152.193
  ./scripts/deploy_landing.sh --site promo --source /tmp/promo --domain-base example.com --spa
EOF
}

require_cmd() {
  command -v "$1" >/dev/null 2>&1 || {
    echo "Error: required command not found: $1" >&2
    exit 1
  }
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --site)
      SITE="${2:-}"
      shift 2
      ;;
    --source)
      SOURCE_DIR="${2:-}"
      shift 2
      ;;
    --domain-base)
      DOMAIN_BASE="${2:-}"
      shift 2
      ;;
    --fqdn)
      FQDN="${2:-}"
      shift 2
      ;;
    --app-dir)
      APP_DIR="${2:-}"
      shift 2
      ;;
    --landings-root)
      LANDINGS_ROOT="${2:-}"
      shift 2
      ;;
    --server-ip)
      SERVER_IP="${2:-}"
      shift 2
      ;;
    --spa)
      SPA_MODE="true"
      shift
      ;;
    --skip-dns-check)
      SKIP_DNS_CHECK="true"
      shift
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "Error: unknown argument: $1" >&2
      usage
      exit 1
      ;;
  esac
done

if [[ -z "$SITE" ]]; then
  echo "Error: --site is required" >&2
  usage
  exit 1
fi

if [[ -z "$SOURCE_DIR" ]]; then
  echo "Error: --source is required" >&2
  usage
  exit 1
fi

if [[ -z "$FQDN" ]]; then
  FQDN="${SITE}.${DOMAIN_BASE}"
fi

TARGET_DIR="${LANDINGS_ROOT}/${SITE}"
COMPOSE_FILE="${APP_DIR}/docker-compose.yml"
CADDY_FILE="${APP_DIR}/Caddyfile"

require_cmd rsync
require_cmd awk
require_cmd grep
require_cmd sed
require_cmd docker

if [[ ! -d "$SOURCE_DIR" ]]; then
  echo "Error: source directory does not exist: $SOURCE_DIR" >&2
  exit 1
fi

if [[ ! -f "$COMPOSE_FILE" ]]; then
  echo "Error: compose file not found: $COMPOSE_FILE" >&2
  exit 1
fi

if [[ ! -f "$CADDY_FILE" ]]; then
  echo "Error: Caddyfile not found: $CADDY_FILE" >&2
  exit 1
fi

if [[ "$SKIP_DNS_CHECK" != "true" ]]; then
  if command -v dig >/dev/null 2>&1; then
    echo "Checking DNS for ${FQDN} via 8.8.8.8..."
    RESOLVED_IPS="$(dig +short A "$FQDN" @8.8.8.8 | tr '\n' ' ' | sed 's/[[:space:]]*$//')"
    if [[ -z "$RESOLVED_IPS" ]]; then
      echo "Warning: ${FQDN} does not resolve publicly yet (8.8.8.8)." >&2
    else
      echo "DNS A records: ${RESOLVED_IPS}"
      if [[ -n "$SERVER_IP" ]]; then
        if [[ " $RESOLVED_IPS " != *" $SERVER_IP "* ]]; then
          echo "Warning: DNS does not include expected IP ${SERVER_IP}." >&2
        fi
      fi
    fi
  else
    echo "Warning: dig not found, skipping DNS check." >&2
  fi
fi

BACKUP_DIR="${APP_DIR}/backups/landing-deploy-$(date +%Y%m%d-%H%M%S)-${SITE}"
echo "Creating backups in ${BACKUP_DIR} ..."
mkdir -p "$BACKUP_DIR"
cp "$COMPOSE_FILE" "$BACKUP_DIR/docker-compose.yml.bak"
cp "$CADDY_FILE" "$BACKUP_DIR/Caddyfile.bak"

echo "Syncing site files to ${TARGET_DIR} ..."
mkdir -p "$TARGET_DIR"
rsync -av --delete "${SOURCE_DIR%/}/" "${TARGET_DIR}/"

echo "Ensuring caddy has static volume mount ..."
if ! grep -q '/srv/landings:/srv/landings:ro' "$COMPOSE_FILE"; then
  TMP_COMPOSE="$(mktemp)"
  if awk '
    {
      print
      if ($0 ~ /- caddy_config:\/config/ && inserted == 0) {
        print "      - /srv/landings:/srv/landings:ro"
        inserted = 1
      }
    }
    END {
      if (inserted == 0) exit 42
    }
  ' "$COMPOSE_FILE" >"$TMP_COMPOSE"; then
    cp "$TMP_COMPOSE" "$COMPOSE_FILE"
  else
    rm -f "$TMP_COMPOSE"
    echo "Error: could not insert /srv/landings volume into $COMPOSE_FILE" >&2
    exit 1
  fi
  rm -f "$TMP_COMPOSE"
else
  echo "Volume mount already exists."
fi

if [[ "$SPA_MODE" == "true" ]]; then
  LANDING_BLOCK="${FQDN} {
    encode zstd gzip
    root * ${TARGET_DIR}
    try_files {path} /index.html
    file_server
}"
else
  LANDING_BLOCK="${FQDN} {
    encode zstd gzip
    root * ${TARGET_DIR}
    file_server
}"
fi

START_MARKER="# BEGIN MANAGED LANDING ${FQDN}"
END_MARKER="# END MANAGED LANDING ${FQDN}"
TMP_CADDY="$(mktemp)"

awk -v start="$START_MARKER" -v end="$END_MARKER" -v block="$LANDING_BLOCK" '
  BEGIN { inside=0; done=0 }
  {
    if ($0 == start) {
      if (!done) {
        print start
        print block
        print end
        done=1
      }
      inside=1
      next
    }
    if ($0 == end) {
      inside=0
      next
    }
    if (!inside) print
  }
  END {
    if (!done) {
      print ""
      print start
      print block
      print end
    }
  }
' "$CADDY_FILE" >"$TMP_CADDY"

cp "$TMP_CADDY" "$CADDY_FILE"
rm -f "$TMP_CADDY"

echo "Deploying compose stack ..."
cd "$APP_DIR"
docker compose up -d --build --force-recreate

echo "Checking caddy logs ..."
docker compose logs --tail=80 caddy

echo "Quick check:"
echo "  curl -I https://${FQDN}"
echo "Done. Landing ${FQDN} is configured."
