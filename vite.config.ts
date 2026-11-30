/// <reference types="vitest/config" />
import { readdirSync } from "node:fs";
import { resolve } from "node:path";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

/** One HTML entry per case study: work/<slug>/index.html becomes /work/<slug>/. */
const caseStudyPages = Object.fromEntries(
  readdirSync(resolve(__dirname, "work"), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => [`work-${entry.name}`, resolve(__dirname, "work", entry.name, "index.html")]),
);

export default defineConfig({
  plugins: [vue()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        ...caseStudyPages,
      },
    },
  },
  test: {
    environment: "happy-dom",
    include: ["src/**/*.test.ts"],
  },
});
