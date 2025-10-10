import { useCallback, useEffect, useRef, useState } from "react";
import { HttpError } from "../api-client";

export type ApiQueryState<TData> = {
  data: TData | null;
  error: HttpError | null;
  isLoading: boolean;
  isFetching: boolean;
};

export type ApiQueryOptions<TData> = {
  enabled?: boolean;
  initialData?: TData | null;
  onError?: (error: HttpError) => void;
  onSuccess?: (data: TData) => void;
  refetchOnWindowFocus?: boolean;
};

export type ApiFetcher<TData> = () => Promise<TData>;

export function useApiQuery<TData>(
  key: string,
  fetcher: ApiFetcher<TData>,
  options: ApiQueryOptions<TData> = {},
) {
  const { enabled = true } = options;
  const [state, setState] = useState<ApiQueryState<TData>>({
    data: options.initialData ?? null,
    error: null,
    isLoading: enabled,
    isFetching: false,
  });

  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;

  const optionsRef = useRef(options);
  optionsRef.current = options;

  const fetchData = useCallback(
    async (ignoreLoading = false) => {
      if (!enabled) {
        return;
      }

      setState((prev) => ({
        ...prev,
        isLoading: ignoreLoading ? prev.isLoading : true,
        isFetching: true,
        error: null,
      }));

      try {
        const result = await fetcherRef.current();
        setState({
          data: result,
          error: null,
          isLoading: false,
          isFetching: false,
        });
        optionsRef.current.onSuccess?.(result);
      } catch (error) {
        const httpError =
          error instanceof HttpError
            ? error
            : new HttpError({
                status: 0,
                message: (error as Error)?.message ?? "Unexpected error",
              });

        setState((prev) => ({
          ...prev,
          error: httpError,
          isLoading: false,
          isFetching: false,
        }));

        optionsRef.current.onError?.(httpError);
      }
    },
    [enabled],
  );

  useEffect(() => {
    if (enabled) {
      fetchData(true);
    }
  }, [enabled, fetchData]);

  useEffect(() => {
    if (!options.refetchOnWindowFocus) {
      return;
    }

    const handler = () => fetchData(true);
    window.addEventListener("focus", handler);
    return () => window.removeEventListener("focus", handler);
  }, [fetchData, options.refetchOnWindowFocus]);

  return {
    ...state,
    refetch: () => fetchData(true),
    setData: (updater: (previous: TData | null) => TData | null) =>
      setState((prev) => ({
        ...prev,
        data: updater(prev.data),
      })),
  };
}
