export function readUrlFilters(href) {
  const params = new URL(href).searchParams;
  return {
    type: params.get("type") || "",
    artist: params.get("artist") || "",
    set: params.get("set") || "",
    foil: ["true", "1", "yes", "foil"].includes((params.get("foil") || "").toLowerCase()),
    ungrouped: ["true", "1", "yes"].includes((params.get("ungrouped") || "").toLowerCase()),
  };
}

export function writeUrlFilters(href, filters) {
  const url = new URL(href);
  for (const key of ["type", "artist", "set", "foil", "ungrouped"]) {
    const value = ["foil", "ungrouped"].includes(key) ? (filters[key] ? "true" : "") : filters[key];
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  return `${url.pathname}${url.search}${url.hash}`;
}
