import { useState, useEffect, useCallback } from 'react';
import type { Invoice } from '@/types/invoice';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'invoices_data';

export function useInvoices() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // 从localStorage加载数据
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setInvoices(parsed);
      } catch (e) {
        console.error('Failed to parse invoices:', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // 保存到localStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(invoices));
    }
  }, [invoices, isLoaded]);

  const addInvoice = useCallback((invoiceData: Omit<Invoice, 'id' | 'createdAt'>) => {
    const newInvoice: Invoice = {
      ...invoiceData,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
    };
    setInvoices(prev => [newInvoice, ...prev]);
    return newInvoice.id;
  }, []);

  const updateInvoice = useCallback((id: string, updates: Partial<Invoice>) => {
    setInvoices(prev =>
      prev.map(inv => (inv.id === id ? { ...inv, ...updates } : inv))
    );
  }, []);

  const deleteInvoice = useCallback((id: string) => {
    setInvoices(prev => prev.filter(inv => inv.id !== id));
  }, []);

  const getInvoiceById = useCallback((id: string) => {
    return invoices.find(inv => inv.id === id);
  }, [invoices]);

  const searchInvoices = useCallback((keyword: string) => {
    if (!keyword.trim()) return invoices;
    const lower = keyword.toLowerCase();
    return invoices.filter(
      inv =>
        inv.code.includes(lower) ||
        inv.number.includes(lower) ||
        inv.buyerName.toLowerCase().includes(lower) ||
        inv.sellerName.toLowerCase().includes(lower)
    );
  }, [invoices]);

  const getStatistics = useCallback(() => {
    const totalCount = invoices.length;
    const totalAmount = invoices.reduce((sum, inv) => sum + inv.total, 0);
    const thisMonth = invoices.filter(inv => {
      const date = new Date(inv.date);
      const now = new Date();
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    });
    const monthAmount = thisMonth.reduce((sum, inv) => sum + inv.total, 0);
    
    return {
      totalCount,
      totalAmount,
      monthCount: thisMonth.length,
      monthAmount,
    };
  }, [invoices]);

  return {
    invoices,
    isLoaded,
    addInvoice,
    updateInvoice,
    deleteInvoice,
    getInvoiceById,
    searchInvoices,
    getStatistics,
  };
}
