// @ts-check
import { defineConfig } from 'astro/config';
import honoAstro from 'hono-astro-adapter'

// https://astro.build/config
export default defineConfig({
    srcDir: './client', // Tell Astro to use 'client' folder instead of 'src'
    adapter: honoAstro(),
    output: 'server', // Server-side rendering with Hono adapter
});
