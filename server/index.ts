import { Hono } from "hono";
import { serveStatic } from "hono/bun";
import { existsSync } from "fs";

// Check if build exists
if (!existsSync("./dist/server/entry.mjs")) {
  console.error("\n❌ Error: Astro build files not found!");
  console.error(
    "Please run 'bun run build' first, or use 'bun run dev:full'\n"
  );
  process.exit(1);
}

const { handler: ssrHandler } = await import("../dist/server/entry.mjs");

const app = new Hono();

// API routes - Add your custom API endpoints here
app.get("/api", (c) => c.json({ message: "Hello from Hono API!!!!" }));

app.get("/api/posts", (c) =>
  c.json({
    posts: [
      { id: 1, title: "Post 1" },
      { id: 2, title: "Post 2" },
    ],
  })
);

// Serve static files from the Astro build
app.use("/*", serveStatic({ root: "./dist/client/" }));

// Handle Astro SSR pages
app.use(ssrHandler);

console.log("Server is running on http://localhost:3000");
export default {
  fetch: app.fetch,
  port: process.env.PORT ?? 3000,
};
