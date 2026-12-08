import { useState, useEffect, useMemo, useCallback } from 'react';
import { getTransactions, getMetadata } from '../services/api';

const DEFAULT_FILTERS = {
  search: '',
  region: 'All',
  status: 'All',
  sortBy: 'date',
  sortOrder: 'desc',
};

/**
 * Custom hook to fetch transactions and metadata, manage filter/sort state,
 * and compute derived summary metrics and regional revenue.
 */
export default function useTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [metadata, setMetadata] = useState({
    period: 'November 2026',
    regions: ['North', 'South', 'East', 'West'],
    products: [],
    statuses: ['Paid', 'Pending', 'Failed'],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [txnData, metaData] = await Promise.all([
        getTransactions(),
        getMetadata(),
      ]);
      setTransactions(Array.isArray(txnData?.transactions) ? txnData.transactions : []);
      if (metaData) {
        setMetadata((prev) => ({
          ...prev,
          ...metaData,
        }));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const setSearch = useCallback((search) => {
    setFilters((prev) => ({ ...prev, search }));
  }, []);

  const setRegion = useCallback((region) => {
    setFilters((prev) => ({ ...prev, region }));
  }, []);

  const setStatus = useCallback((status) => {
    setFilters((prev) => ({ ...prev, status }));
  }, []);

  const setSort = useCallback((sortBy, sortOrder) => {
    setFilters((prev) => ({ ...prev, sortBy, sortOrder }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const filteredTransactions = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    const filtered = transactions.filter((txn) => {
      const matchesSearch = !query
        || txn.id.toLowerCase().includes(query)
        || txn.customer.toLowerCase().includes(query);
      const matchesRegion = filters.region === 'All' || txn.region === filters.region;
      const matchesStatus = filters.status === 'All' || txn.status === filters.status;
      return matchesSearch && matchesRegion && matchesStatus;
    });

    return [...filtered].sort((a, b) => {
      const direction = filters.sortOrder === 'asc' ? 1 : -1;
      if (filters.sortBy === 'amount') {
        if (a.amount !== b.amount) {
          return (a.amount - b.amount) * direction;
        }
        return b.id.localeCompare(a.id);
      }
      // Default sort by date; tie-break by ID descending
      if (a.date !== b.date) {
        return a.date.localeCompare(b.date) * direction;
      }
      return b.id.localeCompare(a.id);
    });
  }, [transactions, filters]);

  const summary = useMemo(() => {
    let paidRevenue = 0;
    let paidOrders = 0;
    let pendingOrders = 0;

    filteredTransactions.forEach((txn) => {
      if (txn.status === 'Paid') {
        paidRevenue += txn.amount;
        paidOrders += 1;
      } else if (txn.status === 'Pending') {
        pendingOrders += 1;
      }
    });

    return {
      paidRevenue,
      totalCount: filteredTransactions.length,
      paidOrders,
      pendingOrders,
    };
  }, [filteredTransactions]);

  const regionRevenue = useMemo(() => {
    const totals = {};
    metadata.regions.forEach((r) => {
      totals[r] = 0;
    });

    filteredTransactions.forEach((txn) => {
      if (txn.status === 'Paid' && Object.prototype.hasOwnProperty.call(totals, txn.region)) {
        totals[txn.region] += txn.amount;
      }
    });

    return metadata.regions.map((region) => ({
      region,
      amount: totals[region] || 0,
    }));
  }, [filteredTransactions, metadata.regions]);

  return {
    loading,
    error,
    retry: fetchData,
    metadata,
    filters,
    setSearch,
    setRegion,
    setStatus,
    setSort,
    resetFilters,
    filteredTransactions,
    summary,
    regionRevenue,
  };
}
