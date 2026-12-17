import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  base: "/geographical-journal-mpa/",
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"), // Hill
        volcano: resolve(__dirname, "volcano.html"),
        peninsula: resolve(__dirname, "peninsula.html"),
        desert: resolve(__dirname, "desert.html"),
        mountain: resolve(__dirname, "mountain.html"),
        canyon: resolve(__dirname, "canyon.html"),
        bay: resolve(__dirname, "bay.html"),
      },
    },
  },
});
