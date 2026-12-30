# Member 3: Backend and Database

**Name:** ______________
**Branch:** `feature/backend-api`

## Responsibilities
- FastAPI backend and PostgreSQL database
- APIs for products, sales, customers and payments
- Data validation and offline-to-online synchronisation

## Your folders
`backend/`

## First tasks
- [ ] Set up FastAPI and add `requirements.txt`
- [ ] Design the database tables using the same fields as the frontend
- [ ] Build the APIs, then synchronisation using `clientId`

## Done when
- Invalid data is rejected
- Sending the same record twice does not duplicate it
- Setup steps are written in `backend/README.md`

## Dependencies
Needs agreed data fields from Members 1, 2 and 5.

## Git workflow
Start (first time only):

```
git switch develop
git pull origin develop
git switch -c feature/backend-api
```

Submit your work:

```
git status
git add .
git commit -m "Describe your change"
git push -u origin feature/backend-api
```

Then open a pull request into `develop`. The project leader reviews it.

## Rules
- Do not push directly to `main` or `develop`.
- Ask before editing another member's files or the shared files.
- Never commit passwords, access keys or `.env` files.
