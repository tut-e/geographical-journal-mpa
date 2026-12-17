import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  base: "/geographical-journal-mpa/",
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"), // Hill
        volcano: resolve(import.meta.dirname, "volcano.html"),
        peninsula: resolve(import.meta.dirname, "peninsula.html"),
        desert: resolve(import.meta.dirname, "desert.html"),
        mountain: resolve(import.meta.dirname, "mountain.html"),
        canyon: resolve(import.meta.dirname, "canyon.html"),
        bay: resolve(import.meta.dirname, "bay.html"),
      },
    },
  },
});
