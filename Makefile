.PHONY: init run stop clean help logs build db-logs shell

help:
	@echo "Backlog Manager - Makefile Commands"
	@echo "===================================="
	@echo ""
	@echo "  make init              Initialize project (docker setup)"
	@echo "  make run               Start dev server (docker-compose up)"
	@echo "  make stop              Stop dev server and containers"
	@echo "  make clean             Remove containers, volumes, and clean cache"
	@echo "  make logs              View dev server logs"
	@echo "  make db-logs           View database logs"
	@echo "  make shell             Open shell in running payload container"
	@echo "  make build             Build docker images"
	@echo ""
	@echo "Quick start:"
	@echo "  make init && make run"
	@echo ""

init:
	@echo "Initializing project..."
	docker-compose down -v 2>/dev/null || true
	docker-compose up -d
	@echo "✓ Docker containers started"
	@echo "✓ Access: http://localhost:3000"
	@echo "✓ Admin: http://localhost:3000/admin"

run:
	@echo "Starting dev server..."
	docker-compose up

stop:
	@echo "Stopping containers..."
	docker-compose stop
	@echo "✓ Containers stopped"

clean:
	@echo "Cleaning up..."
	docker-compose down -v
	rm -rf .next node_modules
	@echo "✓ Containers removed"
	@echo "✓ Volumes deleted"
	@echo "✓ Cache cleared"

build:
	@echo "Building docker images..."
	docker-compose build --no-cache

logs:
	docker-compose logs -f payload

db-logs:
	docker-compose logs -f postgres

shell:
	docker-compose exec payload sh

ps:
	docker-compose ps

restart:
	@echo "Restarting containers..."
	docker-compose restart
	@echo "✓ Containers restarted"
