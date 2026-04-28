import { useState, useCallback, useRef, useEffect } from 'react';

export interface AsyncDataState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

export interface UseAsyncDataOptions {
  debounceDelay?: number;
  retryCount?: number;
  retryDelay?: number;
  immediate?: boolean;
}

function useAsyncData<T>(
  fetcher: () => Promise<T>,
  options: UseAsyncDataOptions = {}
) {
  const {
    debounceDelay = 0,
    retryCount = 0,
    retryDelay = 1000,
    immediate = true,
  } = options;

  const [state, setState] = useState<AsyncDataState<T>>({
    data: null,
    loading: immediate,
    error: null,
  });

  const isFetchingRef = useRef(false);
  const abortControllerRef = useRef<AbortController | null>(null);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const retryAttemptRef = useRef(0);

  const execute = useCallback(async () => {
    if (isFetchingRef.current) {
      return;
    }

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    abortControllerRef.current = new AbortController();

    const doFetch = async () => {
      isFetchingRef.current = true;
      setState(prev => ({ ...prev, loading: true, error: null }));

      try {
        const result = await fetcher();

        if (abortControllerRef.current?.signal.aborted) {
          return;
        }

        setState({
          data: result,
          loading: false,
          error: null,
        });
        retryAttemptRef.current = 0;
      } catch (error) {
        if (abortControllerRef.current?.signal.aborted) {
          return;
        }

        if (retryAttemptRef.current < retryCount) {
          retryAttemptRef.current += 1;
          isFetchingRef.current = false;
          setTimeout(doFetch, retryDelay);
          return;
        }

        setState({
          data: null,
          loading: false,
          error: error instanceof Error ? error : new Error(String(error)),
        });
        retryAttemptRef.current = 0;
      } finally {
        isFetchingRef.current = false;
      }
    };

    if (debounceDelay > 0) {
      debounceTimerRef.current = setTimeout(doFetch, debounceDelay);
    } else {
      doFetch();
    }
  }, [fetcher, debounceDelay, retryCount, retryDelay]);

  const cancel = useCallback(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    isFetchingRef.current = false;
  }, []);

  const reset = useCallback(() => {
    cancel();
    setState({
      data: null,
      loading: false,
      error: null,
    });
    retryAttemptRef.current = 0;
  }, [cancel]);

  const mutate = useCallback((newData: T | ((prev: T | null) => T)) => {
    setState(prev => ({
      ...prev,
      data: typeof newData === 'function' 
        ? (newData as (prev: T | null) => T)(prev.data)
        : newData,
    }));
  }, []);

  useEffect(() => {
    if (immediate) {
      execute();
    }
    return cancel;
  }, [execute, cancel, immediate]);

  return {
    ...state,
    isFetching: isFetchingRef.current,
    execute,
    cancel,
    reset,
    mutate,
  };
}

export default useAsyncData;