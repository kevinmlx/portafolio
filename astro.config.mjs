// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const repository = process.env.GITHUB_REPOSITORY ?? '';
const [owner, repo] = repository.split('/');
const isGitHubActions = process.env.GITHUB_ACTIONS === 'true';
const isUserSite = Boolean(
  owner && repo && repo.toLowerCase() === `${owner.toLowerCase()}.github.io`,
);
const site = isGitHubActions && owner ? `https://${owner}.github.io` : 'http://localhost:4321';
const base = isGitHubActions && repo && !isUserSite ? `/${repo}` : '/';

// https://astro.build/config

export default defineConfig({
    site,
    base,
    vite: {
        plugins: [tailwindcss()],
        resolve: {
            alias: {
                "@components": path.resolve(__dirname, "./src/components"),
                "@lib": path.resolve(__dirname, "./src/lib"),
                "@consts": path.resolve(__dirname, "./src/consts.ts"),
            },
        },
    },
});
