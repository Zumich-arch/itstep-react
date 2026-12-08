import { useSearchParams } from "react-router";

export function useTableControls(defaultSort: string) {
  const [params, setParams] = useSearchParams();
  function change(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: key === "q" });
  }
  return { query: params.get("q") ?? "", sort: params.get("sort") ?? defaultSort, change };
}

export function matches(query: string, ...fields: string[]) {
  const term = query.trim().toLocaleLowerCase("uk");
  return fields.some((field) => field.toLocaleLowerCase("uk").includes(term));
}

export function compare(a: string, b: string) {
  return a.localeCompare(b, "uk", { numeric: true });
}
