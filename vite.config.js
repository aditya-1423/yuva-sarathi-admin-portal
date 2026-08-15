import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/yuva-sarathi-admin-portal/",
  plugins: [react()],
});