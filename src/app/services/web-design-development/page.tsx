import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";
import { getServiceBySlug } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

const service = getServiceBySlug("web-design-development")!;

export const metadata = buildMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: `/services/${service.slug}`,
});

export default function WebDesignDevelopmentPage() {
  return <ServiceDetailTemplate slug="web-design-development" />;
}
