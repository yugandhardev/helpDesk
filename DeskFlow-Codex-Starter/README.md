# DeskFlow

DeskFlow is an internal service desk and Angular learning project. Release 1 provides a responsive workspace shell, a system status page, and an Express API with MongoDB readiness.

## Local development

Open this directory in VS Code so the workspace settings apply. Use Node 20.19.3 and npm 10.8.2. Install the pinned dependencies from the root.

```powershell
npm ci
```

Start the backend and frontend in separate terminals from this directory.

```powershell
npm run dev -w backend
npm start -w frontend
```

Open http://localhost:4200. The frontend requests `/api/v1/health` through the development proxy. The API listens on port 3000 by default. Liveness is independent of database readiness. For local development, copy `backend/.env.example` to `backend/.env`. DeskFlow and MongoDB Compass can both connect using `mongodb://127.0.0.1:27017/deskflow`. Start the local MongoDB service before starting the API. GET `/api/v1/ready` returns HTTP 503 until the database is connected. Keep `backend/.env` outside version control.

## Validation

```powershell
npm run format:check
npm run lint
npm run typecheck
npm run build
npm test
```

Frontend tests use ChromeHeadless. Set `CHROME_BIN` if Chrome is installed outside its default location. Backend tests exercise the HTTP API with a controlled readiness result. Run `npm run format` to format the project.

See [the release plan](docs/RELEASE_PLAN.md) and [progress log](docs/PROGRESS.md) for acceptance gates and verification status.
