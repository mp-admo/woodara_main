import type { APIRoute } from "astro";
import { languageCodes } from "../i18n";

// Pages that exist in every language. request-received is left out on purpose (noindex).
// Dates of the last substantial updates to the page content or metadata.
// Update these when the corresponding pages change, not on every build.
const pages = [
    { path: "/", lastmod: "2026-12-24" },
    { path: "/privacy-policy/", lastmod: "2026-12-15" },
    { path: "/join/", lastmod: "2026-12-23" },
    { path: "/factory-partnership/", lastmod: "2026-12-23" },
];

const url = (path: string) => new URL(path, "https://woodara.org").href;

export const GET: APIRoute = () => {
    const entries = pages.map(({ path, lastmod }) => {
        const alternates = languageCodes
            .map((code) => `            <xhtml:link rel="alternate" hreflang="${code}" href="${url(`/${code}${path}`)}" />`)
            .concat(`            <xhtml:link rel="alternate" hreflang="x-default" href="${url(`/en${path}`)}" />`)
            .join("\n");

        // One <url> per language, each one lists all its language versions
        return languageCodes
            .map((code) => `        <url>\n            <loc>${url(`/${code}${path}`)}</loc>\n            <lastmod>${lastmod}</lastmod>\n${alternates}\n        </url>`)
            .join("\n");
    });

    // The wood library is English only: no language versions
    entries.push(`        <url>\n            <loc>${url("/wood/")}</loc>\n            <lastmod>2026-12-24</lastmod>\n        </url>`);

    const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`;

    return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
