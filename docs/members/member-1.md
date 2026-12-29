# Member 1: Frontend and Inventory

**Name:** ____________
**GitHub username:** ____________
**Branch:** `feature/frontend-inventory`

## Responsibilities
- Dashboard and navigation
- Product and inventory management
- Offline-first frontend foundation
- UI consistency and integration

## Your folders and files
- `frontend/src/App.tsx`
- `frontend/src/App.css`
- `frontend/src/features/inventory/`

## Tasks, in order
- [ ] Check that add, edit and delete product work and survive a refresh
- [ ] Connect the dashboard cards to real data instead of sample figures
- [ ] Make every page usable on a phone screen
- [ ] Make the app open without internet after its first load (the local database alone does not do this)

## Done when
- Dashboard figures match the saved records
- Your work is tested and merged into develop through a pull request

## Coordinate with
- Member 2: dashboard needs sales and debt figures
- Member 4: offline loading affects deployment

## Start work
```
git switch develop
git pull origin develop
git switch -c feature/frontend-inventory
```

## Submit work
```
git status
git add .
git commit -m "Describe your change"
git push -u origin feature/frontend-inventory
```
Then open a pull request into `develop`. Do not push to `main` or `develop`, and never commit `.env` files or passwords.
