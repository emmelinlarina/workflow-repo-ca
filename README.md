# Workflow repo for the CA

Short repo for practicing a clean development workflow using GitHub, terminal, npm scrips, testing, etc.

## Requirements

- **Node.js** (LTS recommended)
- **npm** 

## Setup

### 1) Install dependencies 

```
npm install
```

### 2) Start Tailwind CSS ( watch mode )
```
npm run dev
```
### 3) Serve the project locally
```
npm run serve
```
Starts a local server at: 
```
http://localhost:3000 (Open it)
```
### 4) Dummy login (if needed)

```
You can create your own account on register, but you can also use:

Email: bobbyiscool321@stud.noroff.no
Password: Test1234
```
## Available scripts 
- `dev` - Run tailwind CSS in watch mode
- `serve` - Serve the project locally on port 3000
- `test` - Run Vitest in watch mode
- `test:unit` - Run tests once
- `test:e2e` - Run Playwright end-to-end tests
- `test:e2e:ui` - Run Playwright tests with UI
- `prepare` - Install Husky Git Hooks

## Testing 
Unit tests
```
npm run test
```
or
```
npm run test:unit
```

### End-to-end tests
```
npm run test:e2e
```
With Playwright UI:
```
npm run test:e2e:ui
```

## Environmental variables 
Environmental variables are used for Playwright login tests.

Create a `.env` file in the project root.
An example file is provided as `.env.example`.

Requried environment variables (names only):
- `VITE_LOGIN_EMAIL`
- `VITE_LOGIN_PASSWORD`

## Code quality
This project uses:
- ESlint for linting
- Prettier for formatting
- lint-staged + Husky for pre-commit checks

On commit:
- JavaScript files are formatted and linted
- HTML files are formatted

### Notes
- Do not commit .env
- Keep commits small and descriptive
- Tests should pass before pushing
