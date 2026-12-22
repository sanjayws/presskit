import { cloudflareTest, readD1Migrations } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

const migrations = await readD1Migrations("./migrations");

export default defineConfig({
  plugins: [cloudflareTest({
    main: "./src/index.ts",
    miniflare: {
      compatibilityDate: "2025-10-11",
      compatibilityFlags: ["nodejs_compat"],
      bindings: {
        TEST_MIGRATIONS: migrations,
        DEV_AUTH_EMAIL: "dev@example.com",
        ALLOWED_EMAIL_DOMAIN: "example.com",
        ANTHROPIC_MODEL: "claude-sonnet-5-6",
        ANTHROPIC_EFFORT: "high",
        OPENAI_DOCUMENT_MODEL: "gpt-6-luna",
        OPENAI_IMAGE_MODEL: "gpt-image-2.6-sunburst",
        OPENAI_IMAGE_QUALITY: "medium",
        OPENAI_API_KEY: "test-openai-key",
        ANTHROPIC_API_KEY: "test-anthropic-key",
        READY_EMAIL_ENABLED: "false",
        GOOGLE_CLIENT_ID: "test-client-id.apps.googleusercontent.com",
        GOOGLE_CLIENT_SECRET: "test-secret",
        SESSION_SECRET: "test-session-secret-at-least-32-bytes-long!!",
        APP_BASE_URL: "https://presskit.test",
      },
      d1Databases: { DB: "blog_studio_test" },
      r2Buckets: { ASSETS: "blog-studio-assets-test" },
      queueProducers: { PIPELINE: "pipeline-test" },
    },
  })],
  test: { setupFiles: ["./test/setup.ts"], maxWorkers: 1 },
});
