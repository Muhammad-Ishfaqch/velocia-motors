# VÉLOCIA MOTORS — Full-Stack Project

This package combines the original React/Vite VÉLOCIA MOTORS frontend with a Django REST backend. The existing visual design is preserved; only the minimum frontend logic needed for API integration was added.

## Stack
- Frontend: React 18 + Vite + Bootstrap 5 + existing custom CSS/theme
- Backend: Django 5.2 + Django REST Framework
- Database: SQLite for local development; PostgreSQL for production
- API docs: `/api/docs/`

## Local setup

### Backend
```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate
# macOS/Linux: source venv/bin/activate
pip install -r requirements/development.txt
python manage.py migrate
python manage.py seed_vehicles
python manage.py runserver
```

### Frontend
```bash
npm install
npm run dev
```

The frontend defaults to `http://localhost:8000/api/v1`. To override it, create `.env` with `VITE_API_BASE_URL=...`.

## API
- `GET /api/health/`
- `GET /api/v1/vehicles/`
- `GET /api/v1/vehicles/{slug}/`
- `POST /api/v1/vehicles/compare/`
- `POST /api/v1/vehicles/{slug}/configure/`
- `POST /api/v1/matcher/`
- `POST /api/v1/financing/calculate/`
- `POST /api/v1/test-drives/`
- `POST /api/v1/inquiries/`
- `POST /api/v1/auth/register/`
- `POST /api/v1/auth/login/`
- `POST /api/v1/auth/refresh/`
- `GET /api/v1/auth/me/`

## Production
Use PostgreSQL, a real `SECRET_KEY`, correct `ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`, HTTPS, and a managed media store for uploaded assets if you add local uploads. `backend/Dockerfile` and root `docker-compose.yml` are included.
