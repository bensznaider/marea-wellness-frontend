const files = import.meta.glob(
  ["/src/assets/images/*", "/src/assets/icons/*"],
  { eager: true, query: "?url", import: "default" },
) as Record<string, string>;

const byName = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split("/").pop()!, url]),
);

// Returns undefined when the file hasn't been added to src/assets yet.
export function asset(path?: string): string | undefined {
  return path ? byName[path.split("/").pop()!] : undefined;
}
