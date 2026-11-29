# Deployment

## Backend
1. Provision PostgreSQL.
2. Set `SECRET_KEY`, `DATABASE_URL`, `ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`, and `CSRF_TRUSTED_ORIGINS`.
3. Install `backend/requirements/production.txt`.
4. Run `python manage.py migrate` and `python manage.py seed_vehicles`.
5. Run `gunicorn config.wsgi:application --bind 0.0.0.0:8000 --workers 3`.

## Frontend
1. Set `VITE_API_BASE_URL` to your deployed API base, e.g. `https://api.example.com/api/v1`.
2. Run `npm install` and `npm run build`.
3. Deploy the generated `dist/` directory to a static host.

## Docker
From the project root:
```bash
docker compose up --build
```
