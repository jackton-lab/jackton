import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPropertyById } from '@/services/feed/getProperty';
import { PropertyDetailView } from '@/components/feed/PropertyDetailView';

interface PropertyPageProps {
  params: Promise<{
    id: string;
  }>;
}

/**
 * SEO Metadata Dinamis berdasarkan nama proyek properti.
 */
export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const property = await getPropertyById(resolvedParams.id);
  
  if (!property) {
    return {
      title: 'Properti Tidak Ditemukan | Jackton',
    };
  }

  return {
    title: `${property.nama_proyek} | Properti di ${property.lokasi}`,
    description: property.deskripsi,
  };
}

/**
 * Halaman Detail Properti Dinamis (Server Component).
 * Upgrade: Next.js 15 Async Params Compatibility.
 */
export default async function PropertyDetailPage({ params }: PropertyPageProps) {
  const resolvedParams = await params;
  const property = await getPropertyById(resolvedParams.id);

  if (!property) {
    notFound();
  }

  return <PropertyDetailView property={property} />;
}
