# Member 2: Sales and Payments

**Name:** ____________
**GitHub username:** ____________
**Branch:** `feature/sales-payments`

## Responsibilities
- Sales recording and sales history
- Stock deduction on each sale
- Payment tracking
- Customer debts and outstanding balances

## Your folders and files
- `frontend/src/features/sales/`
- `frontend/src/features/customers/`
- `frontend/src/features/payments/`
- `frontend/src/features/debts/`

## Tasks, in order
- [ ] Review and test the existing Sales page
- [ ] Add customer records
- [ ] Support paid, part-paid and unpaid sales
- [ ] Record later payments and show each customer's balance

## Done when
- A sale cannot exceed available stock
- Sale and stock change succeed or fail together
- Balance equals sale total minus payments
- Your work is tested and merged into develop through a pull request

## Coordinate with
- Member 1: ask before changing database/db.ts or App.tsx
- Member 3: agree the fields for sales, customers and payments

## Start work
```
git switch develop
git pull origin develop
git switch -c feature/sales-payments
```

## Submit work
```
git status
git add .
git commit -m "Describe your change"
git push -u origin feature/sales-payments
```
Then open a pull request into `develop`. Do not push to `main` or `develop`, and never commit `.env` files or passwords.
