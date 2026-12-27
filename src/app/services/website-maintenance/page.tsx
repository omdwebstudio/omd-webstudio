import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";
import { getServiceBySlug } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

const service = getServiceBySlug("website-maintenance")!;

export const metadata = buildMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: `/services/${service.slug}`,
});

export default function WebsiteMaintenancePage() {
  return <ServiceDetailTemplate slug="website-maintenance" />;
}
