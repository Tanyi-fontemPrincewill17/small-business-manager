# Member 5: Customers, Debts and Reports

**Name:** ______________
**Branch:** `feature/customers-debts-reports`

## Responsibilities
- Customer records
- Debts and outstanding balances
- Sales, stock and profit reports

## Your folders
`frontend/src/features/customers/`, `frontend/src/features/debts/`, `frontend/src/features/reports/`

## First tasks
- [ ] Build the Customers page
- [ ] Show what each customer owes
- [ ] Build reports by day, week and month

## Done when
- Customers persist after a refresh
- Debts match unpaid sale balances
- Report totals match the sales history

## Dependencies
Needs sale and payment data from Member 2 and `db.ts` changes from Member 1.

## Git workflow
Start (first time only):

```
git switch develop
git pull origin develop
git switch -c feature/customers-debts-reports
```

Submit your work:

```
git status
git add .
git commit -m "Describe your change"
git push -u origin feature/customers-debts-reports
```

Then open a pull request into `develop`. The project leader reviews it.

## Rules
- Do not push directly to `main` or `develop`.
- Ask before editing another member's files or the shared files.
- Never commit passwords, access keys or `.env` files.
