# Member 4: Cloud, DevOps and Testing

**Name:** ____________
**GitHub username:** ____________
**Branch:** `feature/aws-devops`

## Responsibilities
- AWS infrastructure
- GitHub Actions and CI/CD
- Deployment
- Testing, quality assurance, monitoring, backups and documentation

## Your folders and files
- `.github/workflows/`
- `infrastructure/`
- `docs/`

## Tasks, in order
- [ ] Add a GitHub Actions check that runs npm run lint and npm run build on pull requests
- [ ] Write a test checklist for inventory and sales
- [ ] Propose AWS services and estimated cost for team approval
- [ ] Deploy the app, then set up monitoring and backups
- [ ] Write the README and demonstration steps

## Done when
- Pull requests are checked automatically
- The deployed app works from another device
- A database backup has been restored successfully
- No paid resource created without approval
- Your work is tested and merged into develop through a pull request

## Coordinate with
- Member 3: backend run instructions
- All members: report bugs to the owner of the feature

## Start work
```
git switch develop
git pull origin develop
git switch -c feature/aws-devops
```

## Submit work
```
git status
git add .
git commit -m "Describe your change"
git push -u origin feature/aws-devops
```
Then open a pull request into `develop`. Do not push to `main` or `develop`, and never commit `.env` files or passwords.
