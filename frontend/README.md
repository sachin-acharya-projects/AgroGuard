# AgroGuard Frontend

Modern React + TypeScript frontend for AgroGuard.

## Features
- **React 18**: Latest React features for a responsive UI.
- **TypeScript**: Strict type safety throughout the codebase.
- **TailwindCSS**: Utility-first styling for a polished aesthetic.
- **Vite**: Ultra-fast build tool and development server.
- **Feature-based Structure**: Modular organization for scalability.
- **ESLint 9**: Using the latest flat configuration for code quality.

## Setup

1.  **Dependencies**: Installed via `make install` or:
    ```bash
    cd frontend && npm install
    ```

## Development
Run the development server from the root:
```bash
make frontend
```
Or from the `frontend/` directory:
```bash
npm run dev
```

## Build
Generate production-ready assets:
```bash
make build-frontend
```

## Code Standards
- **Linting**: ESLint 9 (Flat Config) with strict TypeScript rules.
- **Formatting**: Prettier.
- **Import Sorting**: Automated via `eslint-plugin-simple-import-sort`.
- Run `make lint` and `make format` from the root to verify.
