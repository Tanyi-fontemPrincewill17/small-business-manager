# Member 2: Sales and Payments

**Name:** ______________
**Branch:** `feature/sales-payments`

## Responsibilities
- Sales recording and sales history
- Stock deduction when a sale is saved
- Payment tracking: paid, part-paid and unpaid

## Your folders
`frontend/src/features/sales/`, `frontend/src/features/payments/`

## First tasks
- [ ] Take over the Sales page and test it
- [ ] Add amount paid and payment method to each sale
- [ ] Build the Payments page

## Done when
- A sale larger than available stock is refused
- Stock and sale are saved together or not at all
- Balance = total minus amount paid

## Dependencies
Needs `db.ts` changes from Member 1. Agree sale and customer fields with Member 5.

## Git workflow
Start (first time only):

```
git switch develop
git pull origin develop
git switch -c feature/sales-payments
```

Submit your work:

```
git status
git add .
git commit -m "Describe your change"
git push -u origin feature/sales-payments
```

Then open a pull request into `develop`. The project leader reviews it.

## Rules
- Do not push directly to `main` or `develop`.
- Ask before editing another member's files or the shared files.
- Never commit passwords, access keys or `.env` files.
