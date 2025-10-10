import { useCallback, useMemo, useState } from "react";
import { HttpError } from "../api-client";

export type ApiMutationOptions<TData, TVariables> = {
  onMutate?: (variables: TVariables) => void | Promise<void>;
  onSuccess?: (data: TData, variables: TVariables) => void | Promise<void>;
  onError?: (error: HttpError, variables: TVariables) => void | Promise<void>;
  onSettled?: (
    data: TData | null,
    error: HttpError | null,
    variables: TVariables,
  ) => void | Promise<void>;
};

export type ApiMutationState<TData> = {
  data: TData | null;
  error: HttpError | null;
  isLoading: boolean;
  isSuccess: boolean;
};

export type ApiMutationFn<TData, TVariables> = (
  variables: TVariables,
) => Promise<TData>;

export function useApiMutation<TData, TVariables>(
  mutateFn: ApiMutationFn<TData, TVariables>,
  options: ApiMutationOptions<TData, TVariables> = {},
) {
  const [state, setState] = useState<ApiMutationState<TData>>({
    data: null,
    error: null,
    isLoading: false,
    isSuccess: false,
  });

  const execute = useCallback(
    async (variables: TVariables) => {
      setState({
        data: null,
        error: null,
        isLoading: true,
        isSuccess: false,
      });

      try {
        await options.onMutate?.(variables);
        const data = await mutateFn(variables);

        setState({
          data,
          error: null,
          isLoading: false,
          isSuccess: true,
        });

        await options.onSuccess?.(data, variables);
        await options.onSettled?.(data, null, variables);

        return { data, error: null as HttpError | null };
      } catch (error) {
        const httpError =
          error instanceof HttpError
            ? error
            : new HttpError({
                status: 0,
                message: (error as Error)?.message ?? "Unexpected error",
              });

        setState({
          data: null,
          error: httpError,
          isLoading: false,
          isSuccess: false,
        });

        await options.onError?.(httpError, variables);
        await options.onSettled?.(null, httpError, variables);

        return { data: null, error: httpError };
      }
    },
    [mutateFn, options],
  );

  return useMemo(
    () => ({
      ...state,
      mutate: execute,
      reset: () =>
        setState({
          data: null,
          error: null,
          isLoading: false,
          isSuccess: false,
        }),
    }),
    [state, execute],
  );
}
