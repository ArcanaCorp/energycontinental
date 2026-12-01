import { services } from "@/data/services";

const baseUrl = "https://www.energycontinental.pe";

export default function sitemap() {
  const routes = ["", "/nosotros", "/servicios", "/clientes", "/contacto"];
  const serviceRoutes = services.map((service) => `/servicios/${service.slug}`);
  return [...routes, ...serviceRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/servicios/") ? 0.75 : 0.8,
  }));
}
