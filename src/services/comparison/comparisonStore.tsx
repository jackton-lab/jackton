'use client';

import React, { createContext, useContext, useState, ReactNode, useMemo } from 'react';
import type { PropertyPost } from '@/types/property.types';

interface ComparisonContextType {
  compareList: PropertyPost[];
  addToCompare: (property: PropertyPost) => void;
  removeFromCompare: (id: string) => void;
  clearCompare: () => void;
  isComparing: (id: string) => boolean;
  bestValueId: string | null;
}

const ComparisonContext = createContext<ComparisonContextType | undefined>(undefined);

/**
 * Provider untuk mengelola state perbandingan properti (Max 3).
 * Upgrade: Ditambahkan kalkulasi "Best Value Detection" (Harga/m² terendah).
 */
export const ComparisonProvider = ({ children }: { children: ReactNode }) => {
  const [compareList, setCompareList] = useState<PropertyPost[]>([]);

  const bestValueId = useMemo(() => {
    if (compareList.length < 2) return null;
    
    return [...compareList].sort((a, b) => {
      const pricePerM2A = a.harga / a.spesifikasi.luas_bangunan;
      const pricePerM2B = b.harga / b.spesifikasi.luas_bangunan;
      return pricePerM2A - pricePerM2B;
    })[0].id;
  }, [compareList]);

  const addToCompare = (property: PropertyPost) => {
    if (compareList.length >= 3) {
      alert('Maksimal perbandingan adalah 3 properti.');
      return;
    }
    if (compareList.find((p) => p.id === property.id)) return;
    setCompareList((prev) => [...prev, property]);
  };

  const removeFromCompare = (id: string) => {
    setCompareList((prev) => prev.filter((p) => p.id !== id));
  };

  const clearCompare = () => setCompareList([]);

  const isComparing = (id: string) => !!compareList.find((p) => p.id === id);

  return (
    <ComparisonContext.Provider value={{ 
      compareList, 
      addToCompare, 
      removeFromCompare, 
      clearCompare,
      isComparing,
      bestValueId
    }}>
      {children}
    </ComparisonContext.Provider>
  );
};

export const useComparison = () => {
  const context = useContext(ComparisonContext);
  if (!context) throw new Error('useComparison must be used within a ComparisonProvider');
  return context;
};
