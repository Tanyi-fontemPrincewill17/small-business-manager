# Member 1: Project Leader: Frontend and Inventory

**Name:** ______________
**Branch:** `feature/frontend-inventory`

## Responsibilities
- Dashboard, navigation and consistent page design
- Product and inventory management (add, edit, delete, low stock)
- Own the shared files `App.tsx`, `App.css` and `db.ts`
- Review pull requests and integrate everyone's work

## Your folders
`frontend/src/features/inventory/`, `frontend/src/features/dashboard/`, shared files

## First tasks
- [ ] Push the current app and inventory work so the team can start from it
- [ ] Replace sample dashboard figures with real data
- [ ] Agree the data fields with Members 2, 3 and 5

## Done when
- Products persist after a refresh
- Dashboard totals match the saved records

## Dependencies
Needs sales data from Member 2 and debt data from Member 5.

## Git workflow
Start (first time only):

```
git switch develop
git pull origin develop
git switch -c feature/frontend-inventory
```

Submit your work:

```
git status
git add .
git commit -m "Describe your change"
git push -u origin feature/frontend-inventory
```

Then open a pull request into `develop`. The project leader reviews it.

## Rules
- Do not push directly to `main` or `develop`.
- Ask before editing another member's files or the shared files.
- Never commit passwords, access keys or `.env` files.
