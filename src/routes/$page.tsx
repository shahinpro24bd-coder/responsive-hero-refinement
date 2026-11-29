import { createFileRoute } from "@tanstack/react-router";

/** Every other public page: /about.html, /service.html, /contact.html … */
export const Route = createFileRoute("/$page")({
  head: ({ params }) => {
    const labels: Record<string, string> = {
      "about.html": "About",
      "service.html": "Services",
      "videos.html": "Videos",
      "appoinment.html": "Appointment",
      "contact.html": "Contact",
    };
    const label = labels[params.page] ?? "Page";
    const title = `${label} | Prof. Dr. Md. Shaheen Reza Chowdhury`;
    const description = `Prof. Dr. Md. Shaheen Reza Chowdhury — ${label.toLowerCase()}: cataract, glaucoma, cornea and complete eye care in Dhaka, Bangladesh, in Bangla and English.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  server: {
    handlers: {
      GET: async ({ request, params }) => {
        const { renderSitePage } = await import("@/lib/site-content/render.server");
        const slug = String(params.page).replace(/\.html$/i, "");
        return renderSitePage(request, slug);
      },
    },
  },
});
