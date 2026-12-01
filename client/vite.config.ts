
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import { fileURLToPath } from "node:url"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  plugins: [react(), tailwindcss()],

  resolve: {
    alias: {
      // Alias para os componentes.
      "#components": fileURLToPath(
        new URL("./src/components", import.meta.url)
      ),

      // Alias para bibliotecas utilitárias.
      "#lib": fileURLToPath(
        new URL("./src/lib", import.meta.url)
      ),

      // Alias para hooks.
      "#hooks": fileURLToPath(
        new URL("./src/hooks", import.meta.url)
      ),
    },
  },
})
