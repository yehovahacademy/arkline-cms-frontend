import { useCallback, useEffect, useState } from 'react';
import publicationService from '@/services/publicationService';
import { PAGE_SIZE } from '@/utils/constants';

/**
 * Fetches a paginated, searchable list of publications.
 * Expects the API to return { data: [], total: number }.
 */
export default function usePublications({ page = 1, search = '', status = '' } = {}) {
  const [publications, setPublications] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPublications = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await publicationService.getAll({ page, limit: PAGE_SIZE, search, status });
      setPublications(res.data ?? res);
      setTotal(res.total ?? (res.data ?? res).length);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [page, search, status]);

  useEffect(() => {
    fetchPublications();
  }, [fetchPublications]);

  const deletePublication = async (id) => {
    await publicationService.remove(id);
    await fetchPublications();
  };

  return {
    publications,
    total,
    totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
    loading,
    error,
    refetch: fetchPublications,
    deletePublication,
  };
}
