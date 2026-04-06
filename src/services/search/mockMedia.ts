export interface MediaArticle {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  thumbnail: string;
  readTime: string;
}

export const mockArticles: MediaArticle[] = [
  {
    id: 'art-1',
    title: 'Tren Suku Bunga KPR 2025: Peluang Emas bagi Pembeli Pertama?',
    excerpt: 'Analisis mendalam mengenai pergerakan suku bunga acuan dan dampaknya pada cicilan hunian nasional.',
    category: 'Finance',
    date: '2025-04-01',
    thumbnail: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2011&auto=format&fit=crop',
    readTime: '5 mnt baca'
  },
  {
    id: 'art-2',
    title: 'Smart City: Mengapa BSD City Menjadi Magnet Investasi Properti.',
    excerpt: 'Menelusuri infrastruktur digital dan ekosistem perkotaan modern yang meningkatkan nilai aset secara organik.',
    category: 'Insight',
    date: '2025-03-28',
    thumbnail: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2070&auto=format&fit=crop',
    readTime: '8 mnt baca'
  },
  {
    id: 'art-3',
    title: 'Tips Memilih Pengembang Terverifikasi untuk Keamanan Transaksi.',
    excerpt: 'Panduan lengkap mengecek kredibilitas brand dan legalitas proyek sebelum melakukan booking fee.',
    category: 'Guide',
    date: '2025-03-25',
    thumbnail: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2073&auto=format&fit=crop',
    readTime: '4 mnt baca'
  }
];
