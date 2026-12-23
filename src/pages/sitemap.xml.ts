import type { APIRoute } from "astro";
import { languageCodes } from "../i18n";

// Pages that exist in every language. request-received is left out on purpose (noindex).
const pages = ["/", "/privacy-policy/", "/join/", "/factory-partnership/"];

const url = (path: string) => new URL(path, "https://woodara.org").href;

export const GET: APIRoute = () => {
    const entries = pages.map((page) => {
        const alternates = languageCodes
            .map((code) => `            <xhtml:link rel="alternate" hreflang="${code}" href="${url(`/${code}${page}`)}" />`)
            .concat(`            <xhtml:link rel="alternate" hreflang="x-default" href="${url(`/en${page}`)}" />`)
            .join("\n");

        // One <url> per language, each one lists all its language versions
        return languageCodes
            .map((code) => `        <url>\n            <loc>${url(`/${code}${page}`)}</loc>\n${alternates}\n        </url>`)
            .join("\n");
    });

    // The wood library is English only: no language versions
    entries.push(`        <url>\n            <loc>${url("/wood/")}</loc>\n        </url>`);

    const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`;

    return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
