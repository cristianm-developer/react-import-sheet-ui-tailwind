---
name: commit-with-commitizen
description: Stages all changed files with git, generates a conventional commit message and body from recent changes, and commits using commitizen (or git commit with the same format). Use when the user asks to commit, "commit it", "commit..", "comitar", or to create a commit from current changes.
---

# Commit with Commitizen

## When to apply

Apply this skill when the user asks to:
- Commit, commit it, commit.., comitar
- Create a commit from current changes
- Add everything and commit

## Workflow

### 1. Stage all changes

```bash
git add -A
```

(Or `git add .` if you prefer only current directory.)

### 2. Inspect what will be committed

```bash
git status --short
git diff --cached
```

Use this output to infer the **type**, **scope**, **subject**, and **body** of the commit.

### 3. Build the conventional commit

- **Type** (required): one of `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `perf`, `ci`, `build`, `revert`.
- **Scope** (optional): short context, e.g. component name, module, `ui`, `api`.
- **Subject** (required): imperative, lowercase start, no period, ~50 chars. Describe what the commit does.
- **Body** (optional): wrap at 72 chars. Explain why and what changed in more detail.

**Examples from diffs:**

| Diff suggests | Type | Scope | Subject |
|---------------|------|-------|---------|
| New component, new file | feat | component-name | add Button with variants |
| Bug fix in hook | fix | useAuth | handle null token |
| README or .md changes | docs | - | update install steps |
| Lint/format only | style | - | apply prettier |
| Restructure without behavior change | refactor | api | extract parseResponse |
| New or updated tests | test | TodoList | add unit tests |
| Deps, config, tooling | chore | deps | bump react to 18 |

### 4. Run the commit

**Option A — Commitizen available** (e.g. `commitizen` or `cz-conventional-changelog` in `package.json`):

Use env vars for a non-interactive commit. On Windows (PowerShell):

```powershell
$env:CZ_TYPE="feat"; $env:CZ_SCOPE="ui"; $env:CZ_SUBJECT="add button"; $env:CZ_BODY="Optional body"; npx cz commit --no-verify
```

On Windows (cmd):

```cmd
set CZ_TYPE=feat & set CZ_SCOPE=ui & set CZ_SUBJECT=add button & set CZ_BODY=Optional body & npx cz commit --no-verify
```

Unix/macOS:

```bash
CZ_TYPE=feat CZ_SCOPE=ui CZ_SUBJECT="add button" CZ_BODY="Optional body" npx cz commit --no-verify
```

Omit `CZ_SCOPE` or `CZ_BODY` if not used.

**Option B — No Commitizen:**

Create the same format with `git commit`:

```bash
git commit -m "type(scope): subject" -m "Body paragraph one.

Body paragraph two if needed."
```

Omit the second `-m` if there is no body.

### 5. Confirm

After the command, run `git log -1 --oneline` (or show the last commit) and report success or any error to the user.

## Checklist

- [ ] Run `git add -A`
- [ ] Run `git diff --cached` and optionally `git status`
- [ ] Choose type, scope, subject, body from the changes
- [ ] Run commit via commitizen (Option A) or `git commit` (Option B)
- [ ] Show last commit and result to the user

## Notes

- To use Commitizen (Option A), the project must have `commitizen` and an adapter (e.g. `cz-conventional-changelog`) in `package.json`; otherwise use Option B.
- If the repo has no changes, report "Nothing to commit" and do not run commit.
- Use the user's shell (PowerShell on Windows) for env vars.
- `--no-verify` skips git hooks; remove it if the project requires hooks to run.

## Examples

**User:** "commit it"  
Agent: stages all, reads diff (e.g. new `Button.tsx`), commits as `feat(ui): add Button component` with optional body.

**User:** "commit.."  
Agent: same workflow; message and body reflect the actual staged changes.

**User:** "comitar"  
Agent: same workflow (Spanish trigger).
