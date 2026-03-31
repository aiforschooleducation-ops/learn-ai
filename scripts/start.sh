#!/bin/bash
# learn-ai startup script
# Starts Docker Desktop → containers → app

PROJECT_DIR="/Users/nick/dev/projects/learn-ai"
LOG="/tmp/learn-ai-start.log"

log() { echo "[$(date '+%H:%M:%S')] $*" | tee -a "$LOG"; }

> "$LOG"
log "=== learn-ai startup ==="

# 1. Start Docker Desktop if daemon isn't responding
if ! docker info &>/dev/null 2>&1; then
    log "Docker not running — launching Docker Desktop..."
    open -a Docker
    log "Waiting for Docker daemon (up to 90s)..."
    for i in $(seq 1 30); do
        sleep 3
        if docker info &>/dev/null 2>&1; then
            log "Docker is ready."
            break
        fi
        if [ "$i" -eq 30 ]; then
            log "ERROR: Docker did not start in time. Aborting."
            exit 1
        fi
        log "  still waiting... ($((i * 3))s)"
    done
else
    log "Docker is already running."
fi

# 2. Start containers (idempotent — already-running containers are skipped)
log "Starting containers (postgres + mongo)..."
cd "$PROJECT_DIR"
docker compose up -d 2>&1 | tee -a "$LOG"

# 3. Wait for Postgres to be ready
log "Waiting for Postgres..."
for i in $(seq 1 20); do
    if docker compose exec -T postgres pg_isready -U learnai &>/dev/null 2>&1; then
        log "Postgres is ready."
        break
    fi
    sleep 2
    if [ "$i" -eq 20 ]; then
        log "WARNING: Postgres did not become ready — continuing anyway."
    fi
done

# 4. Kill any previous dev processes on ports 3000/3001/5173
log "Cleaning up old processes on ports 3000, 3001, 5173..."
for port in 3000 3001 5173; do
    pids=$(lsof -ti tcp:"$port" 2>/dev/null)
    for pid in $pids; do
        comm=$(ps -p "$pid" -o comm= 2>/dev/null || true)
        if echo "$comm" | grep -q "node"; then
            log "  Killing node PID $pid on port $port..."
            kill -9 "$pid" 2>/dev/null || true
        fi
    done
done
sleep 2

# 5. Start server and client as separate background processes
APP_LOG="/tmp/learn-ai-app.log"
log "Starting server (logs → $APP_LOG)..."
cd "$PROJECT_DIR"
nohup npm run dev --workspace=server >> "$APP_LOG" 2>&1 &
SERVER_PID=$!
log "Server started (PID: $SERVER_PID)"

sleep 3

log "Starting client (logs → $APP_LOG)..."
nohup npm run dev --workspace=client >> "$APP_LOG" 2>&1 &
CLIENT_PID=$!
log "Client started (PID: $CLIENT_PID)"

# 6. Wait for Vite to come up
sleep 5
if grep -q "Local:" "$APP_LOG" 2>/dev/null; then
    URL=$(grep "Local:" "$APP_LOG" | tail -1 | sed 's/.*Local: *//')
    log "Frontend ready at $URL"
else
    log "App is starting — tail logs: tail -f $APP_LOG"
fi

log "=== Startup complete. App log: tail -f $APP_LOG ==="
