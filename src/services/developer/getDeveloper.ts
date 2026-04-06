import type { DeveloperProfile } from '@/types/developer.types';

export const mockDevelopers: DeveloperProfile[] = [
  {
    id: 'dev-1',
    brandName: 'Agung Sedayu Group',
    logoUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=200&auto=format&fit=crop',
    coverUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
    websiteUrl: 'https://agungsedayu.com',
    bio: 'Pengembang properti terkemuka di Indonesia dengan pengalaman lebih dari 50 tahun dalam membangun hunian mewah dan pusat bisnis strategis.',
    followersCount: 15400,
    verifiedStatus: true,
    listingsCount: 24,
    location: 'Jakarta Selatan, DKI Jakarta',
    joinedDate: '2020-01-15',
    credentials: [
      { label: 'Indonesian Property Award 2024', icon: 'Trophy' },
      { label: 'ISO 9001:2015 Certified', icon: 'ShieldCheck' }
    ]
  },
  {
    id: 'dev-2',
    brandName: 'Ciputra Group',
    logoUrl: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=200&auto=format&fit=crop',
    coverUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop',
    websiteUrl: 'https://ciputra.com',
    bio: 'Membangun masa depan Indonesia melalui inovasi properti terpadu dan berkelanjutan di berbagai kota besar nasional.',
    followersCount: 12800,
    verifiedStatus: true,
    listingsCount: 18,
    location: 'Surabaya Barat, Jawa Timur',
    joinedDate: '2021-03-10',
    credentials: [
      { label: 'Best Township Masterplan 2023', icon: 'Layout' },
      { label: 'Green Building Excellence', icon: 'Leaf' }
    ]
  },
  {
    id: 'dev-3',
    brandName: 'Sinar Mas Land',
    logoUrl: 'https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?q=80&w=200&auto=format&fit=crop',
    coverUrl: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop',
    websiteUrl: 'https://sinarmasland.com',
    bio: 'Pelopor smart city dan pengembang kawasan terpadu terbesar di Indonesia dengan fokus pada kualitas hidup yang lebih baik.',
    followersCount: 9600,
    verifiedStatus: true,
    listingsCount: 15,
    location: 'BSD City, Tangerang',
    joinedDate: '2019-11-20',
    credentials: [
      { label: 'Smart City Pioneer 2024', icon: 'Zap' },
      { label: 'Top Sustainable Developer', icon: 'ShieldCheck' }
    ]
  }
];

export const getDeveloperById = async (id: string): Promise<DeveloperProfile | null> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockDevelopers.find(d => d.id === id) || null;
};
