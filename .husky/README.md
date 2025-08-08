# Husky Hooks

This directory contains Git hooks managed by Husky.

## Available Hooks

- `pre-commit`: Runs linting and tests before each commit
- `commit-msg`: Validates commit message format

## Installation

The hooks are automatically installed when you run:

```bash
npm install
```

## Manual Installation

To manually install the hooks:

```bash
npx husky install
```

## Manual Uninstallation

To manually uninstall the hooks:

```bash
npx husky uninstall
```

## Adding New Hooks

To add a new hook:

```bash
npx husky add .husky/hook-name "command to run"
```

## Skipping Hooks

To skip hooks for a commit:

```bash
git commit -m "message" --no-verify
```

## Environment Variables

- `HUSKY=0`: Skip all hooks
- `HUSKY_DEBUG=1`: Enable debug mode 