# Member 4: Cloud, DevOps and Testing

**Name:** ______________
**Branch:** `feature/aws-devops`

## Responsibilities
- AWS infrastructure and deployment
- GitHub Actions (CI/CD)
- Overall testing, monitoring and backups

## Your folders
`.github/workflows/`, `infra/`, `docs/`

## First tasks
- [ ] Add a workflow running `npm run lint` and `npm run build` on pull requests
- [ ] Write a test checklist for the whole app
- [ ] Propose an AWS plan and cost estimate for team approval before creating resources

## Done when
- Pull requests are checked automatically
- No passwords or keys are in the repository
- The deployed app opens and backups can be restored

## Dependencies
Deployment needs the backend from Member 3.

## Git workflow
Start (first time only):

```
git switch develop
git pull origin develop
git switch -c feature/aws-devops
```

Submit your work:

```
git status
git add .
git commit -m "Describe your change"
git push -u origin feature/aws-devops
```

Then open a pull request into `develop`. The project leader reviews it.

## Rules
- Do not push directly to `main` or `develop`.
- Ask before editing another member's files or the shared files.
- Never commit passwords, access keys or `.env` files.
