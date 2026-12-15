// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
    // The one main address of the site: without www (canonical, hreflang and sitemap use it)
    site: "https://woodara.org",
    i18n: {
        defaultLocale: "en",
        locales: ["en", "id", "ru"],
        routing: {
            prefixDefaultLocale: true,
            redirectToDefaultLocale: false,
        },
    },
    vite: {
        plugins: [
            {
                // public/wood/ is a ready-made static site. The hosting opens its index.html
                // for /wood/ by itself, the dev server does not
                name: "wood-index-in-dev",
                configureServer(server) {
                    server.middlewares.use((req, res, next) => {
                        req.url = req.url?.replace(/^\/wood\/?(?=$|\?)/, "/wood/index.html");
                        next();
                    });
                },
            },
        ],
    },
});