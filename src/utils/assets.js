const assetModules = import.meta.glob("../assets/img/**/*", {
  eager: true,
  query: "?url",
  import: "default"
});

const assetMap = Object.fromEntries(
  Object.entries(assetModules).map(([key, value]) => [
    `/src/${key.replace("../", "")}`,
    value
  ])
);

export function asset(path) {
  if (!path) {
    return assetMap["/src/assets/img/placeholder.jpg"] || "";
  }

  if (/^https?:\/\//.test(path)) {
    return path;
  }

  return assetMap[path] || path;
}
