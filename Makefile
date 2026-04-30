.PHONY: help build up down test lint migrate detect-incident isolate-asset

help:
	@echo "Ransomware Response Runbook - Management Commands"
	@echo "-----------------------------------------------"
	@echo "build              : Build all service containers"
	@echo "up                 : Start all services in the background"
	@echo "down               : Stop all services"
	@echo "test               : Run all tests (Unit + Integration)"
	@echo "lint               : Run linting checks"
	@echo "migrate            : Run database migrations"
	@echo "detect-incident    : Simulate incident detection signal"
	@echo "isolate-asset      : Execute simulated asset isolation"

build:
	docker-compose build

up:
	docker-compose up -d

down:
	docker-compose down

test:
	pytest tests/unit tests/integration
	npm test --prefix apps/web

lint:
	flake8 apps/api apps/worker core
	npm run lint --prefix apps/web

migrate:
	docker-compose exec api alembic upgrade head

detect-incident:
	docker-compose exec api python scripts/detect/run.py --type "file_encryption_spike"

isolate-asset:
	docker-compose exec api python scripts/isolate/run.py --asset-id "wkstn-4421"
