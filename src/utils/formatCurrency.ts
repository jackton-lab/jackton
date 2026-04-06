/**
 * Utilitas untuk memformat angka menjadi mata uang Rupiah yang profesional.
 * Mendukung format singkat (Contoh: Rp 1,5 Miliar) untuk pembacaan yang lebih cepat.
 */
export const formatCurrency = (amount: number, short: boolean = false): string => {
  if (short) {
    if (amount >= 1000000000) {
      return `Rp ${(amount / 1000000000).toFixed(1).replace('.', ',')} Miliar`;
    }
    if (amount >= 1000000) {
      return `Rp ${(amount / 1000000).toFixed(1).replace('.', ',')} Juta`;
    }
  }

  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
};
