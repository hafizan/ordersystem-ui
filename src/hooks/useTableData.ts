import { useCallback, useEffect, useRef, useState } from 'react';
import type { AxiosResponse } from 'axios';
import type { ApiResponse, PageResponse } from '../types';

type Fetcher<T> = (page: number) => Promise<AxiosResponse<ApiResponse<PageResponse<T>>>>;

export function useTableData<T>(fetcher: Fetcher<T>, size = 10) {
  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;

  const [rows, setRows] = useState<T[]>([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async (p: number) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetcherRef.current(p);
      const d = res.data.data;
      setRows(d.content);
      setTotalPages(d.totalPages);
      setTotalElements(d.totalElements);
      setPage(p);
    } catch {
      setError('Failed to load data.');
    } finally {
      setLoading(false);
    }
  }, []); // stable — fetcherRef.current always holds the latest fetcher

  useEffect(() => { load(0); }, [load]);

  return { rows, page, totalPages, totalElements, loading, error, load };
}
