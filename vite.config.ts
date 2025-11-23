import react from "@vitejs/plugin-react"
import * as path from "node:path"
import { defineConfig } from "vitest/config"
import packageJson from "./package.json" with { type: "json" }

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
alias:{
  assets: path.resolve(__dirname, "src/assets"),
  components: path.resolve(__dirname, "src/components"),
  homeworks: path.resolve(__dirname, "src/homeworks"),
  lessons: path.resolve(__dirname, "src/lessons"),
  styles: path.resolve(__dirname, "src/styles"),
  pages: path.resolve(__dirname, "src/pages"),
  routes: path.resolve(__dirname, "src/routes"),
  store: path.resolve(__dirname, "src/store"),
 },
},
  server: {
    open: true,
  },

  test: {
    root: import.meta.dirname,
    name: packageJson.name,
    environment: "jsdom",

    typecheck: {
      enabled: true,
      tsconfig: path.join(import.meta.dirname, "tsconfig.json"),
    },

    globals: true,
    watch: false,
    setupFiles: ["./src/setupTests.ts"],
  },
})
