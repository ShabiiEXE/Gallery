export function readUrlFilters(href) {
  const params = new URL(href).searchParams;
  return {
    type: params.get("type") || "",
    artist: params.get("artist") || "",
    set: params.get("set") || "",
    foil: ["true", "1", "yes", "foil"].includes((params.get("foil") || "").toLowerCase()),
  };
}

export function writeUrlFilters(href, filters) {
  const url = new URL(href);
  for (const key of ["type", "artist", "set", "foil"]) {
    const value = key === "foil" ? (filters.foil ? "true" : "") : filters[key];
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  return `${url.pathname}${url.search}${url.hash}`;
}
