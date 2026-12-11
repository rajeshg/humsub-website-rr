import type { RouteConfig } from "@react-router/dev/routes"

import { index, layout, route } from "@react-router/dev/routes"
// Use Vite's import.meta.glob to statically import MDX files
// This works at build time rather than runtime
function processGlobFiles(globFiles: Record<string, unknown>, folderName: string) {
  return Object.keys(globFiles).map((path) => {
    const fileName = path.split("/").pop() || ""
    return {
      path: fileName.replace(/\.mdx?$/, ""),
      file: `content/${folderName}/${fileName}`,
    }
  })
}

const mdxFilesForBlog = processGlobFiles(import.meta.glob("../app/content/blog-posts/*.{mdx,md}"), "blog-posts")

const mdxFilesForEvents = processGlobFiles(import.meta.glob("../app/content/events/*.mdx"), "events")

export default [
  layout("routes/main-layout.tsx", [
    index("routes/home.tsx"),
    route("about", "routes/about.tsx"),
    route("vision-mission", "routes/vision-mission.tsx"),
    route("contact-us", "routes/contact-us.tsx"),
    route("cultural-faq", "routes/cultural-faq.tsx"),
    route("volunteer", "routes/volunteer.tsx"),
    route("gallery", "routes/gallery.tsx"),
    route("yaa", "routes/yaa.tsx"),
    route("youth-ambassador", "routes/youth-ambassador.tsx"),
    route("discover-india-series", "routes/discover-india-series.tsx"),
    route("diwali-essay-competition", "routes/diwali-essay-competition.tsx"),
    route("sound-of-us", "routes/sound-of-us.tsx"),
    route("our-sponsors", "routes/our-sponsors.tsx"),
    route("our-team", "routes/our-team.tsx"),
    route("membership", "routes/membership.tsx"),
    route("membership/signup", "routes/membership-signup-redirect.tsx"),
    route("privacy-policy", "routes/privacy-policy.mdx"),
    route("terms-and-conditions", "routes/terms-and-conditions.mdx"),
    route("2025-raffle", "routes/2025-raffle.tsx"),
    layout("routes/events-layout.tsx", [
      route("events/diwali", "routes/events/diwali.tsx"),
      route("events/holi", "routes/events/holi.tsx"),
      route("events/basant-bahar", "routes/events/basant-bahar.tsx"),
      route("events/exhibition", "routes/events/exhibition.tsx"),
      route("events/tgt-2025-poll-results", "routes/events/tgt-2025-poll-results.tsx"),
      route("events/tgt-2026-poll-results", "routes/events/tgt-2026-poll-results.tsx"),
      route("events", "routes/events-home.tsx"),
      route("event/diwali-2026", "routes/event-diwali-2026-redirect.tsx"),
      route(
        "event",
        "routes/events-detail.tsx",
        // sound-of-us is listed as an event (its frontmatter sets url: /sound-of-us) but
        // keeps its existing top-level page, so don't also register /event/sound-of-us.
        mdxFilesForEvents
          .filter(({ path }) => path !== "sound-of-us")
          .map(({ path: routePath, file }) => route(routePath, file))
      ),
      // this is an alias for the diwali event route at the path /event/diwali-2025
      route("hum-sub-diwali-2025", "routes/hum-sub-diwali-2025.tsx"),
      route("hum-sub-diwali-2026", "routes/hum-sub-diwali-2026.tsx"),
    ]),
    route("blog", "routes/blog-layout.tsx", [
      index("routes/blog-home.tsx"),
      ...mdxFilesForBlog.map(({ path: routePath, file }) => route(routePath, file)),
    ]),
    // Catch-all route for Chrome DevTools and other special paths
    route("*", "routes/catch-all.tsx"),
  ]),
  route("durable", "routes/durable.tsx"),
  route("stage-timer", "routes/stage-timer.tsx"),
  // Hidden admin route for starting a new event (renamed to something non-obvious).
  route("event-setup", "routes/event-setup.tsx"),
  route("api/youtube", "routes/api/youtube.ts"),
  route("api/og", "routes/api/og.tsx"),
] as RouteConfig
