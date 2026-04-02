import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { portfolioItems, getPortfolioBySlug } from '@/lib/data';
import PortfolioDetailPage from './PortfolioDetailPage';

export async function generateStaticParams() {
  return portfolioItems.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getPortfolioBySlug(slug);
  if (!item) return { title: 'Projet introuvable' };
  return {
    title: `${item.title} | Portfolio Sahel Studio`,
    description: item.description,
  };
}

export default async function PortfolioItemPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getPortfolioBySlug(slug);
  if (!item) notFound();

  const currentIndex = portfolioItems.findIndex((p) => p.id === slug);
  const prevItem = currentIndex > 0 ? portfolioItems[currentIndex - 1] : null;
  const nextItem =
    currentIndex < portfolioItems.length - 1 ? portfolioItems[currentIndex + 1] : null;

  return (
    <PortfolioDetailPage
      item={item}
      prevItem={prevItem}
      nextItem={nextItem}
    />
  );
}
