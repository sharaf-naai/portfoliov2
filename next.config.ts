import type { NextConfig } from "next";
import { projects } from "./lib/content";

const nextConfig: NextConfig = {
  devIndicators: false,
  turbopack: { root: __dirname },
  redirects() {
    return [
      ...Object.entries(projects).flatMap(([slug, project]) =>
        ["/projects", "/fr/projets"].map(prefix => ({
          source: `${prefix}/${slug}`, destination: project.href, permanent: true,
        }))
      ),
      { source: "/work/models.webp", destination: "/work/studio-vale-photography-portfolio.webp", permanent: true },
      { source: "/work/houses.webp", destination: "/work/thornfield-woods-real-estate.webp", permanent: true },
      { source: "/work/clientos.webp", destination: "/work/clientos-agency-crm.webp", permanent: true },
      { source: "/work/fournitures.webp", destination: "/work/vesper-furniture-website.webp", permanent: true },
      { source: "/work/juice.webp", destination: "/work/jouci-juice-landing-page.webp", permanent: true },
      { source: "/work/healthcare.webp", destination: "/work/mindcare-appointment-booking.webp", permanent: true },
      { source: "/editorial/sharaf.webp", destination: "/editorial/sharaf-naai-web-developer.webp", permanent: true },
    ];
  },
};

export default nextConfig;
