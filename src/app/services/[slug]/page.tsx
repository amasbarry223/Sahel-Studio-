import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { services, getServiceBySlug, iconMap } from '@/lib/data';
import ServiceDetailPage from './ServiceDetailPage';

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: 'Service introuvable' };
  return {
    title: `${service.title} | Sahel Studio`,
    description: service.fullDesc,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const allServices = services.filter((s) => s.id !== slug);
  const icon = iconMap[service.iconName];

  return <ServiceDetailPage service={service} icon={icon} relatedServices={allServices} />;
}
