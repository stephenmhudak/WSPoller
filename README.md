# WSPoller
This app uses Nuxt 4, Nitro 3, d3, drizzle, and SQLite to show a simple poll that updates value changes on all connected clients.

## Setup
Install dependencies:
```bash
# npm
npm install
npm run db:generate
npm run db:migrate
```

## Development Server
Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev
```

## Production
Build the application for production:
```bash
# npm
npm run build
```

Locally preview production build:
```bash
# npm
npm run preview
```

## Nuxt deployment
Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
