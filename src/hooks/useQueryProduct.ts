import { useMemo } from "react";

export function useQueryProduct(fallback = "My Product"): string {
  return useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("product")?.trim() || fallback;
  }, [fallback]);
}
