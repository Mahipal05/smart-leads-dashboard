type CsvRecord = Record<string, string | number | null | undefined>;

const escapeValue = (value: string | number | null | undefined) => {
  if (value === null || value === undefined) {
    return "";
  }

  const normalizedValue = String(value).replace(/"/g, "\"\"");
  return `"${normalizedValue}"`;
};

export const toCsv = (headers: string[], rows: CsvRecord[]) => {
  const headerRow = headers.map(escapeValue).join(",");
  const dataRows = rows.map((row) => headers.map((header) => escapeValue(row[header])).join(","));
  return [headerRow, ...dataRows].join("\n");
};
