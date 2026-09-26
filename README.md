# Full-Stack Authentication Demo

A registration and login exercise with a vanilla JavaScript/Vite frontend and an Express/MongoDB backend. Registration hashes passwords with bcrypt; login compares the submitted password against the stored hash.

## Run locally

Use Node.js 22.12+ and pnpm 10.12.1. Start MongoDB at `mongodb://localhost:27017`; the backend uses the `test` database and `emails` collection.

Install each application's dependencies from the repository root:

```sh
pnpm --dir backend install
pnpm --dir frontend install
```

Run these in separate terminals:

```sh
pnpm --dir backend dev
pnpm --dir frontend dev
```

The API listens on port 3000. Open the URL printed by Vite for the frontend. Its requests point to `http://localhost:3000` in `frontend/src/main.js`.

## API

| Method | Endpoint | JSON input |
| --- | --- | --- |
| POST | `/register` | `username`, `email`, `password` |
| POST | `/login` | `email`, `password` |
| GET | `/emails` | None; lists stored user documents |

## Structure and commands

- `backend/index.js` — database connection and authentication routes.
- `frontend/index.html` — registration and login forms.
- `frontend/src/main.js` — form submission handlers.
- `pnpm --dir frontend build` — build the frontend.
- `pnpm --dir frontend preview` — preview that build.
- `pnpm --dir backend start` — run the API without watching.

Use the separate-terminal commands above: the root script uses workspace filters, but this checkout has no pnpm workspace configuration.

## Scope

This is a learning implementation. It does not issue sessions or JWTs, and the user-list/login responses expose stored user documents, including password hashes. Use disposable local test accounts. Database and API addresses are hardcoded, and there is no automated test script.

See [LICENSE](LICENSE) for the repository license.
