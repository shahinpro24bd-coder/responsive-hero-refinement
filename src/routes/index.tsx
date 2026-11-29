import { createFileRoute } from "@tanstack/react-router";
import { SITE_LOGO_URL } from "@/lib/site-content/branding";

/** Home page — rendered from the database copy of the original markup. */
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Prof. Dr. Md. Shaheen Reza Chowdhury | Ophthalmologist & Phaco Surgeon in Dhaka" },
      { name: "description", content: "Ophthalmologist and phaco surgeon in Dhaka: cataract, glaucoma, cornea and complete eye care, plus free eye camps through Dristy Unnayan Sangstha — in Bangla and English." },
      { property: "og:title", content: "Prof. Dr. Md. Shaheen Reza Chowdhury | Ophthalmologist & Phaco Surgeon in Dhaka" },
      { property: "og:description", content: "Ophthalmologist and phaco surgeon in Dhaka: cataract, glaucoma, cornea and complete eye care, plus free eye camps through Dristy Unnayan Sangstha — in Bangla and English." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "preload",
        as: "image",
        href: SITE_LOGO_URL,
        fetchPriority: "high",
      },
    ],
  }),
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { renderSitePage } = await import("@/lib/site-content/render.server");
        return renderSitePage(request, "index");
      },
    },
  },
});
