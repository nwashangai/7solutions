# 7solutions

This repository contains two workspace applications:

- **Frontend:** a React todo organizer with Fruit and Vegetable categories. Select an item to move it into its category; it returns to the sidebar after five seconds. Items can also be moved back manually.
- **API:** an Express API gateway that retrieves paginated user data from DummyJSON and summarizes it by department.

## Technology

- **Workspace and package management:** npm workspaces
- **Frontend:** React, React DOM, TypeScript, Vite
- **API:** Express, TypeScript, `tsx` for development
- **Testing:** Vitest, React Testing Library, jsdom, and Vitest's V8 coverage provider
- **Other API dependency:** `cors` is listed in the API dependencies; CORS middleware is not currently enabled in the app.

## Requirements

Install Node.js and npm. Use a Node.js version supported by Vite 8.

## Setup

From the repository root, install the dependencies for both workspaces:

```sh
npm install
```

## Run in development

Start the frontend and API in separate terminals from the repository root:

```sh
npm run dev --workspace frontend
```

The frontend is served by Vite, normally at <http://localhost:5173>.

```sh
npm run dev --workspace api
```

The API listens on port `3000` by default. Set the `PORT` environment variable to use a different port.

## API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/health` | Returns the API health status. |
| `GET` | `/api/departments` | Returns summaries for all departments. |
| `GET` | `/api/departments/:department` | Returns the summary for one exact department name, or `404` if it is not found. |

For example:

```sh
curl http://localhost:3000/api/departments/Engineering
```

Department summaries include male and female counts, age range, hair-color counts, and postal codes keyed by concatenated first and last names.

## Run tests

Run all discovered tests from the repository root:

```sh
npm test
```

Or run a workspace's tests individually:

```sh
npm test --workspace frontend
npm test --workspace api
```

To see coverage for the department routes:

```sh
npm test --workspace api -- --coverage --coverage.include=src/routes/department.routes.ts
```

## Reviewer notes

- The API fetches all user pages from DummyJSON each time a department endpoint is requested; it does not currently cache upstream data.
- `addressUser` uses concatenated first and last names as object keys. Duplicate concatenated names can overwrite an earlier postal code.
- The `cors` dependency is present, but the Express app does not currently apply CORS middleware.
- The API TypeScript configuration uses the legacy `moduleResolution: "Node"` setting, which is not supported by the installed TypeScript 7. The API build and typecheck scripts will need that configuration updated.
- Production deployment links will be added when available.

## Production

- **Frontend:** To be added
- **API:** To be added
