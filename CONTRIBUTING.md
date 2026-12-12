# Make your first pull request

A **branch** is your copy of the work in progress. A **commit** saves a checkpoint on your computer. A **push** sends those checkpoints to GitHub. A **pull request** lets people review changes before they go into the main version.

## 1. Start a branch

If you have write access, clone this repository. Otherwise use **Fork** on GitHub, then clone your fork. Open the project folder in Terminal. Install the tools in the [README](README.md).

```sh
git switch main
git pull --ff-only
git switch -c docs/clarify-setup
```

## 2. Make a small change

Try clarifying one sentence in the README first. Before opening a PR, check the exact changes. Include a test for any behavior change. Never include keys, database copies, personal paths or real request content. Git commits contain your author name and email. Check your GitHub email privacy settings and local Git identity before committing.

```sh
git status --short
git add README.md
git diff --cached
git commit -m "Clarify first launch instructions"
git push -u origin docs/clarify-setup
```

## 3. Ask for review

Open **Pull requests → New pull request**. Select the branch you just pushed and choose **main** as the destination. Explain what changed and how you checked it. The **Files changed** tab shows exactly what will be merged. Push further commits to the same branch to update the request.

After the checks pass, resolve feedback and choose **Squash and merge** if you have permission. Then switch back to main and pull again. Start a fresh branch for each change.

## Checks

Run these before submitting code using Node 24 and npm 11. The desktop folder has separate dependencies. Use a clean test profile and synthetic data.

```sh
npm ci
npm run build
npm test
npm --prefix desktop ci
npm --prefix desktop test
npm --prefix desktop run build:all
```

Provider changes should link to public evidence for prices, limits and eligibility. Keep estimates separate from measured balances. Do not commit a new service as free on the strength of a trial alone.
