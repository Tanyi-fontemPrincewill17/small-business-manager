# Member 3: Backend and Database

**Name:** ____________
**GitHub username:** ____________
**Branch:** `feature/backend-api`

## Responsibilities
- FastAPI backend
- PostgreSQL database
- API development and data validation
- Offline-to-online synchronisation

## Your folders and files
- `backend/`

## Tasks, in order
- [ ] Set up FastAPI with a health-check endpoint and requirements.txt
- [ ] Design PostgreSQL tables matching the frontend data
- [ ] Add login so each business sees only its own data
- [ ] Build product, sale, customer and payment endpoints
- [ ] Design sync using clientId so retries do not create duplicates

## Done when
- API rejects invalid data
- Sending the same record twice saves it once
- A .env.example exists and no secrets are committed
- Your work is tested and merged into develop through a pull request

## Coordinate with
- Members 1 and 2: agree data fields and API format
- Member 4: share run instructions and environment variables

## Start work
```
git switch develop
git pull origin develop
git switch -c feature/backend-api
```

## Submit work
```
git status
git add .
git commit -m "Describe your change"
git push -u origin feature/backend-api
```
Then open a pull request into `develop`. Do not push to `main` or `develop`, and never commit `.env` files or passwords.
