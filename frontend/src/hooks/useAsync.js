import { useEffect, useState } from "react";

// Runs request(signal) again whenever "key" changes.
export const useAsync = (request, key) => {
  const [state, setState] = useState({ key: null, data: null, error: null });

  useEffect(() => {
    const controller = new AbortController();

    request(controller.signal)
      .then((data) => setState({ key, data, error: null }))
      .catch((error) => {
        if (!controller.signal.aborted) setState({ key, data: null, error });
      });

    return () => controller.abort();
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  // A result that belongs to an older key counts as still loading.
  const loading = state.key !== key;
  return {
    data: loading ? null : state.data,
    error: loading ? null : state.error,
    loading,
  };
};
