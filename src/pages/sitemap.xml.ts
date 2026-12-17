import { base, paths, content } from "../data";
export const GET = () =>
  new Response(
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      paths
        .flatMap((routes, l) =>
          routes.map(
            (_, id) =>
              "<url><loc>" + base + content(l).url(id) + "</loc></url>",
          ),
        )
        .join("") +
      "</urlset>",
    { headers: { "Content-Type": "application/xml" } },
  );
