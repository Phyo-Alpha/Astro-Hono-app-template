# Astro + Hono Full-Stack Template

A modern full-stack template combining **Astro** (frontend) with **Hono** (backend API) running on **Bun**. This setup gives you SSR (Server-Side Rendering) capabilities with a fast, lightweight API server.

## 🚀 Tech Stack

- **[Astro](https://astro.build/)** - Modern web framework for content-driven websites
- **[Hono](https://hono.dev/)** - Ultrafast web framework for the Edge
- **[Bun](https://bun.sh/)** - Fast all-in-one JavaScript runtime
- **[hono-astro-adapter](https://github.com/honojs/astro-adapter)** - Adapter to run Astro with Hono

## 📁 Project Structure

```text
/
├── client/                 # Astro frontend (renamed from 'src')
│   ├── assets/
│   │   └── astro.svg
│   ├── components/
│   │   └── Welcome.astro
│   ├── layouts/
│   │   └── Layout.astro
│   └── pages/
│       └── index.astro
├── server/                 # Hono backend
│   └── index.ts           # Main server file with API routes
├── dist/                   # Build output (generated)
│   ├── client/            # Static assets
│   └── server/            # SSR handler
├── public/                # Static files
├── nodemon.client.json    # Nodemon config for Astro
├── nodemon.server.json    # Nodemon config for Hono
├── astro.config.mjs       # Astro configuration
└── package.json
```

## 🛠️ Setup

### Prerequisites

- [Bun](https://bun.sh/) installed on your system

### Installation

```bash
# Clone this repository
git clone <your-repo-url>
cd <project-name>

# Install dependencies
bun install

# Build the Astro site
bun run build
```

## 🧞 Commands

All commands are run from the root of the project:

| Command              | Action                                                       |
| :------------------- | :----------------------------------------------------------- |
| `bun install`        | Install dependencies                                         |
| `bun run dev`        | Start Astro dev server only at `localhost:4321` (fast HMR)   |
| `bun run dev:client` | Watch and rebuild Astro on file changes                      |
| `bun run dev:server` | Start Hono server at `localhost:3000` (requires build first) |
| `bun run dev:watch`  | Start Hono server with auto-restart on changes               |
| `bun run dev:full`   | **⭐ Full-stack dev mode** - watches both frontend & backend |
| `bun run build`      | Build Astro for production                                   |
| `bun run start`      | Build and start production server                            |
| `bun run preview`    | Preview Astro build locally                                  |

## 🚦 Development Workflow

### Quick Start

For full-stack development with hot-reload:

```bash
bun run dev:full
```

This will:

1. Build Astro initially
2. Start watching `client/` for changes → auto-rebuild
3. Start Hono server with auto-restart on changes

Then visit:

- **Frontend**: http://localhost:3000
- **API**: http://localhost:3000/api
- **Posts API**: http://localhost:3000/api/posts

### Alternative: Separate Processes

For maximum flexibility, run in **2 separate terminals**:

**Terminal 1** (Frontend watch):

```bash
bun run dev:client
```

**Terminal 2** (Backend watch):

```bash
bun run dev:watch
```

### Frontend-Only Development

If you're only working on Astro components/pages:

```bash
bun run dev
```

This runs Astro's dev server at `localhost:4321` with fast HMR.

## 🔌 API Routes

API routes are defined in `server/index.ts`:

```typescript
// Example API routes
app.get("/api", (c) => c.json({ message: "Hello from Hono API!" }));

app.get("/api/posts", (c) =>
  c.json({
    posts: [
      { id: 1, title: "Post 1" },
      { id: 2, title: "Post 2" },
    ],
  })
);
```

Add your custom API routes in `server/index.ts`.

## 🎨 Astro Pages

Astro pages are in the `client/pages/` directory. The Hono server handles:

- **API routes** (defined in `server/index.ts`)
- **Static files** (from `dist/client/`)
- **SSR pages** (Astro pages rendered server-side)

## 🔧 Configuration

### Astro Config (`astro.config.mjs`)

```javascript
export default defineConfig({
  srcDir: "./client", // Use 'client' folder instead of 'src'
  adapter: honoAstro(), // Use Hono adapter
  output: "server", // Server-side rendering
});
```

### Hono Server (`server/index.ts`)

The server uses:

- **Hono** for routing and API handling
- **`serveStatic`** to serve Astro's static files
- **`ssrHandler`** to handle Astro's SSR pages

### Environment Variables

Create a `.env` file in the root directory for environment-specific configuration:

```bash
# .env
PORT=3000
NODE_ENV=development
# Add your custom environment variables here
```

Access them in your code:

```typescript
const port = process.env.PORT ?? 3000;
```

## 📦 Production Deployment

1. **Build the project**:

   ```bash
   bun run build
   ```

2. **Start the server**:

   ```bash
   bun run start
   ```

3. **Deploy** to platforms that support Bun or Node.js:
   - [Fly.io](https://fly.io/)
   - [Railway](https://railway.app/)
   - [Render](https://render.com/)
   - Self-hosted VPS

## 🧪 Testing the Setup

After starting the server, test these endpoints:

```bash
# Homepage
curl http://localhost:3000

# API endpoint
curl http://localhost:3000/api

# Posts API
curl http://localhost:3000/api/posts
```

## 📚 Learn More

- **Astro**: [Documentation](https://docs.astro.build) | [Discord](https://astro.build/chat)
- **Hono**: [Documentation](https://hono.dev) | [GitHub](https://github.com/honojs/hono)
- **Bun**: [Documentation](https://bun.sh/docs)

## 🤝 Contributing

Feel free to submit issues or pull requests to improve this template!

## 📄 License

MIT
